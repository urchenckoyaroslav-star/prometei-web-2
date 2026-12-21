// Opaque LAN contact envelopes only. No chat, credential or session endpoints.
export function mountPair(app,express){
 const boxes=new Map(), hits=new Map()
 const tick=setInterval(()=>{hits.clear();for(const [k,v] of boxes)if(v.until<=Date.now())boxes.delete(k)},10000)
 tick.unref()
 app.all('/web-pair/v1/:id',(req,res,next)=>{
   res.set({'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'})
   if(!/^[a-zA-Z0-9_-]{43}$/.test(req.params.id)||req.get('cookie'))return res.sendStatus(400)
   const ip=req.ip, count=hits.get(ip)||0
   if(count>=100||(!count&&hits.size>=5000))return res.sendStatus(429)
   hits.set(ip,count+1)
   if(!['GET','POST'].includes(req.method))return res.sendStatus(405)
   next()
 })
 app.post('/web-pair/v1/:id',express.text({limit:256,inflate:false}),(req,res)=>{
   if(typeof req.body!=='string'||!/^[-_A-Za-z0-9]{108,132}$/.test(req.body))return res.sendStatus(400)
   if(boxes.size>=3000)return res.sendStatus(503)
   if(boxes.has(req.params.id))return res.sendStatus(409)
   boxes.set(req.params.id,{body:req.body,until:Date.now()+120000})
   res.status(201).end()
 })
 app.get('/web-pair/v1/:id',(req,res)=>{
   const box=boxes.get(req.params.id)
   if(!box||box.until<=Date.now()||!box.body)return res.status(204).end()
   const data=box.body;box.body=null
   res.type('text/plain').send(data)
 })
}
