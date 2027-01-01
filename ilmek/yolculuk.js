// İlmek İlmek Maarif: yolculuk sayfasının etkileşimleri
{
const sec = (kap, n, ad = 'aria-pressed') => $$('button', kap).forEach((b, i) => b.setAttribute(ad, i === n));
const gorunce = (e, f) => { const o = new IntersectionObserver(g => { if (g.some(x => x.isIntersecting)) { o.disconnect(); f() } }, { threshold: .55 }); o.observe(e) };
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a };
// sekme listelerinde ok tuşları
document.addEventListener('keydown', e => { const l = e.target.closest?.('[role=tablist]'), y = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!l || !y) return; const B = $$('[role=tab]', l), b = B[(B.indexOf(e.target) + y + B.length) % B.length]; b.focus(); b.click(); e.preventDefault() });

{ // altı ip
  const B = $$('#ipler button'), C = $$('#cumle span'); let oto;
  const yap = n => B.forEach((b, i) => { b.classList.toggle('ac', i <= n); b.setAttribute('aria-pressed', i <= n); C[i].classList.toggle('ac', i <= n) });
  B.forEach((b, i) => b.onclick = () => { clearInterval(oto); yap(i) });
  gorunce($('#cumle'), () => { if (az) return yap(5); let i = 0; yap(0); oto = setInterval(() => { yap(++i); if (i > 4) clearInterval(oto) }, 1500) });
}
{ const k = $('#kokler'); $$('button', k).forEach((b, i) => b.onclick = () => { sec(k, i); $('#kokbilgi').textContent = V.KOK[i][2] }) }
{ // dört bütünlük
  const d = $('#dort'), yaz = id => { const k = Kid[id]; $('#dortbilgi').innerHTML = `<h3>${esc(k.ad)}<small lang="en">${esc(k.en)}</small></h3><div><p class="g">${esc(k.n)}</p><p>${esc(k.o)}</p></div><div><p class="alinti">“${esc(k.r)}”<cite>Ortak Metin, s. ${k.s}</cite></p><p>${esc(k.f)}</p></div>` };
  $$('button', d).forEach((b, i) => b.onclick = () => { sec(d, i, 'aria-selected'); yaz(b.dataset.d) }); yaz('ontolojik');
}
{ // beş terazi
  const t = $('#terazi'), g = $('#tr'), u = $$('.uc span', t); let n = 0;
  const ciz = () => {
    const d = V.DENGE[n], v = +g.value, a = v * .17; u[0].textContent = d[0]; u[1].textContent = d[1];
    $('#kol').setAttribute('transform', `rotate(${a} 200 50)`); const r = a * Math.PI / 180, x = Math.cos(r) * 140, y = Math.sin(r) * 140;
    $('#kefe1').setAttribute('transform', `translate(${200 - x} ${50 - y})`); $('#kefe2').setAttribute('transform', `translate(${200 + x} ${50 + y})`);
    const s = d[v < -22 ? 2 : v > 22 ? 3 : 4], o = $('output', t); if (o.textContent !== s) o.textContent = s; o.style.color = Math.abs(v) <= 22 ? 'var(--cehri)' : '';
  };
  g.oninput = ciz; $$('.sira button', t).forEach((b, i) => b.onclick = () => { n = i; sec($('.sira', t), i); g.value = i % 2 ? 75 : -70; ciz() }); ciz();
}
{ // profil çarkı
  const s = $('#cark'), N = V.PROFIL.length, renk = ['#b5322a', '#5b2947', '#2a3f7a', '#1c6b75', '#3a4f86', '#8b3a63', '#4d6b3e', '#1f7f86', '#7a4a26', '#9a2620']; let ib = false, n = 0;
  const nk = (r, a) => [Math.cos(a) * r, Math.sin(a) * r].map(x => x.toFixed(1)).join(' ');
  const ciz = () => {
    s.innerHTML = V.PROFIL.map((p, i) => { const a = (i / N) * 2 * Math.PI - Math.PI / 2 - Math.PI / N, b = a + 2 * Math.PI / N, m = (a + b) / 2, y = ib && !p[2];
      return `<g role="button" tabindex="0" aria-label="${esc(Kid[p[0]].ad)}" aria-pressed="${i === n}" class="${i === n ? 'sec' : ''}"><path d="M${nk(128, a + .012)}A128 128 0 0 1 ${nk(128, b - .012)}L${nk(250, b - .02)}L${nk(302, m)}L${nk(250, a + .02)}Z" fill="${y ? '#e5ad2f' : ib ? '#2c0f0d' : renk[i]}"/><text x="${Math.cos(m) * 205}" y="${Math.sin(m) * 205 + 5}" text-anchor="middle"${y ? ' style="fill:#231712"' : ''}>${esc(Kid[p[0]].ad.replace(' (profil)', ''))}</text></g>` }).join('')
      + `<circle r="122" fill="#e5ad2f"/><circle r="93" fill="#efe8da"/><defs><path id="yy" d="M-103 0A103 103 0 0 1 103 0"/><path id="yz" d="M-112 0A112 112 0 0 0 112 0"/></defs><text class="cev" text-anchor="middle"><textPath href="#yy" startOffset="50%">ruh ve beden</textPath></text><text class="cev" text-anchor="middle"><textPath href="#yz" startOffset="50%">ruh ve beden</textPath></text><g fill="#231712" text-anchor="middle"><text class="ort" y="-16" style="fill:#231712">Yetkin ve</text><text class="ort" y="11" style="fill:#231712">erdemli</text><text class="ort" y="38" style="fill:#231712">insan</text></g>`;
    $$('g[role=button]', s).forEach((g, i) => { g.onclick = () => { n = i; ciz(); yaz() }; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); n = i; ciz(); yaz(); $$('g[role=button]', s)[i].focus() } } });
  };
  const yaz = () => { const p = V.PROFIL[n], k = Kid[p[0]]; $('#profilbilgi').innerHTML = `<h3>${esc(k.ad.replace(' (profil)', ''))} <small lang="en" style="font:500 16px var(--ic);opacity:.85">${esc(k.en)}</small></h3><p class="g" style="margin-top:12px">${esc(k.n)}</p><ul class="bilesen">${p[1].split(' · ').map(x => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(k.o)}</p>${ib ? `<p><strong>IB:</strong> ${p[2] ? `<span lang="en">${p[2]}</span>` : 'ana başlık olarak karşılığı yok'}</p>` : ''}` };
  $('#ibdugme').onclick = e => { ib = !ib; e.currentTarget.setAttribute('aria-pressed', ib); $('#ibnot').hidden = !ib; ciz(); yaz() }; ciz(); yaz();
}
{ // çıktı tezgâhı
  const t = $('#tezgah'); let a = 0, b = 0;
  const dok = (m, r) => esc(m).replace(/\{(\w)\}/g, (_, h) => `<span class="bil">${esc(V.KONU[a][h])}</span>`);
  const yaz = () => { const c = V.CIKTI[b]; $('.cik', t).innerHTML = dok(c.b).replace(/(<\/span>)(.*)$/, '$1<span class="bec">$2</span>'); const o = $('ol', t); o.className = ''; o.innerHTML = c.s.map(x => `<li>${dok(x)}</li>`).join(''); void o.offsetWidth; o.className = 'ormeli' };
  $$('[data-t=konu] button', t).forEach((e, i) => e.onclick = () => { a = i; sec($('[data-t=konu]', t), i); yaz(); sayac('tezgah') }); $$('[data-t=bec] button', t).forEach((e, i) => e.onclick = () => { b = i; sec($('[data-t=bec]', t), i); yaz(); sayac('tezgah') }); yaz();
}
{ // basamakları sırala
  const t = $('#siralama'), P = V.K.filter(k => k.sb && k.sb.length > 2 && k.id !== 'kb2-16'); let son = P.find(k => k.id === 'kb2-5');
  const kur = k => { let s = 0; $('strong', t).textContent = k.ad; const d = $('.siralama', t); let q = kar(k.sb); while (q.every((x, i) => x === k.sb[i])) q = kar(k.sb);
    d.innerHTML = q.map(x => `<button type="button">${esc(x)}</button>`).join(''); $$('button', d).forEach(b => b.onclick = () => { if (b.classList.contains('tamam')) return; if (b.textContent === k.sb[s]) { b.classList.add('tamam'); b.textContent = ++s + '. ' + k.sb[s - 1]; if (s === k.sb.length) { d.insertAdjacentHTML('beforeend', `<p style="margin-top:12px"><strong>Oldu.</strong> ${esc(k.n)}</p>`) } } else { b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis') } }) };
  $('.cip', t).onclick = () => { let k; do k = P[Math.random() * P.length | 0]; while (k === son); kur(son = k) }; kur(son);
}
{ // kandiller
  const B = $$('#kandiller button'), g = $('#kandilbilgi');
  B.forEach(b => b.onclick = () => { b.classList.add('yan'); b.setAttribute('aria-pressed', true); const k = Kid[b.dataset.e], y = B.filter(x => x.classList.contains('yan')).length;
    g.innerHTML = `<h3>${esc(k.ad)} <small lang="en" style="font:500 16px var(--ic);opacity:.85">${esc(k.en)}</small></h3><p class="g" style="margin:10px 0 6px">${esc(k.n)}</p><p>${esc(k.o)} <a class="kv" data-k="${k.id}" href="/ilmek/sozluk/#${k.id}">Resmî tanım</a></p><p class="kucuk">${y === 21 ? 'Yirmi bir kandil de yandı. Şimdi ortalık aydınlık.' : y + ' / 21 kandil yandı'}</p>`; if (y === 21) sayac('kandiller') });
}
$('#caseldugme').onclick = e => { const d = $('#dokuz'), v = d.classList.toggle('esle'); e.currentTarget.setAttribute('aria-pressed', v); $('#caselnot').hidden = !v; $$('button', d).forEach(b => { b.classList.toggle('var', !!b.dataset.c); const s = $('small', b); s.textContent = v ? (b.dataset.c ? 'CASEL: ' + b.dataset.c : 'Bizde ayrıca') : Kid[b.dataset.k].en }) };
{ // eylemden erdeme
  const t = $('#eylem'), s = $('#halkasvg'), Y = { toplum: ['aile ve toplum', 205], cevre: ['çevre', 290], insan: ['insan', 120], cati: ['çatı', 62] };
  const hal = { insan: 'Huzurlu insan', toplum: 'Huzurlu aile ve toplum', cevre: 'Yaşanabilir çevre', cati: 'Çatı değer: bütün halkaları örter' };
  s.innerHTML = `<circle data-h="cevre" cx="320" cy="320" r="300" fill="#4d6340"/><circle data-h="toplum" cx="320" cy="320" r="225" fill="#7a1512"/><circle data-h="insan" cx="320" cy="320" r="148" fill="#1b2a52"/><circle data-h="cati" cx="320" cy="320" r="72" fill="#efe8da"/><g><text class="bb" x="320" y="314" style="fill:#231712">Saygı</text><text x="320" y="333" style="fill:#231712">Sorumluluk</text><text x="320" y="350" style="fill:#231712">Adalet</text></g><text class="bb" x="320" y="212">Huzurlu insan</text><text class="bb" x="320" y="137">Huzurlu aile ve toplum</text><text class="bb" x="320" y="54">Yaşanabilir çevre</text><text x="320" y="496" style="font-size:13px">çalışkanlık · mahremiyet · mütevazılık</text><text x="320" y="436" style="font-size:12.5px">sabır · tasarruf · sağlıklı yaşam</text><text x="320" y="517" style="font-size:13px"></text><path class="yol"/><circle class="tas" r="0" fill="#e5ad2f"/><text class="tasad bb"></text>`;
  s.querySelectorAll('text[style*="12.5"],text[style*="13px"]').forEach(x => x.remove());
  const yap = i => { const e = V.EYLEM[i], k = Kid[e[3]], h = e[4]; sec($('.sira', t), i);
    $('.adim3', t).innerHTML = `<div style="--r:#efe8da"><b>Eylem · ${e[1]}</b><span>${esc(e[2])}</span></div><div style="--r:#a8231d"><b>Değer · ${k.kod}</b><span>${esc(k.ad.replace(' (değer)', ''))} <small lang="en" style="font:500 15px var(--ic);opacity:.85">${esc(k.en)}</small></span></div><div style="--r:#e5ad2f"><b>Vardığı yer</b><span>${hal[h]}</span></div>`;
    $$('circle[data-h]', s).forEach(c => { c.style.stroke = '#e5ad2f'; c.style.strokeWidth = c.dataset.h === h ? 9 : 0 });
    const r = { cati: 72, insan: 148, toplum: 225, cevre: 300 }[h], a = .62 + (i % 5) * .22, x = 320 + Math.cos(a) * r, y = 320 + Math.sin(a) * r, p = $('.yol', s), sx = 320 + Math.cos(a) * 34;
    p.setAttribute('d', `M320 372Q${320 + Math.cos(a + .7) * r * .6} ${330 + Math.sin(a + .7) * r * .6} ${x} ${y}`); s.classList.remove('cal'); void s.getBoundingClientRect(); s.classList.add('cal');
    const c = $('.tas', s); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 13); const l = $('.tasad', s); l.textContent = h === 'cati' ? '' : k.ad.replace(' (değer)', ''); l.setAttribute('x', Math.min(540, Math.max(100, x))); l.setAttribute('y', y + (y > 560 ? -24 : 36)) };
  $$('.sira button', t).forEach((b, i) => b.onclick = () => { yap(i); sayac('eylem') }); yap(0);
}
{ // vadi sistemi (temsilî)
  const t = $('#sis'), s = $('svg', t), a = $('#agac'), D = $$('.duzey span', t), o = { fidan: 0, damla: 0 }; let ell = false;
  const dug = { orman: [110, 110], yagmur: [310, 62], dere: [470, 190], tarla: [380, 372], sehir: [130, 352] }, ad = { orman: 'Orman', yagmur: 'Yağmur', dere: 'Dere', tarla: 'Tarla', sehir: 'Şehir' };
  const bag = [['orman', 'yagmur'], ['yagmur', 'dere'], ['dere', 'tarla'], ['tarla', 'sehir'], ['orman', 'dere'], ['sehir', 'orman']];
  const ciz = () => {
    const k = +a.value, or = Math.min(100, 100 - k + o.fidan * 30), ya = 35 + or * .65, de = ya * .7 + or * .3, ta = Math.min(100, de + o.damla * 22), se = ta * .6 + de * .4, d = { orman: or, yagmur: ya, dere: de, tarla: ta, sehir: se };
    s.innerHTML = bag.map(([x, y]) => { const [x1, y1] = dug[x], [x2, y2] = dug[y], g = Math.min(d[x], d[y]); return `<path class="bag" d="M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * .18} ${(y1 + y2) / 2 - (x2 - x1) * .18} ${x2} ${y2}" stroke-width="${(1.5 + g * .1).toFixed(1)}" opacity="${(.25 + g / 133).toFixed(2)}" style="animation-duration:${(3.2 - g * .024).toFixed(2)}s"/>` }).join('')
      + Object.entries(dug).map(([i, [x, y]]) => { const v = d[i], r = v > 75 ? '#6b8350' : v > 50 ? '#b5892a' : v > 30 ? '#b3552a' : '#8a1f1b'; return `<circle cx="${x}" cy="${y}" r="${(34 + v * .2).toFixed(1)}" fill="${r}" stroke="#efe8da" stroke-width="3"/><text class="dd" x="${x}" y="${y}">${ad[i]}</text><text x="${x}" y="${y + 20}">%${Math.round(v)}</text>` }).join('');
    const dz = o.fidan || o.damla ? 2 : ell ? 1 : 0; D.forEach((e, i) => e.classList.toggle('ac', i <= dz));
    $('#sissoz').textContent = dz === 0 ? 'Vadi sağlıklı. Sürgüyü sağa çekip ağaçları kesin; ipin öbür ucunda ne olduğuna bakın.' : dz === 2 ? 'Şimdi bildiğinizle bir iş yaptınız. ' + (o.fidan && o.damla ? 'Fidan yağmuru, damla sulama tarlayı ayağa kaldırdı. Tek ipi çekince bütün vadi nefes aldı.' : o.fidan ? 'Fidanlar ormanı, orman yağmuru, yağmur dereyi besledi.' : 'Tarla daha az suyla yetindi, dere şehre de kaldı.') : k > 60 ? 'Kimse şehre dokunmadı. Ama orman azalınca yağmur, yağmur azalınca dere, dere azalınca tarla ve sofra küçüldü.' : k > 15 ? 'Yağmur ve dere zayıflamaya başladı. Parçaların birbirine nasıl bağlı olduğunu görüyorsunuz.' : 'Ormandaki küçük bir değişiklik bile dereye kadar yürüyor.';
  };
  a.oninput = () => { ell = true; ciz() }; $$('[data-o]', t).forEach(b => b.onclick = () => { o[b.dataset.o] ^= 1; b.setAttribute('aria-pressed', !!o[b.dataset.o]); ciz(); sayac('sistem') }); ciz();
}
{ // beceri, eğilim, değer
  const t = $('#ayirt'), A = { beceri: 'Beceri', egilim: 'Eğilim', deger: 'Değer' }; let L, n, d;
  const bas = () => { L = kar(V.AYIR); n = d = 0; sor() };
  const sor = () => { const [s] = L[n]; t.innerHTML = `<p class="soz">${esc(s)}</p><div class="sira">${Object.entries(A).map(([i, x]) => `<button type="button" class="cip" data-c="${i}">${x}</button>`).join('')}</div><p class="kucuk" style="margin-top:18px">${n + 1} / ${L.length}</p>`; $$('button', t).forEach(b => b.onclick = () => cev(b)) };
  const cev = b => { const [, c, a] = L[n], ok = b.dataset.c === c; d += ok; $$('button', t).forEach(x => { x.disabled = true; x.setAttribute('aria-pressed', x.dataset.c === c) }); $('.kucuk', t).outerHTML = `<p class="g" style="margin-top:20px"><strong>${ok ? 'Evet.' : A[c] + '.'}</strong> ${esc(a)}</p><button type="button" class="dg" style="background:var(--murekkep);color:var(--yun)">${n + 1 < L.length ? 'Sıradaki' : 'Bitir'}</button>`; const s = $('.dg', t); s.onclick = () => { if (++n < L.length) return sor(); sayac('ayirt-bitti', d); t.innerHTML = `<p class="soz" style="min-height:0">${L.length} cümleden ${d} tanesini doğru ipe koydunuz.</p><p class="g" style="margin-top:16px">${d > 7 ? 'Modelin en ince ayrımı artık elinizde.' : 'Üç soruyu yeniden hatırlayın: Ne yapabiliyor? Neye yatkın? Neyi doğru bulup yaşıyor?'}</p><button type="button" class="cip">Baştan dene</button>`; $('button', t).onclick = bas }; s.focus({ preventScroll: true }) };
  bas();
}
{ // ders ve gölge
  const T = $('#adimlar'), g = $('.golge'), sa = $('#saat'), ren = { bilgi: 'Bilgi', beceri: 'Beceri', egilim: 'Eğilim', sdb: 'Sosyal-duygusal', deger: 'Değer', okur: 'Okuryazarlık', ders: 'Öğretmen kararı' };
  const yaz = n => { const d = V.DERS[n], k = Kid[d[0]]; $$('button', T).forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.classList.toggle('gec', i < n) }); $('#sahne').innerHTML = `<h3>${d[1]} <small lang="en">${d[2]}</small></h3><p class="g" style="margin:14px 0 16px">${esc(d[3])}</p><p>${esc(k.n)} <a class="kv" data-k="${k.id}" href="/ilmek/sozluk/#${k.id}">Resmî tanım</a></p><p class="ipnot">${d[4].map(r => `<span style="--r:var(--t-${r})">${ren[r]}</span>`).join('')}</p>${n < 6 ? '<button type="button" class="dg" style="background:var(--kok);color:var(--yun)">Sonraki durak</button>' : '<p><strong>Döngü burada kapanır ve gelecek yıl yeniden açılır.</strong></p>'}`; const s = $('#sahne .dg'); if (s) s.onclick = () => { yaz(n + 1); T.children[n + 1].scrollIntoView({ block: 'nearest', inline: 'center' }) } };
  $$('button', T).forEach((b, i) => b.onclick = () => yaz(i)); yaz(0);
  const ciz = () => { const h = +sa.value, a = (h - 6) / 12 * Math.PI, gx = 280 - Math.cos(a) * 245, gy = 262 - Math.sin(a) * 215, y = Math.min(260, 92 / Math.tan(Math.max(.16, Math.sin(a) * 1.18)) * .9) * Math.sign(Math.cos(a) || 1), ak = Math.abs(h - 12) / 5;
    $('#saatyaz').textContent = `${h | 0}.${String(h % 1 * 60).padStart(2, '0')}`;
    g.innerHTML = `<defs><linearGradient id="gok" x2="0" y2="1"><stop stop-color="${ak > .6 ? '#d98a4a' : '#3b83a0'}"/><stop offset="1" stop-color="${ak > .6 ? '#f3c87c' : '#cfe3df'}"/></linearGradient></defs><rect width="560" height="330" fill="url(#gok)"/><circle cx="${gx}" cy="${gy}" r="26" fill="#f2bd3a" stroke="#fff3c9" stroke-width="5"/><path d="M0 262Q140 246 280 262T560 258V330H0Z" fill="#6b8350"/><path d="M276 266L${280 + y} 284L${280 + y} 290L286 272Z" fill="#1d2b1a" opacity=".62"/><rect x="275" y="158" width="11" height="112" fill="#5a3722"/><path d="M286 158H290V266H286Z" fill="#8a5a38"/><text x="24" y="314" font-family="Hanken,sans-serif" font-weight="700" font-size="16" fill="#fff">Gölge: ${Math.round(Math.abs(y) * .9)} cm</text>` };
  sa.oninput = ciz; ciz();
}
{ // kod çözücü
  const t = $('#kodsec'), R2 = ['#8c1a17', '#1b2a52', '#4d6340', '#672b4b', '#3f2517'];
  const yaz = i => { const k = V.KOD[i]; sec(t, i); $('#kodgoster').innerHTML = `<div class="kodlar">${k[3].map((p, j) => `<div style="--r:${R2[j]}"><b>${p[0]}</b><small>${esc(p[1])}</small></div>`).join('')}</div><p class="g"><strong>${esc(k[1])}</strong><br>${esc(k[2])}.</p>` };
  $$('button', t).forEach((b, i) => b.onclick = () => yaz(i)); yaz(0);
}
{ // dünya
  const t = $('#ulkeler'), yaz = i => { const d = V.DUNYA[i]; sec(t, i, 'aria-selected'); $('#ulke').innerHTML = `<div class="karsi"><div class="tam"><h3>${d.ad} <small lang="en" style="font:500 17px var(--ic);opacity:.85">${d.belge}</small></h3><p class="g" style="margin:12px 0 4px">${esc(d.ne)}</p></div><div><b>Buluştuğumuz yer</b>${esc(d.ortak)}</div><div><b>Bizim desenimiz</b>${esc(d.fark)}</div><div class="tam"><b>Onlarda takdir ettiğimiz</b>${esc(d.takdir)} <a href="${d.u}" rel="noopener">Kaynağa git</a></div></div>` };
  $$('button', t).forEach((b, i) => b.onclick = () => { yaz(i); sayac('dunya', V.DUNYA[i].id) }); yaz(0);
}
// düğüm soruları
$$('.dugum').forEach(t => {
  const id = t.dataset.s, Q = V.SORU[id]; let tarama = false;
  const ciz = () => {
    const bil = S.q[id] || [], n = Q.findIndex((_, i) => !bil.includes(i)), tam = n < 0;
    t.innerHTML = `<div>${tam ? `<h3>Bu şeridi dokudunuz.</h3><p>Üç düğüm de sağlam. Kiliminizde yerini aldı.</p><button type="button" class="cip">Soruları yeniden gör</button>` : `<p class="kucuk">${id === 'kok' ? 'İlk düğümünüz. ' : ''}${bil.length + 1}. düğüm</p><h3>${esc(Q[n][0])}</h3><div class="sec">${kar(Q[n][1]).map(x => `<button type="button">${esc(x)}</button>`).join('')}</div>`}</div><canvas aria-hidden="true"></canvas>`;
    const c = $('canvas', t), z = 8; c.width = 26 * z; c.height = 13 * z; const x = c.getContext('2d'); cozgu(x, c.width, c.height, z); bantCiz(x, id, 0, 0, 26, 13, z, bil.length / 3, true);
    if (tam) { $('.cip', t).onclick = () => { delete S.q[id]; kaydet(); ciz() }; return }
    $$('.sec button', t).forEach(b => b.onclick = () => {
      if (b.textContent !== Q[n][1][0]) { b.className = 'y'; b.disabled = true; if (!$('.acik2', t)) t.firstChild.insertAdjacentHTML('beforeend', '<p class="acik2">İp kaydı. Bir daha deneyin.</p>'); return }
      b.className = 'd'; $$('.sec button', t).forEach(q => q.disabled = true); $('.acik2', t)?.remove(); (S.q[id] ||= []).push(n); kaydet(); sayac('dugum', id);
      const f0 = bil.length ? (S.q[id].length - 1) / 3 : 0, f1 = S.q[id].length / 3, t0 = performance.now(); const an = s => { const p = az ? 1 : Math.min(1, (s - t0) / 700); bantCiz(x, id, 0, 0, 26, 13, z, f0 + (f1 - f0) * p, true); if (p < 1) requestAnimationFrame(an) }; requestAnimationFrame(an);
      t.firstChild.insertAdjacentHTML('beforeend', `<p class="acik2"><strong>Düğüm tuttu.</strong> ${esc(Q[n][2])}</p><button type="button" class="dg">${S.q[id].length < 3 ? 'Sıradaki düğüm' : 'Şeridi gör'}</button>`); const s = $('.dg', t); s.onclick = ciz; s.focus({ preventScroll: true });
    });
  };
  ciz();
});
{ // büyük kilim
  const e = $('#buyuk'), yap = () => { const o = kilimCiz(e), n = dugumSay(), m = V.K.length; $('#kilimsoz').textContent = n === 0 ? 'Tezgâh kurulu, çözgüler gerili. İlk ilmeği atmanız yeter.' : o === 1 && V.K.every(k => S.k[k.id]?.b > 0) ? 'Kiliminiz tamamlandı. Elinize, aklınıza, kalbinize sağlık.' : `Şu ana kadar ${n} ilmek attınız. ${o === 1 ? 'On şeridin onu da dokundu; şimdi sıra kenar suyunda.' : 'Dokunmamış yerler hangi duraklara dönmeniz gerektiğini gösteriyor.'}` };
  document.addEventListener('ilmek', yap); yap();
  $('#indir').onclick = () => e.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'maarif-kilimim.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); sayac('kilim-indirdi') });
}
}
