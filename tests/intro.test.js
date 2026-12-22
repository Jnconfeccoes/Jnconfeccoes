import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowIntro } from '../src/components/intro.js';

test('abertura toca uma vez por sessão e permite uma prévia explícita',()=>{
 assert.equal(shouldShowIntro(),true);
 assert.equal(shouldShowIntro({seen:true}),false);
 assert.equal(shouldShowIntro({seen:true,force:true}),true);
});
test('movimento reduzido e painel administrativo nunca exibem abertura',()=>{
 assert.equal(shouldShowIntro({reduced:true,force:true}),false);
 assert.equal(shouldShowIntro({page:'admin',force:true}),false);
});
