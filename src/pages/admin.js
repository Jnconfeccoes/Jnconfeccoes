import { readStore, saveStore } from '../lib/store.js';
import { escapeHtml as e, safeImage, downloadJson } from '../lib/utils.js';
import { statuses } from '../lib/config.js';
export function admin() {
 return `<section class="container admin-page"><div class="admin-heading"><div><span class="eyebrow">JN / ESTÚDIO LOCAL</span><h1>Seu espaço<br>de <em>criação.</em></h1></div><a class="button secondary" href="#inicio">Voltar ao site ↗</a></div><div class="local-notice"><b>Este painel funciona apenas neste navegador.</b><p>As alterações não são publicadas e não aparecem para outros visitantes. Não há login nem banco conectado. Para publicar o catálogo, exporte o arquivo e substitua <code>assets/data/catalog.json</code> no projeto. Pedidos reais chegam pelo WhatsApp.</p></div><div class="admin-toolbar"><div class="filters" role="group" aria-label="Seções do painel"><button class="filter active" data-tab="products">Catálogo</button><button class="filter" data-tab="orders">Pedidos locais</button><button class="filter" data-tab="clients">Clientes locais</button></div><button class="button small secondary" id="export-backup">Exportar backup local</button></div><p id="admin-message" role="status" class="field-help"></p><div id="admin-content"></div><dialog id="admin-dialog"><form id="admin-form"><div class="dialog-heading"><h2 id="dialog-title"></h2><button type="button" class="icon-button" id="close-dialog" aria-label="Fechar formulário">×</button></div><div id="admin-fields" class="form-grid"></div><p id="dialog-error" role="alert" class="form-error" hidden></p><div class="dialog-actions"><button type="button" class="button secondary" id="cancel-dialog">Cancelar</button><button type="submit" class="button">Salvar neste navegador</button></div></form></dialog></section>`;
}
export function bindAdmin(root, defaults) {
 let state=readStore(),tab='products';
 const content=root.querySelector('#admin-content'),message=root.querySelector('#admin-message'),dialog=root.querySelector('#admin-dialog'),form=root.querySelector('#admin-form');
 const products=()=>state.products??defaults;
 const write=next=>{saveStore(next);state=next;message.textContent='Alteração salva somente neste navegador.';render();};
 const input=(name,label,value='',type='text',required=false)=>`<label>${label}<input name="${name}" type="${type}" value="${e(value)}" ${required?'required':''} maxlength="200" ${type==='number'?'min="0" step="1"':''}></label>`;
 function render(){
  root.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);b.setAttribute('aria-pressed',String(b.dataset.tab===tab));});
  if(tab==='products'){
   content.innerHTML=`<div class="admin-list-heading"><div><h2>Modelos do catálogo</h2><p>Edite fotos, tecidos e nomes. As páginas públicas continuam usando os arquivos do projeto.</p></div><div class="admin-actions"><button class="button small" id="new-record">Novo modelo +</button><button class="button small secondary" id="export-catalog">Exportar catálogo</button></div></div><div class="admin-products">${products().map(p=>`<article class="admin-product"><img src="${e(safeImage(p.image))}" alt="${e(p.name)}"><div><span class="eyebrow">${e(p.category)}</span><h3>${e(p.name)}</h3><p>${e(p.fabric)}</p><button class="text-link" data-edit="${e(p.id)}">Editar modelo ↗</button><button class="text-link danger" data-delete="${e(p.id)}">Excluir</button></div></article>`).join('')||'<p>Nenhum modelo local. Crie um modelo para começar.</p>'}</div><div class="local-preview"><h3>Prévia local das alterações</h3><p>Esta visualização é exclusiva deste navegador.</p><a class="button secondary small" href="#catalogo?preview=1">Ver prévia do catálogo ↗</a></div>`;
   content.querySelector('#export-catalog').onclick=()=>downloadJson(products(),'catalog.json');
  } else {
   const records=state[tab];
   content.innerHTML=`<div class="admin-list-heading"><div><h2>${tab==='orders'?'Pedidos locais':'Clientes locais'}</h2><p>Registros manuais deste navegador. Não são recebidos do site ou sincronizados.</p></div><button class="button small" id="new-record">Novo ${tab==='orders'?'pedido':'cliente'} +</button></div><div class="admin-records">${records.map(r=>`<article class="admin-record"><div><h3>${e(r.name)}</h3><p>${e(r.phone)} · ${e(r.company||'')}</p>${tab==='orders'?`<p>${e(r.quantity)} peças · ${e(r.model)} · <strong>${e(r.status)}</strong></p>`:''}<p>${e(r.details||'')}</p></div><div><button class="button small secondary" data-edit="${e(r.id)}">Editar</button><button class="text-link danger" data-delete="${e(r.id)}">Excluir</button></div></article>`).join('')||'<div class="empty-state"><span>✳</span><h3>Nenhum registro por aqui.</h3><p>Adicione um registro manual para organizar seu trabalho localmente.</p></div>'}</div>`;
  }
  content.querySelector('#new-record').onclick=()=>edit();
  content.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>edit((tab==='products'?products():state[tab]).find(r=>r.id===b.dataset.edit)));
  content.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Excluir este registro local?')){try{write({...state,[tab]:(tab==='products'?products():state[tab]).filter(r=>r.id!==b.dataset.delete)});}catch(err){message.textContent=err.message;}}});
 }
 async function edit(record={}){
  const isProduct=tab==='products';
  root.querySelector('#dialog-title').textContent=(record.id?'Editar ':'Novo ')+(isProduct?'modelo':tab==='orders'?'pedido':'cliente');
  const fields=root.querySelector('#admin-fields');
  fields.innerHTML=isProduct?
   input('name','Nome do modelo',record.name||'','text',true)+`<label>Categoria<select name="category">${['Normal','Oversized','Feminina'].map(c=>`<option ${c===record.category?'selected':''}>${c}</option>`).join('')}</select></label>`+
   input('fabric','Tecido',record.fabric||'Malha de algodão','text',true)+input('minimum','Pedido mínimo',record.minimum||10,'number',true)+
   input('colors','Cores em hexadecimal, separadas por vírgula',(record.colors||['#eeeae1','#15191c','#088cc9']).join(', '),'text',true)+
   input('image','Caminho da imagem ou URL HTTPS',record.image?.startsWith('data:')?'':record.image||'/assets/images/shirt-1.webp')+
   `<label>Apresentação da imagem<select name="imageType"><option value="mockup" ${record.imageType!=='photo'?'selected':''}>Mockup transparente com cor e estampa</option><option value="photo" ${record.imageType==='photo'?'selected':''}>Foto pronta, sem sobreposição</option></select></label>`+
   `<label class="full">Foto de exemplo<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"><small>Até 1 MB. Usada somente na prévia local e na exportação.</small></label><label class="full">Descrição<textarea name="description" maxlength="500" rows="3">${e(record.description||'')}</textarea></label>`:
   input('name','Nome do cliente',record.name||'','text',true)+input('phone','WhatsApp',record.phone||'','tel',true)+input('company','Empresa',record.company||'')+
   (tab==='orders'?input('model','Modelo',record.model||'Normal','text',true)+input('quantity','Quantidade',record.quantity||10,'number',true)+`<label>Status<select name="status">${statuses.map(s=>`<option ${s===record.status?'selected':''}>${s}</option>`).join('')}</select></label>`:'')+
   `<label class="full">Observações<textarea name="details" maxlength="1500" rows="3">${e(record.details||'')}</textarea></label>`;
  root.querySelector('#dialog-error').hidden=true;
  form.onsubmit=async event=>{
   event.preventDefault();const button=form.querySelector('[type=submit]');button.disabled=true;
   try{
    const fd=new FormData(form),next={...record,id:record.id||crypto.randomUUID()};
    for(const [k,v] of fd) if(k!=='photo') next[k]=String(v).trim();
    if(!next.name)throw new Error('Informe um nome.');
    if(isProduct){
     next.minimum=Number(next.minimum);
     if(!Number.isSafeInteger(next.minimum)||next.minimum<10)throw new Error('O pedido mínimo deve ser de pelo menos 10 peças.');
     next.colors=next.colors.split(',').map(c=>c.trim());
     if(!next.colors.length||next.colors.some(c=>!/^#[0-9a-f]{6}$/i.test(c)))throw new Error('Use cores como #088cc9, separadas por vírgula.');
     next.sizes=next.category==='Oversized'?['P','M','G','GG','XG']:['PP','P','M','G','GG','XG'];
     const photo=fd.get('photo');
     if(photo.size){
      if(photo.size>1024*1024||!['image/jpeg','image/png','image/webp'].includes(photo.type))throw new Error('Use uma imagem JPG, PNG ou WebP de até 1 MB.');
      next.image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('Não foi possível ler a imagem.'));reader.readAsDataURL(photo);});
      next.imageType='photo';
     }else next.image=safeImage(next.image||record.image);
    }else if(tab==='orders'){next.quantity=Number(next.quantity);if(!Number.isSafeInteger(next.quantity)||next.quantity<1)throw new Error('Informe uma quantidade inteira maior que zero.');}
    const list=[...(isProduct?products():state[tab])],index=list.findIndex(r=>r.id===next.id);
    if(index<0)list.push(next);else list[index]=next;
    write({...state,[tab]:list});dialog.close();
   }catch(err){const box=root.querySelector('#dialog-error');box.textContent=err.message;box.hidden=false;}
   finally{button.disabled=false;}
  };
  dialog.showModal();
 }
 root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 root.querySelector('#close-dialog').onclick=root.querySelector('#cancel-dialog').onclick=()=>dialog.close();
 root.querySelector('#export-backup').onclick=()=>downloadJson({...state,products:products()},'jn-backup-local.json');
 render();
}
