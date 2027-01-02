// Hediye bağlantısı: söz ve iki ad, adresin # kısmında taşınır; sunucuya gitmez, hiçbir yerde saklanmaz.
const KOTU = /(siktir|orospu|yarrak|pezevenk|kahpe|gerizekal|şerefsiz)|(^|[\s.-])(amk|aq|sik|piç|göt|ibne|salak|aptal)(?=$|[\s.-])/i;
export const temizle = s => { s = String(s || '').normalize('NFC').replace(/[^\p{L}\s'’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim(); return KOTU.test(s) ? '' : s; };
const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const coz = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
export const yaz = (id, kime, kimden) => 'h-' + id + '-' + b64(temizle(kime) + '\n' + temizle(kimden));
export function oku(h) { try { const m = /^#?h-([a-z]+)-([\w-]*)$/.exec(h || ''); if (!m) return null; const [a, b] = coz(m[2]).split('\n'); return { id: m[1], kime: temizle(a), kimden: temizle(b) }; } catch (e) { return null; } }
