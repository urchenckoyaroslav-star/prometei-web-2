// Run with: node --test test/matching.test.cjs
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../ui/matching.js'),'utf8');
const {DAY,testProgress,selectApps,deriveTestingLink}=vm.runInNewContext(source+'\n({DAY,testProgress,selectApps,deriveTestingLink})',{URL});
const assert=require('node:assert/strict');
const start=Date.parse('2026-12-01T19:15:00Z'),iso=n=>new Date(n).toISOString(),a={duration_days:7,joined_at:iso(start)},b={duration_days:20,joined_at:iso(start+2*DAY)};
const cases=[[{},start,'waiting',0,0],[a,start,'active',1,0],[a,start+DAY-1,'active',1,0],[a,start+DAY,'active',2,1],[a,start+7*DAY-1,'active',7,6],[a,start+7*DAY,'complete',0,7],[b,start+7*DAY,'active',6,5],[b,start+21*DAY,'active',20,19],[b,start+22*DAY,'complete',0,20],[{...a,left_at:iso(start+DAY)},start+10*DAY,'left',0,1],[{...a,left_at:iso(start+8*DAY)},start+10*DAY,'complete',0,7]];
for(const [t,now,state,today,elapsed] of cases){const r=testProgress(t,now);assert.deepEqual([r.state,r.today,r.elapsed],[state,today,elapsed]);}
const apps=[{name:'NEON RIFT',id:'1',duration_days:14,target:12,assigned_count:0,kind:'closed',lang:'ru'},{name:'Other',id:'2',duration_days:7,target:12,assigned_count:12,kind:'closed',lang:'ru'}];
assert.equal(selectApps(apps,{limit:14,kind:'closed',text:'neon'},new Map(),String)[0],apps[0]);
assert.equal(selectApps(apps,{limit:7},new Map(),String).length,0);
assert.equal(deriveTestingLink('https://play.google.com/store/apps/details?id=com.prometei.neonrift'),'https://play.google.com/apps/testing/com.prometei.neonrift');
console.log('PASS: '+(cases.length+3)+' checks (UTC and independent 7/20 day clocks, lifecycle, catalog, Play links)');