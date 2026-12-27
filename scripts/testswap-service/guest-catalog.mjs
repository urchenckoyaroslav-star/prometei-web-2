// Anonymous catalog is opt-in per listing. No contacts, owner IDs, descriptions or Play links.
export const GUEST_CATALOG_SQL = `SELECT a.id,a.name,a.kind,a.category,a.lang,a.target,a.duration_days,
 (SELECT count(DISTINCT t.tester)::int FROM ts_tests t WHERE t.app_id=a.id AND t.left_at IS NULL) AS assigned_count
 FROM ts_apps a WHERE a.active AND a.catalog_public ORDER BY a.created_at DESC LIMIT 100`;
export function publicCard(row) {
 const {id,name,kind,category,lang,target,duration_days,assigned_count}=row;
 return {id,name,kind,category,lang,target,duration_days,assigned_count};
}
export const guestVisibility = body => body?.catalog_public===undefined ? null :
 typeof body.catalog_public==='boolean' ? body.catalog_public : undefined;

export function mountGuestCatalog(app,query) {
 app.get('/api/public-catalog',async(req,res)=>{
  const data=await query(GUEST_CATALOG_SQL);
  res.set('Cache-Control','no-store').json(data.rows.map(publicCard));
 });
}
