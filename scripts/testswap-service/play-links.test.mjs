import test from 'node:test';
import assert from 'node:assert/strict';
import {listingPackage,optInPackage,validatePlayLinks} from './play-links.mjs';

const play=(id)=>'https://play.google.com/store/apps/details?id='+id;
const opt=(id)=>'https://play.google.com/apps/testing/'+id;

test('accepts exact IDs, optional tracking parameters and an optional trailing slash',()=>{
 assert.equal(listingPackage(play('com.example.game_2')+'&hl=en'),'com.example.game_2');
 assert.equal(optInPackage(opt('com.example.game_2')+'/?foo=1'),'com.example.game_2');
});
test('rejects missing, invalid or ambiguous listing IDs',()=>{
 for(const url of ['https://play.google.com/store/apps/details',play(''),play('bad'),play('com.2bad'),play('com.example.game&id=com.other.game'),play('com.example.game&id=com.example.game'),play('com.example.game%0a')])
  assert.equal(listingPackage(url),null,url);
});
test('rejects wrong Play hosts, credentials, scheme, and bad testing paths',()=>{
 for(const url of [opt('bad'),opt('com.example.game/extra'),opt('com.example%2Egame'),opt('com.example.game').replace('https','http'),opt('com.example.game').replace('play.google.com','play.google.com.example.org'),opt('com.example.game').replace('play.google.com','x@play.google.com'),opt('com.example.game').replace('play.google.com','play.google.com:8080')])
  assert.equal(optInPackage(url),null,url);
});
test('closed opt-in and store package identifiers must match',()=>{
 const release={play:play('com.example.Game'),opt:opt('com.example.game'),kind:'closed'};
 assert.deepEqual(validatePlayLinks(release),{error:'invalid_test_link'});
 assert.deepEqual(validatePlayLinks({...release,opt:opt('com.example.Game')}),{packageId:'com.example.Game'});
 assert.deepEqual(validatePlayLinks({...release,kind:'prod'}),{packageId:'com.example.Game'});
 assert.deepEqual(validatePlayLinks({...release,opt:opt('com.example.Game'),group:'https://example.org/g/fake'}),{error:'invalid_group_link'});
});
