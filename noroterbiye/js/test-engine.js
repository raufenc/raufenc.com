/* NöroTerbiye — Test Engine
 * Kullanım: sayfaya test sorularını ve config'i tanımla,
 * TestEngine.init(config) ile başlat.
 *
 * config = {
 *   containerId: 'test-area',
 *   questions: [...],      // { soru, secenekler: [{text, puan}], aciklama? }
 *   title: 'Test Adı',
 *   resultRanges: [        // Puan aralıklarına göre sonuç
 *     { min: 0, max: 25, label: '...', text: '...', emoji: '...' },
 *     ...
 *   ],
 *   alanlar: {             // opsiyonel: sonuçta en çok zorlanılan alanı adıyla söyler
 *     ekran: { ad, bolum, sayfa, adim, arac: { ad, url } }, ...
 *   },                     // sorunun alanı `alan`, şıkka göre değişiyorsa şıkta `alan`
 *   onComplete: function(result) {} // opsiyonel callback
 * }
 */

/* Sayaç (3 Ara 2026): her test /noroterbiye/olay/<olay>/<test>/ adresiyle sayılır (kişisel bilgi yok).
 * Olaylar: test-basladi (ilk cevap), test-yarisi (soruların yarısı), test-bitirdi (sonuç), test-paylasti.
 * Ortak sayaç lib/sayac.js üzerinden. Rapor: scripts/trafik.py noroterbiye */
function ntOlay(ad) {
  try {
    const slug = (location.pathname.match(/\/testler\/([a-z0-9-]+)/) || [, 'test'])[1];
    window.sayac?.olay(ad, slug); // lib/sayac.js (yayında her sayfada)
  } catch (e) { /* sayaç hiçbir zaman testi bozmasın */ }
}
// Bir test turunda her olay bir kez: başladı, yarısı, bitirdi
function ntIlerleme(tur, cevaplanan, toplam) {
  if (cevaplanan >= 1 && !tur.basladi) { tur.basladi = true; ntOlay('test-basladi'); }
  if (toplam > 1 && cevaplanan >= Math.ceil(toplam / 2) && cevaplanan < toplam && !tur.yarisi) { tur.yarisi = true; ntOlay('test-yarisi'); }
}
function ntBitti(tur) { if (!tur.bitti) { tur.bitti = true; ntOlay('test-bitirdi'); } }

