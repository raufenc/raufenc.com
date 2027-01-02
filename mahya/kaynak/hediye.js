// Hediye bağlantısı: söz ve iki ad, adresin # kısmında taşınır; sunucuya gitmez, hiçbir yerde saklanmaz.
// Kaba söz süzgeci (ilk eşik; her şeyi yakalamaz). Kök: kelimenin başında aranır. Tam: yalnız tek başına kelimeyse.
const KOK = /^(siktir|sikey|sikti|sikiş|orosp|yarra[kğ]|pezeven|kahpe|gerizek|şerefsiz|amcı[kğ]|amına|götver|kaltak|kevaşe|piçler|dallama|yavşak|puşt)/, TAM = /^(amk|aq|amq|sik|sikik|piç|göt|ibne|ipne|salak|aptal|mal|hıyar|oç|mk|bok|dangalak|fuck|shit|bitch)$/;
function kaba(s) { const k = s.toLocaleLowerCase('tr').split(/[^\p{L}]+/u).filter(Boolean).map(x => x.replace(/(.)\1{2,}/gu, '$1')); const tek = k.every(x => x.length < 3) && k.length > 1 ? [k.join('')] : []; return [...k, ...tek].some(x => KOK.test(x) || TAM.test(x)); }
export const temizle = s => { s = String(s || '').normalize('NFC').replace(/[^\p{L}\s'’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 22).trim(); return kaba(s) ? '' : s; };
const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const coz = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
export const yaz = (id, kime, kimden, muhur = '') => 'h-' + id + '-' + b64(temizle(kime) + '\n' + temizle(kimden) + (muhur ? '\n' + muhur : ''));
export function oku(h) { try { const m = /^#?h-([a-z]+)-([\w-]*)$/.exec(h || ''); if (!m) return null; const [a, b, c] = coz(m[2]).split('\n'); return { id: m[1], kime: '', kimden: temizle(b), muhur: /^[\w-]{16}$/.test(c || '') ? c : '' }; } catch (e) { return null; } }

// Ad denetimi: yanıt { tamam, muhur } | { tamam: false } | null (denetim şu an çalışmıyor)
const gorulen = new Map();
export async function denetle(ad, muhur = '', bekle = 14000) { const t = temizle(ad); if (!t) return { tamam: false }; if (gorulen.has(t)) return gorulen.get(t);
  try { const y = await fetch('/api/mahya-ad/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ad: t, muhur }), signal: AbortSignal.timeout(bekle) }); const v = await y.json(); if (typeof v.tamam !== 'boolean') return null; gorulen.set(t, v); return v; } catch (e) { return null; } }
export const bildirAd = (ad, soz) => fetch('/api/mahya-ad/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ bildir: 1, ad, soz }) }).then(r => r.ok, () => false);
