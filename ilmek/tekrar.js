// İlmek İlmek Maarif: aralıklı tekrar (1, 3, 7, 16, 35 gün)
{
const GUN = 864e5, ARA = [0, 1, 3, 7, 16, 35], alan = $('#alan'), ilk = alan.innerHTML;
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
let ip = '';
const sade = k => k.ad.replace(/ \((değer|eğilim|profil)\)/, '');
const perde = (m, k) => { const g = sade(k).toLocaleLowerCase('tr').split(/[ ,()]+/).filter(w => w.length > 3).map(w => w.slice(0, Math.max(4, w.length - 3)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); return g.length ? m.replace(new RegExp(`(?<!\\p{L})(${g.join('|')})\\p{L}*`, 'giu'), '……') : m };
const cel = (k, n = 3) => { const ay = V.K.filter(x => x.a === k.a && x.id !== k.id && sade(x) !== sade(k)), oteki = V.K.filter(x => x.a !== k.a && sade(x) !== sade(k)); return [...kar(ay), ...kar(oteki)].slice(0, n) };
const TUR = [
  k => ({ s: `Bu sade tarif hangi kavramı anlatır?<br><em>${esc(perde(k.n, k))}</em>`, c: k.ad, y: cel(k).map(x => x.ad) }),
  k => ({ s: `Bu hangi kavrama örnektir?<br><em>${esc(perde(k.o, k))}</em>`, c: k.ad, y: cel(k).map(x => x.ad) }),
  k => ({ s: `“${esc(k.ad)}” dünyada nasıl söylenir?`, c: k.en, y: cel(k).map(x => x.en), l: 'en' }),
  k => ({ s: `<span lang="en">“${esc(k.en)}”</span> bizde hangi kavramdır?`, c: k.ad, y: cel(k).map(x => x.ad) }),
];
function giris() {
  alan.innerHTML = ilk; const s = Date.now(), vak = V.K.filter(k => S.k[k.id] && S.k[k.id].t <= s).length, bil = V.K.filter(k => S.k[k.id]?.b > 0).length;
  $('#durum').innerHTML = `<strong>${bil} / ${V.K.length}</strong> kavram aklınızda. ${vak ? vak + ' kavramın tekrar vakti geldi.' : bil ? 'Bugün bekleyen tekrar yok; yeni kavramlara geçebilirsiniz.' : 'İlk turu birlikte atalım.'}`;
  $('#sec').innerHTML = [['', 'Hepsi'], ...Object.entries(V.AILE)].map(([i, t]) => `<button type="button" class="cip" data-i="${i}" aria-pressed="${i === ip}">${t}</button>`).join('');
  $$('#sec button').forEach(b => b.onclick = () => { ip = b.dataset.i; $$('#sec button').forEach(x => x.setAttribute('aria-pressed', x === b)) }); $('#basla').onclick = tur;
}
function tur() {
  const s = Date.now(), H = V.K.filter(k => !ip || k.a === ip), v = kar(H.filter(k => S.k[k.id] && S.k[k.id].t <= s)), y = H.filter(k => !S.k[k.id]), g = kar(H.filter(k => S.k[k.id] && S.k[k.id].t > s));
  const L = [...v, ...(ip ? y : y.slice(0, 24).sort(() => Math.random() - .5)), ...g].slice(0, 10), iz = []; let n = 0; sayac('tekrar-basladi');
  const sor = () => {
    const k = L[n], ku = S.k[k.id]?.b || 0, q = TUR[(ku + n) % TUR.length](k);
    alan.innerHTML = `<div class="ilerle" role="img" aria-label="${n + 1} / ${L.length}">${L.map((_, i) => `<i class="${iz[i] === undefined ? '' : iz[i] ? 'd' : 'y'}"></i>`).join('')}</div><p class="soru">${q.s}</p><div class="sec"${q.l ? ' lang="en"' : ''}>${kar([...new Set([q.c, ...q.y])]).map(x => `<button type="button">${esc(x)}</button>`).join('')}</div><div id="son" aria-live="polite"></div>`;
    $$('.sec button', alan).forEach(b => b.onclick = () => {
      const ok = b.textContent === q.c; iz[n] = ok; b.className = ok ? 'd' : 'y'; $$('.sec button', alan).forEach(x => { x.disabled = true; if (x.textContent === q.c) x.className = 'd' });
      const yb = ok ? Math.min(5, ku + 1) : 0; S.k[k.id] = { b: yb, t: Date.now() + ARA[yb] * GUN }; kaydet(); $$('.ilerle i')[n].className = ok ? 'd' : 'y';
      $('#son').innerHTML = `<p class="g"><strong>${ok ? 'Doğru.' : 'Doğrusu: ' + esc(q.c) + '.'}</strong> ${esc(k.f || k.n)}</p><div class="sira"><button type="button" class="dg">${n + 1 < L.length ? 'Sıradaki' : 'Turu bitir'}</button><a class="cip" style="text-decoration:none;display:inline-flex;align-items:center" data-k="${k.id}" href="/ilmek/sozluk/#${k.id}">Kavramı aç</a></div>`;
      const d = $('#son .dg'); d.onclick = () => ++n < L.length ? sor() : bitir(); d.focus({ preventScroll: true }); $('#son').scrollIntoView({ block: 'nearest' });
    });
  };
  const bitir = () => { const d = iz.filter(Boolean).length, yan = L.filter((_, i) => !iz[i]); sayac('tekrar-bitti', d); alan.innerHTML = `<h2>${L.length} ilmekten ${d} tanesi tuttu.</h2><p class="g">${yan.length ? 'Kayan ilmekler bir sonraki turda yeniden önünüze gelecek: ' + yan.map(k => `<a class="kv" data-k="${k.id}" href="/ilmek/sozluk/#${k.id}">${esc(k.ad)}</a>`).join(', ') + '.' : 'Hepsi sağlam. Yarın bir daha yoklayalım ki kalıcı olsun.'}</p><div class="sira"><button type="button" class="dg">On soru daha</button><a class="dg sade" href="/ilmek/#kilim">Kilimime bak</a></div>`; $('.dg', alan).onclick = tur };
  sor();
}
giris();
}