const TestEngine = {
  state: { current: 0, answers: [], total: 0, totalScore: 0 },
  config: null,

  init(config) {
    this.config = config;
    this.state = { current: 0, answers: [], total: config.questions.length, totalScore: 0 };
    this.tur = {};
    this.render();
  },

  render() {
    const { current, total } = this.state;
    const container = document.getElementById(this.config.containerId);

    if (current >= total) {
      this.showResult(container);
      return;
    }

    const q = this.config.questions[current];
    const pct = (current / total) * 100;

    container.innerHTML = `
      <div class="nt-quiz-progress">
        <div class="nt-quiz-progress-bar" style="width:${pct}%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:20px">
        <span class="nt-label">Soru ${current + 1} / ${total}</span>
        ${current > 0 ? '<button class="nt-btn nt-btn-ghost nt-btn-sm" onclick="TestEngine.prev()">← Geri</button>' : ''}
      </div>
      <div class="nt-quiz-question">${q.soru}</div>
      <div id="options">
        ${q.secenekler.map((s, i) => `
          <button class="nt-quiz-option" onclick="TestEngine.answer(${i})">
            ${s.text}
          </button>
        `).join('')}
      </div>
    `;
  },

  answer(idx) {
    const q = this.config.questions[this.state.current];
    const secenek = q.secenekler[idx];
    this.state.answers[this.state.current] = { idx, puan: secenek.puan || 0 };
    ntIlerleme(this.tur || (this.tur = {}), this.state.answers.filter(Boolean).length, this.state.total);
    this.state.totalScore = this.state.answers.reduce((sum, a) => sum + (a ? a.puan : 0), 0);

    // Kısa geri bildirim
    const options = document.querySelectorAll('.nt-quiz-option');
    options[idx].classList.add('selected');
    options.forEach(o => o.style.pointerEvents = 'none');

    if (q.aciklama) {
      const exp = document.createElement('div');
      exp.className = 'nt-quiz-explanation';
      exp.textContent = q.aciklama;
      document.getElementById('options').appendChild(exp);
    }

    setTimeout(() => {
      this.state.current++;
      this.render();
    }, q.aciklama ? 1500 : 600);
  },

  prev() {
    if (this.state.current > 0) {
      this.state.current--;
      this.render();
    }
  },

  // Cevapları alanlara böler, en çok zorlanılandan başlayarak sıralar (yük: 0-100)
  alanSonuclari() {
    const tanim = this.config.alanlar;
    if (!tanim) return [];
    const topla = {};
    this.config.questions.forEach((q, i) => {
      const cevap = this.state.answers[i];
      if (!cevap) return;
      const id = q.secenekler[cevap.idx].alan || q.alan;
      if (!tanim[id]) return;
      const a = topla[id] || (topla[id] = { id, puan: 0, enCok: 0, soru: 0 });
      a.puan += cevap.puan;
      a.enCok += Math.max(...q.secenekler.map(s => s.puan || 0));
      a.soru++;
    });
    return Object.values(topla)
      .map(a => ({ ...a, ...tanim[a.id], yuk: Math.round((a.puan / a.enCok) * 100) }))
      .sort((a, b) => b.yuk - a.yuk || b.soru - a.soru);
  },

  alanSonucuHtml(alanlar) {
    const ilk = alanlar[0];
    const satirlar = alanlar.map(a => `
      <li class="nt-alan-satir${a === ilk ? ' ilk' : ''}">
        <span>${a.ad}</span>
        <span class="nt-alan-cubuk" aria-hidden="true"><i style="width:${Math.max(a.yuk, 3)}%"></i></span>
        <span class="nt-alan-soz">${a.yuk >= 70 ? 'zorluyor' : a.yuk >= 35 ? 'yokluyor' : 'rahat'}</span>
      </li>`).join('');
    return `
      <div class="nt-alan">
        <p class="nt-label">En çok zorlandığın yer</p>
        <h2 class="nt-alan-ad">${ilk.ad}</h2>
        <div class="nt-alan-adim"><strong>Bugünün adımı</strong><p>${ilk.adim}</p></div>
        <ul class="nt-alan-liste">${satirlar}</ul>
        <a class="nt-alan-kitap" href="/noroterbiye/satin-al/">Kitapta: ${ilk.bolum}, s. ${ilk.sayfa} →</a>
      </div>`;
  },

  showResult(container) {
    ntBitti(this.tur || (this.tur = {}));
    const { totalScore, total, answers } = this.state;
    const alanlar = this.alanSonuclari();
    const alanVar = alanlar.length > 0 && alanlar[0].yuk >= 35;
    const maxScore = this.config.questions.reduce((sum, q) =>
      sum + Math.max(...q.secenekler.map(s => s.puan || 0)), 0);
    const rawPct = Math.round((totalScore / maxScore) * 100);
    // Düşük puan = iyi olduğu için yüzdeyi tersle (kullanıcı %100 = en iyi görsün)
    const pct = 100 - rawPct;

    // Sonuç aralığını bul
    let result = this.config.resultRanges[this.config.resultRanges.length - 1];
    for (const r of this.config.resultRanges) {
      if (pct >= r.min && pct <= r.max) { result = r; break; }
    }

    // Sonucu kaydet (son sonuç + geçmiş)
    const key = this.config.slug || 'test';
    const entry = { pct, label: result.label, date: new Date().toISOString() };
    NT.save(`test_${key}`, entry);
    const history = NT.load(`test_${key}_history`, []);
    history.push(entry);
    if (history.length > 20) history.shift();
    NT.save(`test_${key}_history`, history);

    container.innerHTML = `
      <div class="nt-result">
        ${alanVar ? this.alanSonucuHtml(alanlar) : `
        <div style="font-size:3rem;margin-bottom:12px">${result.emoji || '📊'}</div>
        <div class="nt-result-score">${pct}%</div>
        <div class="nt-result-label">${result.label}</div>
        <div class="nt-result-text">${result.text}</div>`}
        <p style="font-size:0.78rem;color:var(--muted);margin-bottom:24px">Bu test teşhis koymaz; farkındalık oluşturur.</p>
        <div class="nt-result-actions">
          <button class="nt-btn nt-btn-primary" onclick="TestEngine.shareResult()">
            Sonucumu Paylaş
          </button>
          <button class="nt-btn nt-btn-secondary" onclick="TestEngine.downloadResultCard()">
            Sonuç Kartı İndir
          </button>
          <button class="nt-btn nt-btn-secondary" onclick="TestEngine.init(TestEngine.config)">
            Tekrar Dene
          </button>
          <a href="/noroterbiye/testler/" class="nt-btn nt-btn-ghost">
            Diğer Testler
          </a>
        </div>
        <div style="margin-top:32px">
          ${alanVar
            ? `<a href="${alanlar[0].arac.url}" class="nt-btn nt-btn-secondary nt-btn-sm">${alanlar[0].arac.ad} →</a>`
            : '<a href="/noroterbiye/araclar/" class="nt-btn nt-btn-secondary nt-btn-sm">Planını Oluştur →</a>'}
        </div>
      </div>
    `;

    if (this.config.onComplete) this.config.onComplete({ pct, label: result.label, answers });
  },

  shareResult() {
    ntOlay('test-paylasti');
    const data = NT.load(`test_${this.config.slug || 'test'}`);
    if (!data) { NT.share(this.config.title, '', window.location.href); return; }
    const title = this.config.title || 'NöroTerbiye Test';
    const text = `🧠 ${title}\n\n📊 Sonuç: %${data.pct} — ${data.label}\n\n`;

    // Önce sonuç kartı PNG'sini oluştur, sonra Web Share API ile paylaş (resim destekliyorsa)
    try {
      this._createResultCanvas().then(canvas => {
        canvas.toBlob(blob => {
          if (navigator.share && navigator.canShare && navigator.canShare({ files: [new File([blob], 'sonuc.png', { type: 'image/png' })] })) {
            navigator.share({
              title: title + ' Sonucum',
              text: text,
              url: window.location.href,
              files: [new File([blob], title + '-Sonuç.png', { type: 'image/png' })]
            }).catch(() => {});
          } else {
            // Fallback: sadece metin paylaş
            NT.share(title + ' Sonucum', text, window.location.href);
          }
        }, 'image/png');
      });
    } catch(e) {
      NT.share(title + ' Sonucum', text, window.location.href);
    }
  },

  _createResultCanvas() {
    return new Promise(resolve => {
      const data = NT.load(`test_${this.config.slug || 'test'}`);
      const title = this.config.title || 'NöroTerbiye Test';
      const canvas = this._drawResultCard(data, title);
      resolve(canvas);
    });
  },

  downloadResultCard() {
    const data = NT.load(`test_${this.config.slug || 'test'}`);
    if (!data) { NT.toast('Sonuç bulunamadı'); return; }
    const title = this.config.title || 'NöroTerbiye Test';
    NT.downloadImage(() => this._drawResultCard(data, title), title + '-Sonuç');
  },

  _drawResultCard(data, title) {
      const W = 800, H = 500;
      const c = document.createElement('canvas');
      c.width = W; c.height = H;
      const ctx = c.getContext('2d');
      const pct = data.pct || 0;
      const color = pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444';
      const colorSoft = pct >= 70 ? 'rgba(16,185,129,0.15)' : pct >= 40 ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)';

      // roundRect polyfill
      function rRect(x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x+r, y); ctx.lineTo(x+w-r, y);
        ctx.quadraticCurveTo(x+w, y, x+w, y+r); ctx.lineTo(x+w, y+h-r);
        ctx.quadraticCurveTo(x+w, y+h, x+w-r, y+h); ctx.lineTo(x+r, y+h);
        ctx.quadraticCurveTo(x, y+h, x, y+h-r); ctx.lineTo(x, y+r);
        ctx.quadraticCurveTo(x, y, x+r, y); ctx.closePath();
      }

      // ── Arka plan ──
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#080818');
      bg.addColorStop(0.5, '#0e0e28');
      bg.addColorStop(1, '#0a0a20');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // ── Ambient glow ──
      const glow = ctx.createRadialGradient(W/2, 200, 0, W/2, 200, 250);
      glow.addColorStop(0, colorSoft);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // ── İndigo ambient ──
      const glow2 = ctx.createRadialGradient(100, 50, 0, 100, 50, 300);
      glow2.addColorStop(0, 'rgba(99,102,241,0.08)');
      glow2.addColorStop(1, 'transparent');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, W, H);

      // ── Üst gradient çizgi ──
      const topLine = ctx.createLinearGradient(0, 0, W, 0);
      topLine.addColorStop(0, '#6366f1');
      topLine.addColorStop(0.5, '#06b6d4');
      topLine.addColorStop(1, '#6366f1');
      ctx.fillStyle = topLine;
      ctx.fillRect(0, 0, W, 3);

      // ── Marka ──
      ctx.fillStyle = '#555580';
      ctx.font = '600 11px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('N \u00d6 R O T E R B \u0130 Y E', W/2, 36);

      // ── Test başlığı ──
      ctx.fillStyle = '#c8c8e0';
      ctx.font = '600 18px system-ui, -apple-system, sans-serif';
      ctx.fillText(title, W/2, 70);

      // ── Ayırıcı çizgi ──
      ctx.strokeStyle = 'rgba(99,102,241,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(W/2 - 120, 85);
      ctx.lineTo(W/2 + 120, 85);
      ctx.stroke();

      // ── Skor halkası (arka) ──
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(W/2, 190, 90, 0, Math.PI * 2);
      ctx.stroke();

      // ── Skor halkası (dolgu) ──
      ctx.strokeStyle = color;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(W/2, 190, 90, -Math.PI/2, -Math.PI/2 + (pct/100) * Math.PI * 2);
      ctx.stroke();

      // ── SKOR (halka içinde) ──
      ctx.font = '800 52px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = color;
      ctx.fillText('%' + pct, W/2, 205);

      // ── Label ──
      ctx.fillStyle = '#e8e8f0';
      ctx.font = '700 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(data.label || '', W/2, 310);

      // ── Tarih ──
      ctx.fillStyle = '#666690';
      ctx.font = '13px system-ui, -apple-system, sans-serif';
      const dateStr = data.date ? new Date(data.date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
      ctx.fillText(dateStr, W/2, 340);

      // ── Progress bar ──
      const barX = 100, barY = 370, barW = W - 200, barH = 10;
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      rRect(barX, barY, barW, barH, 5);
      ctx.fill();
      if (pct > 0) {
        const barGrad = ctx.createLinearGradient(barX, 0, barX + barW * (pct/100), 0);
        barGrad.addColorStop(0, '#6366f1');
        barGrad.addColorStop(1, color);
        ctx.fillStyle = barGrad;
        rRect(barX, barY, Math.max(barW * (pct/100), barH), barH, 5);
        ctx.fill();
      }

      // ── Alt çizgi ──
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(60, 410);
      ctx.lineTo(W - 60, 410);
      ctx.stroke();

      // ── Footer ──
      ctx.fillStyle = '#444468';
      ctx.font = '12px system-ui, -apple-system, sans-serif';
      ctx.fillText('raufenc.com/noroterbiye', W/2, 440);
      ctx.fillStyle = '#333350';
      ctx.font = '10px system-ui, -apple-system, sans-serif';
      ctx.fillText('Bu test te\u015fhis koymaz; fark\u0131ndal\u0131k olu\u015fturur.', W/2, 460);

      // ── Sol alt ──
      ctx.textAlign = 'left';
      ctx.fillStyle = '#333350';
      ctx.font = '10px system-ui, -apple-system, sans-serif';
      ctx.fillText('N\u00f6roTerbiye \u2014 \u0130\u00e7indeki D\u00fc\u015fman\u0131 Dosta \u00c7evirmek', 30, H - 15);

      // ── Sağ alt ──
      ctx.textAlign = 'right';
      ctx.fillText('Rauf En\u00e7 \u00b7 KTB Yay\u0131nlar\u0131', W - 30, H - 15);

      return c;
  }
};

