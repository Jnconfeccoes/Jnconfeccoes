import { brand } from './config.js';
export const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
export const whatsappUrl = (text = 'Olá, JN! Gostaria de um orçamento de camisetas personalizadas.') => 'https://wa.me/' + brand.whatsapp + '?text=' + encodeURIComponent(text);
export const safeImage = value => {
  if (typeof value !== 'string') return '/assets/images/shirt-1.webp';
  if (/^\/assets\/[a-z0-9/_.-]+$/i.test(value) || /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(value)) return value;
  try { const u = new URL(value); if(u.protocol === 'https:' && !u.username && !u.password) return u.href; } catch {}
  return '/assets/images/shirt-1.webp';
};
export const safeColor = value => /^#[0-9a-f]{6}$/i.test(value) ? value : '#eeeae1';
export function collectQuantities(entries) {
  const rows = entries.map(({model, size, quantity}) => ({model, size, quantity:Number(quantity)}));
  if (rows.some(r => !brand.models.includes(r.model) || !brand.sizes.includes(r.size) || (r.model === 'Oversized' && r.size === 'PP') || !Number.isSafeInteger(r.quantity) || r.quantity < 0 || r.quantity > 9999)) throw new Error('Revise as quantidades: use números inteiros entre 0 e 9999.');
  const selected = rows.filter(r => r.quantity > 0);
  const total = selected.reduce((sum,r) => sum+r.quantity,0);
  if (total < brand.minimum) throw new Error('O pedido mínimo é de 10 peças no total. Você pode combinar modelos e tamanhos.');
  return {rows:selected,total};
}
export function quoteText(data, quantities, hasFiles = false) {
  return ['Olá, JN Confecções! Gostaria de um orçamento.', '', 'Nome: '+data.name, 'WhatsApp: '+data.phone, data.company && 'Empresa: '+data.company, '', 'Total: '+quantities.total+' peças', ...quantities.rows.map(r => r.model+' / '+r.size+': '+r.quantity), '', 'Cor das camisetas: '+(data.color || 'A definir'), 'Cores da estampa: '+(data.print || 'A definir'), data.details && 'Detalhes: '+data.details, hasFiles && 'Vou anexar as referências da arte nesta conversa.'].filter(v => v !== false && v !== undefined).join('\n');
}
export function downloadJson(data, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)], {type:'application/json'}));
  const a = document.createElement('a'); a.href=url; a.download=name; a.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
