import test from 'node:test';
import assert from 'node:assert/strict';
import { collectQuantities, quoteText, whatsappUrl, safeImage, safeColor, escapeHtml } from '../src/lib/utils.js';
test('permite combinar modelos para atingir o mínimo de dez peças',()=>{
 const q=collectQuantities([{model:'Normal',size:'PP',quantity:4},{model:'Oversized',size:'G',quantity:6}]);
 assert.equal(q.total,10);assert.equal(q.rows.length,2);
});
test('recusa mínimo insuficiente, fracionado, negativo e PP oversized',()=>{
 for(const row of [{model:'Normal',size:'M',quantity:9},{model:'Normal',size:'M',quantity:10.5},{model:'Normal',size:'M',quantity:-10},{model:'Oversized',size:'PP',quantity:10}]){
  assert.throws(()=>collectQuantities([row]));
 }
});
test('mensagem do WhatsApp mantém tamanhos, caracteres especiais e aviso das artes',()=>{
 const q=collectQuantities([{model:'Feminina',size:'XG',quantity:12}]);
 const text=quoteText({name:'José & Cia',phone:'75999999999',company:'Ação',color:'Azul',print:'2 cores',details:'Frente e costas'},q);
 const url=new URL(whatsappUrl(text));
 assert.equal(url.hostname,'wa.me');assert.equal(url.pathname,'/5575982124491');
 assert.equal(url.searchParams.get('text'),text);assert.match(text,/Feminina\nXG: 12/);assert.match(text,/enviar a arte.*WhatsApp/);
});

test('agrupa as 90 peças por modelo e ordena os tamanhos sem repetir o modelo em cada linha',()=>{
 const rows=['G','P','M'].flatMap(size=>['Feminina','Normal','Oversized'].map(model=>({model,size,quantity:10})));
 const text=quoteText({name:'Cliente',phone:'75999999999'},collectQuantities(rows));
 assert.match(text,/Total: 90 peças\n\nNormal\nP: 10\nM: 10\nG: 10\n\nOversized\nP: 10\nM: 10\nG: 10\n\nFeminina\nP: 10\nM: 10\nG: 10\n\nCor das camisetas:/);
 assert.doesNotMatch(text,/Normal \/|Oversized \/|Feminina \/|\n\n\n/);
});

test('omite modelos e tamanhos não pedidos e mantém linhas de separação',()=>{
 const q=collectQuantities([{model:'Normal',size:'M',quantity:10},{model:'Feminina',size:'P',quantity:0}]);
 const text=quoteText({name:'Cliente',phone:'75999999999',company:'',details:''},q);
 assert.match(text,/Normal\nM: 10\n\nCor das camisetas:/);
 assert.doesNotMatch(text,/Oversized|Feminina|P: 0|Empresa:|Detalhes:|\n\n\n/);
});
test('bloqueia protocolos executáveis e valores de cor arbitrários',()=>{
 assert.equal(safeImage('javascript:alert(1)'),'/assets/images/shirt-1.webp');
 assert.equal(safeImage('data:image/svg+xml,<svg/>'),'/assets/images/shirt-1.webp');
 assert.equal(safeImage('/assets/images/shirt-2.webp'),'/assets/images/shirt-2.webp');
 assert.equal(safeColor('red;display:none'),'#eeeae1');
 assert.equal(escapeHtml('<img onerror="x">'),'&lt;img onerror=&quot;x&quot;&gt;');
});