/* Kavram Quiz Engine — soru bankasından rastgele quiz */
const KavramQuiz = {
  state: { current: 0, correct: 0, questions: [], total: 0 },

  init(sorular, count = 10) {
    // Rastgele seç
    const shuffled = [...sorular].sort(() => Math.random() - 0.5);
    this.state.questions = shuffled.slice(0, count);
    this.state.total = this.state.questions.length;
    this.state.current = 0;
    this.state.correct = 0;
    this.tur = {};
    this.render();
  },

  render() {
    const { current, total } = this.state;
    const container = document.getElementById('quiz-area');

    if (current >= total) {
      this.showResult(container);
      return;
    }

    const q = this.state.questions[current];
    const pct = (current / total) * 100;
    const secenekler = Object.entries(q.secenekler).filter(([k,v]) => v);

    container.innerHTML = `
      <div class="nt-quiz-progress">
        <div class="nt-quiz-progress-bar" style="width:${pct}%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:16px">
        <span class="nt-label">Soru ${current + 1} / ${total}</span>
        <span class="nt-tag nt-tag-${NT.temaRenk(q.tema)}">${q.tema}</span>
      </div>
      <div class="nt-quiz-question">${q.soru}</div>
      <div id="quiz-options">
        ${secenekler.map(([key, val]) => `
          <button class="nt-quiz-option" data-key="${key}" onclick="KavramQuiz.answer('${key}')">
            <span style="font-weight:600;margin-right:8px;color:var(--muted2)">${key}.</span> ${val}
          </button>
        `).join('')}
      </div>
    `;
  },

  answer(key) {
    const q = this.state.questions[this.state.current];
    const isCorrect = key === q.dogru;
    if (isCorrect) this.state.correct++;
    ntIlerleme(this.tur || (this.tur = {}), this.state.current + 1, this.state.total);

    const options = document.querySelectorAll('.nt-quiz-option');
    options.forEach(o => {
      o.style.pointerEvents = 'none';
      if (o.dataset.key === q.dogru) o.classList.add('correct');
      else if (o.dataset.key === key && !isCorrect) o.classList.add('wrong');
    });

    if (q.aciklama) {
      const exp = document.createElement('div');
      exp.className = 'nt-quiz-explanation';
      exp.textContent = q.aciklama;
      document.getElementById('quiz-options').appendChild(exp);
    }

    setTimeout(() => {
      this.state.current++;
      this.render();
    }, 1800);
  },

  showResult(container) {
    ntBitti(this.tur || (this.tur = {}));
    const { correct, total } = this.state;
    const result = NT.calcScore(correct, total);

    container.innerHTML = `
      <div class="nt-result">
        <div class="nt-result-score">${correct}/${total}</div>
        <div class="nt-result-label">${result.label}</div>
        <div class="nt-result-text">${result.text}</div>
        <div class="nt-meter" style="max-width:300px;margin:0 auto 24px">
          <div class="nt-meter-fill" style="width:${result.pct}%;background:var(--nt-${result.pct >= 60 ? 'green' : result.pct >= 40 ? 'amber' : 'red'})"></div>
        </div>
        <div class="nt-result-actions">
          <button class="nt-btn nt-btn-primary" onclick="ntOlay('test-paylasti');NT.share('Kavram Quizi Sonucum', '🧠 Kavram Quizi\\n📊 Sonuç: ${correct}/${total} — ${result.label}', window.location.href)">Sonucumu Paylaş</button>
          <button class="nt-btn nt-btn-secondary" onclick="KavramQuiz.init(SORU_BANKASI_DATA)">Tekrar Dene</button>
          <a href="/noroterbiye/sozluk/" class="nt-btn nt-btn-secondary">Sözlüğe Git</a>
          <a href="/noroterbiye/testler/" class="nt-btn nt-btn-ghost">Diğer Testler</a>
        </div>
      </div>
    `;
  }
};
