// 큰 시험용 가짜 Firestore: 메모리에 올린 한 학기 자료 · 요청마다 40ms 지연 · 읽은 문서 수 세기
const DB = await (await fetch('/__mockdb.json')).json();
const KIDS = new Map();
const parentOf = (k) => k.slice(0, k.lastIndexOf('/'));
const addKid = (k) => { const p = parentOf(k); if (!KIDS.has(p)) KIDS.set(p, new Set()); KIDS.get(p).add(k); };
Object.keys(DB).forEach(addKid);
window.__reads = 0; window.__reqs = 0; window.__writes = 0;
const lag = () => new Promise((r) => setTimeout(r, 40));
function ts(v) { if (v && typeof v === 'object' && v.__ts) return { toMillis: () => v.__ts }; if (Array.isArray(v)) return v.map(ts); if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = ts(v[k]); return o; } return v; }
function clean(v) { if (v && v.__st) return { __ts: Date.now() }; if (Array.isArray(v)) return v.map(clean); if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = clean(v[k]); return o; } return v; }
export function getFirestore() { return {}; }
const P = (base, segs) => (base && base.path ? base.path.split('/') : []).concat(segs).join('/');
export function doc(base, ...segs) { const path = P(base, segs); return { type: 'doc', path, id: path.split('/').pop() }; }
export function collection(base, ...segs) { const path = P(base, segs); return { type: 'col', path, id: path.split('/').pop() }; }
export function where(f, op, v) { return { f, op, v }; }
export function query(col, ...w) { return { type: 'col', path: col.path, w }; }
export function serverTimestamp() { return { __st: 1 }; }
export function increment(n) { return n; }
const snapDoc = (path, d) => ({ id: path.split('/').pop(), exists: () => d !== undefined, data: () => (d === undefined ? undefined : ts(structuredClone(d))) });
export async function getDoc(ref) { await lag(); window.__reqs++; window.__reads++; return snapDoc(ref.path, DB[ref.path]); }
function deepMerge(a, b) { if (!a || typeof a !== 'object' || Array.isArray(a) || !b || typeof b !== 'object' || Array.isArray(b)) return b; const o = { ...a }; for (const k in b) o[k] = deepMerge(a[k], b[k]); return o; }
export async function setDoc(ref, data, opt) { await lag(); window.__writes++; DB[ref.path] = opt && opt.merge ? deepMerge(DB[ref.path] || {}, clean(data)) : clean(data); addKid(ref.path); }
export async function updateDoc(ref, data) { await lag(); DB[ref.path] = { ...DB[ref.path], ...clean(data) }; }
export async function addDoc(col, data) { const id = Math.random().toString(36).slice(2, 10); await setDoc(doc(col, id), data); return doc(col, id); }
export async function deleteDoc(ref) { await lag(); window.__writes++; delete DB[ref.path]; const s = KIDS.get(parentOf(ref.path)); if (s) s.delete(ref.path); }
export async function getDocs(q) {
  await lag(); window.__reqs++;
  const ks = [...(KIDS.get(q.path) || [])].filter((k) => DB[k] && (q.w || []).every((w) => DB[k][w.f] === w.v));
  window.__reads += Math.max(1, ks.length);
  const docs = ks.map((k) => ({ id: k.split('/').pop(), data: () => ts(structuredClone(DB[k])) }));
  return { docs, forEach: (f) => docs.forEach(f) };
}
export function onSnapshot() { return () => {}; }
