import test from 'node:test';
import assert from 'node:assert/strict';
import {generateKeyPairSync,sign,randomBytes,createHash} from 'node:crypto';
import {message,verifyProof} from './prometei-id.mjs';
const origin='https://example.com';
const id=randomBytes(32).toString('base64url');
const {privateKey,publicKey}=generateKeyPairSync('ec',{namedCurve:'prime256v1'});
const der=publicKey.export({type:'spki',format:'der'});
const pub=der.toString('base64url');
const signature=sign('sha256',message(origin,id),privateKey).toString('base64url');
test('valid signature yields stable public-key fingerprint',()=>assert.equal(verifyProof(origin,id,pub,signature),createHash('sha256').update(der).digest('hex')));
test('signature cannot authorize a different origin',()=>assert.equal(verifyProof('https://evil.example',id,pub,signature),null));
test('signature cannot authorize a different challenge',()=>assert.equal(verifyProof(origin,randomBytes(32).toString('base64url'),pub,signature),null));
test('different key cannot impersonate original identity',()=>{
 const key=generateKeyPairSync('ec',{namedCurve:'prime256v1'}).publicKey.export({type:'spki',format:'der'}).toString('base64url');
 assert.equal(verifyProof(origin,id,key,signature),null);
});
test('reject malformed inputs and signatures',()=>{
 for(const v of [null,123,'', 'x'.repeat(2000)])assert.equal(verifyProof(origin,id,v,signature),null);
 assert.equal(verifyProof(origin,id,pub,randomBytes(70).toString('base64url')),null);
});
