const KEY = 'jn-studio-v1';
const blank = () => ({products:null, orders:[], clients:[]});
export function readStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!raw || typeof raw !== 'object') return blank();
    return {products:Array.isArray(raw.products)?raw.products:null, orders:Array.isArray(raw.orders)?raw.orders:[], clients:Array.isArray(raw.clients)?raw.clients:[]};
  } catch { return blank(); }
}
export function saveStore(state) {
  try {localStorage.setItem(KEY,JSON.stringify(state));}
  catch {throw new Error('Não foi possível salvar neste navegador. Libere espaço ou use imagens menores.');}
}
export async function loadCatalog() {
  const response = await fetch('/assets/data/catalog.json');
  if (!response.ok) throw new Error('Não foi possível carregar o catálogo.');
  return response.json();
}
