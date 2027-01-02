// Hediye bağlantısı: söz ve iki ad, adresin # kısmında taşınır; sunucuya gitmez, hiçbir yerde saklanmaz.
// Kaba söz süzgeci (ilk eşik; her şeyi yakalamaz). Kök: kelimenin başında aranır. Tam: yalnız tek başına kelimeyse.
const KOK = /^(siktir|sikey|sikti|sikiş|orosp|yarra[kğ]|pezeven|kahpe|gerizek|şerefsiz|amcı[kğ]|amına|götver|kaltak|kevaşe|piçler|dallama|yavşak|puşt)/, TAM = /^(amk|aq|amq|sik|sikik|piç|göt|ibne|ipne|salak|aptal|mal|hıyar|oç|mk|bok|dangalak|fuck|shit|bitch)$/;
function kaba(s) { const k = s.toLocaleLowerCase('tr').split(/[^\p{L}]+/u).filter(Boolean).map(x => x.replace(/(.)\1{2,}/gu, '$1')); const tek = k.every(x => x.length < 3) && k.length > 1 ? [k.join('')] : []; return [...k, ...tek].some(x => KOK.test(x) || TAM.test(x)); }
export const temizle = s => { s = String(s || '').normalize('NFC').replace(/[^\p{L}\s'’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 22).trim(); return kaba(s) ? '' : s; };
const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const coz = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
export const yaz = (id, kime, kimden) => 'h-' + id + '-' + b64(temizle(kime) + '\n' + temizle(kimden));
export function oku(h) { try { const m = /^#?h-([a-z]+)-([\w-]*)$/.exec(h || ''); if (!m) return null; const [a, b] = coz(m[2]).split('\n'); return { id: m[1], kime: temizle(a), kimden: temizle(b) }; } catch (e) { return null; } }
