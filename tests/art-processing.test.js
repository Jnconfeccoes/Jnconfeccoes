import test from 'node:test';
import assert from 'node:assert/strict';
import {removeLightBackground,artworkBounds} from '../src/lib/art-processing.js';
test('remove fundo claro externo e preserva branco fechado dentro do desenho',()=>{
 const data=new Uint8ClampedArray(5*5*4).fill(255);
 for(let y=1;y<4;y++)for(let x=1;x<4;x++)if(x!==2||y!==2)data.set([20,30,40,255],(y*5+x)*4);
 const out=removeLightBackground(data,5,5);
 assert.equal(out[3],0);assert.equal(out[(2*5+2)*4+3],255);
 assert.equal(out[(1*5+1)*4+3],255);assert.equal(data[3],255);
 assert.deepEqual(artworkBounds(out,5,5),{left:1,top:1,width:3,height:3});
});
test('preserva cores claras e identifica imagem vazia após recorte',()=>{
 const data=new Uint8ClampedArray([255,255,255,255,120,230,255,255]);
 const out=removeLightBackground(data,2,1);assert.equal(out[3],0);assert.equal(out[7],255);
 assert.equal(artworkBounds(removeLightBackground(new Uint8ClampedArray([255,255,255,255]),1,1),1,1),null);
});
test('preserva transparência original e aplica tolerância ao fundo cinza claro',()=>{
 const data=new Uint8ClampedArray([220,220,220,255,10,20,30,128]);
 assert.equal(removeLightBackground(data,2,1,235)[3],255);
 const out=removeLightBackground(data,2,1,210);assert.equal(out[3],0);assert.equal(out[7],128);
});

test('recorte atravessa bordas transparentes e remove o branco remanescente',()=>{
 const data=new Uint8ClampedArray(5*5*4).fill(255);
 for(let x=0;x<5;x++){data[x*4+3]=0;data[(20+x)*4+3]=0;}
 for(let y=0;y<5;y++){data[y*5*4+3]=0;data[(y*5+4)*4+3]=0;}
 data.set([40,90,190,255],(2*5+2)*4);
 const out=removeLightBackground(data,5,5,225);
 assert.equal(out[(1*5+1)*4+3],0);
 assert.equal(out[(2*5+2)*4+3],255);
 assert.deepEqual(artworkBounds(out,5,5),{left:2,top:2,width:1,height:1});
});

test('opção de branco interno recorta áreas fechadas somente quando solicitada',()=>{
 const data=new Uint8ClampedArray(5*5*4).fill(255);
 for(let y=1;y<4;y++)for(let x=1;x<4;x++)if(x!==2||y!==2)data.set([20,30,40,255],(y*5+x)*4);
 assert.equal(removeLightBackground(data,5,5,225)[(2*5+2)*4+3],255);
 const out=removeLightBackground(data,5,5,225,{all:true});
 assert.equal(out[(2*5+2)*4+3],0);
 assert.equal(out[(1*5+1)*4+3],255);
});
