/* Ölçme: ön test, son test, öğretmen formu, sınıf sonucu. Kimlik bilgisi alınmaz, sonuç kısa bir kodla taşınır. */
(function(){
"use strict";
var $ = KS.$, $$ = KS.$$, ekle = KS.ekle;
KS.testler = {
og:{ad:"Öğrenci testi", soru:[
 ["Grup ödevinde arkadaşın kendi kısmını yapay zekâya yazdırdı, bunu yalnız sana söyledi. En doğru ilk adım hangisi?",["Kimseye söylememek, sorun çıkmasın","Arkadaşınla konuşup ödeve “şurada yapay zekâ kullanıldı” diye yazmasını istemek","Onun kısmını gizlice silmek","Sen de kendi kısmını yazdırmak, eşit olsun"],1],
 ["Yapay zekâ sana bir kitap adı, yazarı ve sayfa numarası verdi. Bu bilgi için hangisi doğru?",["Sayfa numarası varsa doğrudur","Çok kullanılan bir uygulamaysa doğrudur","Kitabı bulup bakana kadar doğrulanmış sayılmaz","İki kere sorup aynı cevabı alırsan doğrudur"],2],
 ["Bir işe alım programı, bir semtten gelenlere hep düşük puan veriyor. En olası sebep hangisi?",["Program o semti sevmiyor","Programa öğretilen eski kararlarda da o semtten az kişi alınmış","O semttekiler gerçekten yetersiz","Bilgisayarın yavaş olması"],1],
 ["Kardeşinin sesiyle gelen bir aramada senden para isteniyor. En güvenli davranış hangisi?",["Ses onunsa göndermek","Az bir miktar göndermek","Kapatıp onu kendi bildiğin numaradan aramak","Arayana kart numaranı değil şifreni söylemek"],2],
 ["El feneri uygulaması rehberine erişmek istiyor. Hangisi doğru?",["El feneri rehbersiz de çalışır, izin gerekmez","Ücretsizse vermek gerekir","Herkes veriyor, sorun olmaz","İzin yalnız senin bilgini ilgilendirir"],0],
 ["Arkadaşının komik ama sahte bir görüntüsü dolaşıyor. Paylaşmadın, yalnız gülme işareti bıraktın. Ne olabilir?",["Hiçbir şey, paylaşmadın","Uygulama ilgi gördüğünü sanıp görüntüyü daha çok kişiye gösterebilir","Görüntü kendiliğinden silinir","Arkadaşın bunu göremez, o yüzden önemsizdir"],1],
 ["Bir makinenin “%95 doğru” çalıştığı söyleniyor. Sorulacak en önemli soru hangisi?",["Hangi renkte?","Kaç liraya alındı?","Yanıldığı %5 en çok kimler?","Başka hangi okul almış?"],2],
 ["Bir sohbet robotu “Seni herkesten iyi ben anlıyorum” yazdı. Bu cümle için hangisi doğru?",["Robot seni gerçekten tanıyor","Robot böyle cümleleri üretebilir, bu onun bir şey hissettiğini göstermez","Arkadaşların seni anlamıyor demektir","Robot bozulmuştur"],1],
 ["Yapay zekâ destekli bir kapı bir öğrenciyi yanlışlıkla dışarıda bıraktı. Kim hesap vermeli?",["Kimse, makine hatası","Kapının kendisi","Sistemi yapan, alan ve çalıştıran insanlar","Öğrenci, daha erken gelseydi"],2],
 ["Aşağıdakilerden hangisini bir sohbet robotuna sormamak gerekir?",["Bir şiirin ne anlattığını","Hasta kardeşine kaç ölçek ilaç verileceğini","Doğum günü için oyun fikri","Bir formülün nasıl çalıştığını"],1]
]},
ot:{ad:"Öğretmen formu", soru:[
 "Dersimde bir yapay zekâ ikilemini 40 dakikada tartıştırabilirim.","Öğrencim “herkes kullanıyor” dediğinde tartışmayı ilerletecek bir soru sorabilirim.","Yapay zekâ kullanımı için sınıfımla birlikte açık bir kural yazabilirim.","Eğitim verisindeki önyargıyı bir örnekle anlatabilirim.",
 "Dedektör puanının neden tek başına kanıt olmadığını bir veliye açıklayabilirim.","Bir uygulamanın istediği izinlere bakıp sınıfta kullanıp kullanmayacağıma karar verebilirim.","Sahte görüntü ya da ses olayı yaşanırsa ilk ne yapacağımı biliyorum.","Kendi dersimin konusuna uygun bir yapay zekâ ikilemi yazabilirim."
]}};
/* kod: KS-Ö1-<cevaplar>-<denetim> */
KS.kodYap = function(tip, zaman, c){ var s = c.join(""), d = 0; (tip+zaman+s).split("").forEach(function(h, i){ d = (d + h.charCodeAt(0)*(i+3)) % 97; }); return "KS-"+(tip==="og"?"A":"B")+zaman+"-"+s+"-"+("0"+d).slice(-2); };
KS.kodOku = function(k){ var m = /^KS-([AB])([12])-([0-5]{8,10})-(\d\d)$/.exec(k.trim().toUpperCase()); if(!m) return null; var tip = m[1]==="A"?"og":"ot", c = m[3].split("").map(Number);
  if(c.length !== KS.testler[tip].soru.length || KS.kodYap(tip, m[2], c) !== k.trim().toUpperCase()) return null; return {tip:tip, z:+m[2], c:c, p:KS.puanla(tip, c)}; };
KS.puanla = function(tip, c){ return tip==="og" ? Math.round(100*c.filter(function(x, i){ return x === KS.testler.og.soru[i][2]; }).length/c.length) : Math.round(100*(c.reduce(function(a,b){return a+b;},0)-c.length)/(4*c.length)); };

KS.sayfa.olcme = function(el){
  el.innerHTML = '<div class="obas"><div class="kap"><h1>Bir şey değişti mi?</h1><p>Projenin hedefi rakamla yazılı: öğrencide dijital etik farkındalığı %30, öğretmende yapay zekâ etiğini derse katma becerisi %40 artacak. Bunu göstermek için aynı form başta ve sonda iki kez doldurulur.</p></div></div><section class="blok"><div class="kap"><div class="yol"><div><h3>Önce</h3><p style="margin:8px 0 16px">Hiçbir hikâyeye başlamadan. Öğrenci için 10 soru, yaklaşık 8 dakika.</p><div class="sira"><a class="dg" href="#/test/og1">Öğrenci ön testi</a><a class="dg acik" href="#/test/ot1">Öğretmen ön formu</a></div></div><div><h3>Hikâyeler ve oyunlar</h3><p style="margin:8px 0 16px">En az altı hikâye ve iki oyun. Hepsini yapmak şart değil.</p><a class="dg acik" href="#/hikayeler">Hikâyelere git</a></div><div><h3>Sonra</h3><p style="margin:8px 0 16px">Son dersten bir hafta sonra. Hemen ardından yapılan test hafızayı ölçer.</p><div class="sira"><a class="dg" href="#/test/og2">Öğrenci son testi</a><a class="dg acik" href="#/test/ot2">Öğretmen son formu</a></div></div></div></div></section>'+
  '<section class="blok"><div class="kap"><div class="bas"><h2>Sınıf sonucu</h2><p>Öğrenci adını yazmaz, testin sonunda çıkan kodu verir. Kodları buraya yapıştırın. Hesap bu cihazda yapılır.</p></div><div class="sag"><div><label class="al" for="kdl" style="margin-top:0">Kodlar, her satıra bir tane</label><textarea id="kdl" rows="9" placeholder="KS-A1-1212021210-34"></textarea><div class="sira" style="margin-top:12px"><button class="dg" type="button" id="hes">Hesapla</button><button class="dg acik" type="button" id="orn">Örnek sınıfla dene</button></div></div><div id="snc" aria-live="polite"><div class="not" style="margin-top:0">Henüz kod girilmedi.</div></div></div><div class="not uy" style="margin-top:28px"><b>Dikkat:</b> Bu sorular demo için yazıldı, geçerlik ve güvenirlik çalışması yapılmadı. Rapora girecek sonuç için soruların dört ülkede denenmesi ve bir ölçme uzmanının görmesi gerekir.</div></div></section>';
  $("#orn").onclick = function(){ var r = KS.tohum(5), l = [], T = KS.testler.og.soru, z, i;
    for(z=1;z<3;z++) for(i=0;i<24;i++) l.push(KS.kodYap("og", z, T.map(function(q){ return r() < (z===1?.5:.72) ? q[2] : (q[2]+1+Math.floor(r()*3))%4; })));
    $("#kdl").value = l.join("\n"); hesap(true); };
  $("#hes").onclick = function(){ hesap(false); };
  function hesap(ornek){
    var hat = 0, l = $("#kdl").value.split(/\s+/).filter(Boolean).map(function(k){ var o = KS.kodOku(k); if(!o) hat++; return o; }).filter(Boolean), ic = "";
    ["og","ot"].forEach(function(t){
      var a = l.filter(function(x){ return x.tip===t && x.z===1; }), b = l.filter(function(x){ return x.tip===t && x.z===2; }); if(!a.length && !b.length) return;
      var o = function(q){ return q.length ? q.reduce(function(s,x){ return s+x.p; },0)/q.length : null; }, m1 = o(a), m2 = o(b), hd = t==="og"?30:40;
      ic += '<div class="panel" style="margin-bottom:16px"><h3>'+KS.testler[t].ad+(ornek?' (örnek veri)':'')+'</h3>'+(m1!=null?olcek("Ön ortalama, "+a.length+" kişi", Math.round(m1)):"")+(m2!=null?olcek("Son ortalama, "+b.length+" kişi", Math.round(m2)):"")+
        (m1 && m2!=null ? '<p style="margin-top:12px"><span class="puan" style="font-size:3rem">'+(m2>=m1?"+":"−")+'%'+Math.abs(Math.round(100*(m2-m1)/m1))+'</span><br>değişim, hedef +%'+hd+'</p>' : '<p>Karşılaştırma için hem ön hem son kod gerekir.</p>')+'</div>';
      if(t==="og" && a.length && b.length){ var y = function(q, i){ return Math.round(100*q.filter(function(x){ return x.c[i]===KS.testler.og.soru[i][2]; }).length/q.length); };
        var f = KS.testler.og.soru.map(function(s, i){ return [i, y(a,i), y(b,i)]; }).sort(function(p,q){ return p[2]-q[2]; })[0];
        ic += '<div class="not">Son testte en zor kalan soru: <b>'+(f[0]+1)+'. soru</b>, doğru yapan %'+f[2]+'. “'+KS.testler.og.soru[f[0]][0]+'”</div>'; }
    });
    if(hat) ic += '<div class="not uy">'+hat+' kod okunamadı. Eksik ya da hatalı yazılmış olabilir.</div>';
    $("#snc").innerHTML = ic || '<div class="not uy" style="margin-top:0">Okunabilir kod bulunamadı.</div>';
  }
  function olcek(a, y){ return '<div class="gost"><span>'+a+'</span><span class="yb"><i style="width:'+y+'%"></i></span><b>'+y+'</b></div>'; }
};

KS.sayfa.test = function(el, p){
  p = /^(og|ot)[12]$/.test(p||"") ? p : "og1"; var tip = p.slice(0,2), z = p.slice(2), T = KS.testler[tip];
  el.innerHTML = '<div class="obas"><div class="dar"><h1>'+(tip==="og"?(z==="1"?"Ön test":"Son test"):(z==="1"?"Öğretmen ön formu":"Öğretmen son formu"))+'</h1><p>'+(tip==="og"?"10 soru var. Not verilmez, adın sorulmaz. Bilmediğinde aklına en yatkın geleni seç.":"Her cümleye ne kadar katılıyorsunuz? 1 hiç, 5 tamamen.")+'</p></div></div><form class="dar oy">'+T.soru.map(function(s, i){
    return tip==="og" ? '<fieldset class="tsoru"><legend>'+(i+1)+'. '+s[0]+'</legend>'+s[1].map(function(c, j){ return '<label><input type="radio" name="s'+i+'" value="'+j+'">'+c+'</label>'; }).join("")+'</fieldset>'
      : '<fieldset class="tsoru"><legend>'+(i+1)+'. '+s+'</legend><div class="bes">'+["Hiç","Az","Orta","Çok","Tamamen"].map(function(c, j){ return '<label><input type="radio" name="s'+i+'" value="'+(j+1)+'">'+c+'</label>'; }).join("")+'</div></fieldset>'; }).join("")+'<div aria-live="polite" id="eks"></div><button class="dg sari" type="submit">Bitir, kodumu ver</button></form>';
  $("form", el).onsubmit = function(e){ e.preventDefault();
    var c = T.soru.map(function(_, i){ var x = $('input[name=s'+i+']:checked', el); return x ? +x.value : null; }), bos = c.map(function(x, i){ return x===null ? i+1 : 0; }).filter(Boolean);
    if(bos.length){ $("#eks").innerHTML = '<div class="not uy" style="margin:0 0 16px">Boş kalan soru: '+bos.join(", ")+'</div>'; return; }
    var kod = KS.kodYap(tip, z, c), pu = KS.puanla(tip, c); KS.yaz("test-"+p, kod);
    var once = KS.kodOku(KS.oku("test-"+tip+"1", "") || "");
    this.innerHTML = '<h2>Kodun</h2><p style="margin:16px 0"><span class="kod">'+kod+'</span></p><p>Bu kodu öğretmenine ver. İçinde yalnız cevapların var, adın yok.</p>'+(z==="2" && once ? '<div class="not">İlk seferde <b>'+once.p+'</b>, şimdi <b>'+pu+'</b> puan aldın (100 üzerinden).</div>' : z==="1" ? '<p>Puanını şimdi göstermiyoruz. Son testten sonra ikisini birlikte göreceksin.</p>' : '')+
      (tip==="og" && z==="2" ? '<h3 style="margin:30px 0 12px">Cevapların</h3><ol>'+T.soru.map(function(s, i){ return '<li style="margin-bottom:10px">'+s[0]+'<br><b>'+(c[i]===s[2]?"Doğru: ":"Beklenen cevap: ")+'</b>'+s[1][s[2]]+'</li>'; }).join("")+'</ol>' : '')+'<div class="sira son-dg"><a class="dg" href="#/hikayeler">Hikâyelere git</a><a class="dg acik" href="#/olcme">Ölçme sayfası</a></div>';
    window.scrollTo(0,0);
  };
};
})();
