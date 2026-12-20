// Separate from test diaries and from native PROMETEI messages.
export async function mountSwapChat(app,{query,auth,idGuard,uuid,error}) {
  await query(`CREATE TABLE IF NOT EXISTS ts_swap_messages(
    seq bigserial PRIMARY KEY, room uuid NOT NULL REFERENCES ts_requests(id) ON DELETE CASCADE,
    author uuid NOT NULL REFERENCES ts_users(id) ON DELETE CASCADE,
    nonce uuid NOT NULL, body text NOT NULL CHECK(length(body) BETWEEN 1 AND 1800),
    sent timestamptz NOT NULL DEFAULT now(), UNIQUE(room,author,nonce))`);
  await query('CREATE INDEX IF NOT EXISTS ts_swap_thread ON ts_swap_messages(room,seq DESC)');
  await query('CREATE INDEX IF NOT EXISTS ts_swap_expiry ON ts_swap_messages(sent)');
  await query(`CREATE TABLE IF NOT EXISTS ts_swap_mutes(
    room uuid REFERENCES ts_requests(id) ON DELETE CASCADE,
    member uuid REFERENCES ts_users(id) ON DELETE CASCADE, PRIMARY KEY(room,member))`);
  const cleanup=()=>query("DELETE FROM ts_swap_messages WHERE sent < now()-interval '30 days'")
    .catch(()=>console.warn('Swap chat cleanup unavailable'));
  await cleanup();
  setInterval(cleanup,3600000).unref();
  const live=`r.status='accepted' AND $1 IN (r.sender,r.recipient) AND EXISTS(
    SELECT 1 FROM ts_tests t WHERE t.request_id=r.id AND t.left_at IS NULL
    AND (t.joined_at IS NULL OR now()<t.joined_at+t.duration_days*interval '24 hours'))`;
  const muted='EXISTS(SELECT 1 FROM ts_swap_mutes b WHERE b.room=r.id)';
  const root='/api/swap-chat';
  app.get(root,auth,async(req,res)=>{
    const {rows}=await query(`SELECT r.id, a.name AS title, o.name AS other, u.display_name AS partner,
      ${muted} AS paused, EXISTS(SELECT 1 FROM ts_swap_mutes b WHERE b.room=r.id AND b.member=$1) AS mine,
      (SELECT max(seq) FROM ts_swap_messages m WHERE m.room=r.id AND m.author<>$1 AND m.sent>now()-interval '30 days') AS latest,
      (SELECT json_agg(json_build_object('name',t.name,'day',t.day,'total',t.duration_days)) FROM
      (SELECT ap.name,leg.duration_days, CASE WHEN leg.joined_at IS NULL THEN 0 ELSE
        1+floor(extract(epoch from (now()-leg.joined_at))/86400)::int END AS day
        FROM ts_tests leg JOIN ts_apps ap ON ap.id=leg.app_id WHERE leg.request_id=r.id AND leg.left_at IS NULL
        AND (leg.joined_at IS NULL OR now()<leg.joined_at+leg.duration_days*interval '24 hours') ORDER BY leg.id) t) AS tests
      FROM ts_requests r JOIN ts_users u ON u.id=CASE WHEN r.sender=$1 THEN r.recipient ELSE r.sender END
      JOIN ts_apps a ON a.id=r.target_app LEFT JOIN ts_apps o ON o.id=r.own_app
      WHERE ${live} ORDER BY r.created_at DESC LIMIT 200`,[req.uid]);
    res.json({user:req.uid,rooms:rows});
  });
  const path=root+'/:id';
  app.get(path,idGuard,auth,async(req,res)=>{
    const before=req.query.before||'9223372036854775807';
    if(!/^[1-9]\d{0,18}$/.test(before)||BigInt(before)>9223372036854775807n)return error(res,400,'cursor');
    const {rows}=await query(`SELECT r.id,coalesce((SELECT json_agg(x ORDER BY x.seq) FROM (
      SELECT seq,author=$1 AS self,body,sent FROM ts_swap_messages m WHERE m.room=r.id
      AND sent>now()-interval '30 days' AND seq<$3 ORDER BY seq DESC LIMIT 80) x),'[]') AS messages
      FROM ts_requests r WHERE r.id=$2 AND ${live} AND NOT ${muted}`,[req.uid,req.params.id,before]);
    if(!rows.length)return error(res,404,'not_found');
    res.json({user:req.uid,messages:rows[0].messages});
  });
  app.post(path,idGuard,auth,async(req,res)=>{
    const {body,nonce,user,paused}=req.body||{};
    const args=[req.uid,req.params.id];
    if(user!==req.uid)return error(res,403,'session_changed');
    if(typeof paused==='boolean'){
      const sql=paused?`INSERT INTO ts_swap_mutes(room,member) SELECT r.id,$1 FROM ts_requests r WHERE r.id=$2 AND ${live} ON CONFLICT DO NOTHING`:
        'DELETE FROM ts_swap_mutes WHERE room=$2 AND member=$1';
      await query(sql,args);return res.json({ok:true});
    }
    if(!uuid(nonce)||typeof body!=='string'||!body.trim()||body.length>1800||body.includes('\x00'))return error(res,400,'invalid_message');
    const {rows}=await query(`INSERT INTO ts_swap_messages(room,author,nonce,body)
      SELECT r.id,$1,$3,$4 FROM ts_requests r WHERE r.id=$2 AND ${live} AND NOT ${muted}
      AND (SELECT count(*) FROM ts_swap_messages WHERE room=$2 AND author=$1 AND sent>now()-interval '1 minute')<30
      ON CONFLICT DO NOTHING RETURNING seq`,[...args,nonce,body.trim()]);
    if(!rows.length){
      const prior=await query(`SELECT seq FROM ts_swap_messages JOIN ts_requests r ON r.id=room
        WHERE room=$2 AND author=$1 AND nonce=$3 AND ${live} AND NOT ${muted}`,[...args,nonce]);
      if(!prior.rows.length)return error(res,429,'unavailable');
    }
    res.json({ok:true});
  });
}
