import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { home } from '../src/pages/home.js';
import { catalog } from '../src/pages/catalog.js';
import { portfolio } from '../src/pages/portfolio.js';
import { quote } from '../src/pages/quote.js';
import { shirt } from '../src/components/shared.js';
const products=JSON.parse(await readFile(new URL('../assets/data/catalog.json',import.meta.url),'utf8'));
test('páginas continuam disponíveis após exportar um catálogo vazio ou com um modelo',()=>{
 for(const list of [products,products.slice(0,1),[]])for(const page of [home,catalog,portfolio]){
  const html=page(list);assert.match(html,/<section/);assert.doesNotMatch(html,/undefined/);
 }
});
test('fotos prontas não recebem máscara nem estampa de exemplo',()=>{
 const html=shirt({...products[0],imageType:'photo'});
 assert.match(html,/product-photo/);assert.doesNotMatch(html,/shirt-surface|shirt-print/);
});
test('grade de orçamento exclui PP oversized e mantém as outras 17 combinações',()=>{
 const html=quote('Oversized');
 assert.equal((html.match(/data-model=/g)||[]).length,17);
 assert.doesNotMatch(html,/data-model="Oversized" data-size="PP"/);
 assert.match(html,/data-model="Normal" data-size="PP"/);
});

test('orçamento orienta o envio da arte pelo WhatsApp sem campo de upload',()=>{
 const html=quote('Normal');
 assert.doesNotMatch(html,/type="file"|id="art-files"/);
 assert.match(html,/Envie sua arte pelo WhatsApp/);
});

test('site público não expõe link nem rota para o painel local',async()=>{
 const { footer }=await import('../src/components/shared.js');
 const app=await readFile(new URL('../src/app.js',import.meta.url),'utf8');
 assert.doesNotMatch(footer(),/Painel local|#admin/);
 assert.doesNotMatch(app,/pages\/admin|bindAdmin|content=admin|readStore|preview-banner/);
});
