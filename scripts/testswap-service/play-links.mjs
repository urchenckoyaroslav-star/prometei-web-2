const PACKAGE_ID = /^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/;

export function isAndroidPackage(value) {
 return typeof value==='string' && value.length<=255 && PACKAGE_ID.test(value);
}

export function trustedHttps(value,hostname) {
 if(typeof value!=='string' || value.length>1000 || /[\x00-\x20\x7f\\]/.test(value))return null;
 try{
  const url=new URL(value);
  return url.protocol==='https:'&&!url.username&&!url.password&&!url.port&&url.hostname===hostname?url:null;
 }catch{return null}
}

export function listingPackage(value) {
 const url=trustedHttps(value,'play.google.com');
 if(!url || !/^\/store\/apps\/details\/?$/.test(url.pathname))return null;
 const ids=url.searchParams.getAll('id');
 return ids.length===1&&isAndroidPackage(ids[0])?ids[0]:null;
}

export function optInPackage(value) {
 const url=trustedHttps(value,'play.google.com');
 if(!url)return null;
 const match=/^\/apps\/testing\/([^/]+)\/?$/.exec(url.pathname);
 if(!match || !isAndroidPackage(match[1]))return null;
 // The route, not a query parameter, controls the identity of an opt-in.
 return match[1];
}

export function validatePlayLinks(body) {
 const packageId=listingPackage(body.play);
 if(!packageId)return {error:'invalid_play_link'};
 if(body.kind==='closed' && optInPackage(body.opt)!==packageId)return {error:'invalid_test_link'};
 if(body.kind==='closed' && body.group && !trustedHttps(body.group,'groups.google.com'))return {error:'invalid_group_link'};
 return {packageId};
}

export const TEST_LINK_SNAPSHOT_SCHEMA=[
 'ALTER TABLE ts_tests ADD COLUMN IF NOT EXISTS link_snapshot jsonb',
 `UPDATE ts_tests t SET link_snapshot=jsonb_build_object(
   'kind',a.kind,'group_url',a.group_url,'opt_url',a.opt_url,'play_url',a.play_url)
  FROM ts_apps a WHERE t.app_id=a.id AND t.link_snapshot IS NULL`
];
