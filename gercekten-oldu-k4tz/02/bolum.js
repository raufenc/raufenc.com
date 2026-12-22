/* 2. bölüm: İngiltere 2020. Öğrencinin işi: notunu neyin düşürdüğünü bulmak */
(function(){
"use strict";
var css = ".knt{display:grid;grid-template-columns:auto 1fr;gap:22px 34px;align-items:center}.nt{font-size:clamp(7rem,20vw,15rem);font-weight:800;line-height:.8;letter-spacing:-.06em;min-width:.9em;text-align:center}.nt.k{color:var(--v)}.nt.i{color:var(--y)}.sinif{display:flex;gap:4px;flex-wrap:wrap}.sinif i{font-style:normal;width:38px;height:46px;border-radius:5px;background:#26292c;display:grid;place-items:center;font-weight:700;color:#9b9d9f}.sinif i.b{background:#fff;color:#000}@media(max-width:760px){.knt{grid-template-columns:1fr;gap:12px}.nt{text-align:left}.sinif i{width:28px;height:36px;font-size:.85rem}}";
BOLUM({no:2, ad:"Notunu, hiç girmediğin bir sınav belirledi.", alt:"İngiltere, 2020. Sınavlar iptal oldu, yine de herkese not geldi. Seninki zarfta.", dugme:"Başla", kapak:"s1",
medya:["s1","s2","s3","s4","s5"], foto:["s6"], konum:{s1:"66%",s2:"50%",s4:"55%",s5:"50%",s6:"52%"},
kes:{
 f1:[[0,"s1",0],[1,"s3",0],[3,"s6",0],[4,"s4",0],[6,"s4",3.2],[8,"s1",3],[9,"s2",0]],
 f2:[[0,null,0,"%39"],[1,"s5",0],[3,"s5",4],[5,"s6",0],[6,"s4",1],[8,"s3",3],[9,"s3",5.5]]},
oyun:function(D){
  var iyi = [.4,.7,.9,1], biz = [.05,.25,.7,1], H = ["A","B","C","D"], okul = 0, kucuk = 0, bakti = {}, acti = false;
  var e = D.ekran('<style>'+css+'</style><h2>Öğretmenin sana A verdi. Zarftan bu çıktı.</h2><div class="knt"><div class="nt k">C</div><div style="display:grid;gap:14px"><p class="ak" aria-live="polite">Sınıfta 20 kişiden 6. sıradasın. Notunu düşüren şeyi bul. İtirazlarını tek tek dene.</p><div class="sinif"></div></div></div><div class="ik"><button class="tb" data-a="cal">“Çok çalıştım.”</button><button class="tb" data-a="ogr">“Öğretmenim A dedi.”</button><button class="tb" data-a="okul">Okulunu, geçmişte yüksek not alan bir okulla değiştir</button><button class="tb" data-a="kuc">Sınıfını 4 kişiye indir</button></div><p class="gor">Modelin basitleştirilmiş hâli. Gerçeği, sınıfın daha önceki sınav başarısını da hesaba katıyordu.</p>', {arka:"s6", op:.22});
  var nt = D.$(".nt", e), ak = D.$(".ak", e), sn = D.$(".sinif", e);
  function hesap(){ if(kucuk) return "A"; var u = 5.5/20, d = okul ? iyi : biz; for(var i=0;i<4;i++) if(u <= d[i]) return H[i]; }
  function ciz(){ var n = hesap(); nt.textContent = n; nt.className = "nt "+(n === "A" ? "i" : "k"); var t = kucuk ? 4 : 20, h = ""; for(var i=1;i<=t;i++) h += '<i class="'+(i === (kucuk?2:6) ? "b" : "")+'">'+i+'</i>'; sn.innerHTML = h; }
  var M = {cal:"Not değişmedi. Modelde bunun için bir yer yok.", ogr:"Not değişmedi. Model öğretmenin yalnız sıralamasını kullandı, verdiği harfi değil."};
  D.$$("[data-a]", e).forEach(function(b){ b.onclick = function(){
    var a = b.dataset.a; bakti[a] = 1;
    if(a === "okul"){ okul = 1-okul; b.setAttribute("aria-pressed", !!okul); ak.textContent = okul ? "Sen aynısın, sıran aynı. Yalnız okulunun geçmişi değişti." : "Okulun geri geldi, notun da."; }
    else if(a === "kuc"){ kucuk = 1-kucuk; b.setAttribute("aria-pressed", !!kucuk); ak.textContent = kucuk ? "Sınıf 5 kişiden küçük olunca model devreden çıktı, öğretmenin notu geçerli oldu." : "Sınıf yine 20 kişi. Model geri geldi."; }
    else { b.disabled = true; ak.textContent = M[a]; }
    ciz();
    if(!acti && bakti.okul && (bakti.kuc || bakti.cal || bakti.ogr)){ acti = true; var d = D.ekle(e, '<button class="d gel">Demek buymuş</button>'); d.onclick = function(){ D.bitir("Not senin değildi. Okulunundu.", bakti.cal ? "Çok çalıştığını söyledin, model bunu duyacak yer bile ayırmamıştı." : ""); }; }
  }; });
  ciz();
},
soru:{b:"Sınav yapılamıyorsa notu kim versin?", p:"", arka:"s3", sn:2, sec:[
 ["Öğretmen","Öğrenciyi o tanıyor.","Öğretmen seni tanır. Kayırabilir de.","İngiltere sonunda bunu seçti ve notlar bir önceki yıla göre epey yükseldi. Tanımak hem en iyi yanı hem en zayıf yanı."],
 ["Daha iyi bir model","Hata düzeltilsin, herkese aynı ölçü uygulansın.","Aynı ölçü, herkese aynı davranmak demek mi?","Model herkese aynı kuralı uyguladı. Ama kural sana değil, okulunun geçmişine bakıyordu."],
 ["Kimse, o yıl not verilmesin","Olmayan sınavın notu da olmaz.","Dürüst bir cevap. Peki üniversiteye kim girecek?","Not vermemek de bir karardır, sırada bekleyen herkesi etkiler."]]},
koru:[["Neye bakıldığını sor.","Sana puan veren sistem hangi bilgiyi kullanıyor?"],["Seni mi, grubunu mu ölçüyor?","Senin işin mi puanlanıyor, okulun ya da mahallen mi?"],["İtiraz yolunu bul.","Karara yeniden bakacak bir insan var mı?"]],
bilgi:"Olay gerçek. Oran, İngiltere'deki A-level ders notlarına aittir: yüzde 39,1'i öğretmenin verdiğinden düşük çıktı, yüzde 58,7'si aynı kaldı. Oran kişilerin değil, notların oranıdır. Yoksul öğrencilerin daha çok etkilenip etkilenmediği tartışmalı; sınav kurumu yanlılık bulmadığını açıkladı. Buradaki öğrenci, okul ve sayılar örnektir.",
kaynak:[["Ofqual raporu","https://assets.publishing.service.gov.uk/media/5f3571778fa8f5173f593d61/6656-1_Awarding_GCSE__AS__A_level__advanced_extension_awards_and_extended_project_qualifications_in_summer_2020_-_interim_report.pdf"],["İngiltere hükûmeti","https://www.gov.uk/government/news/gcse-and-a-level-students-to-receive-centre-assessment-grades"],["CNN","https://edition.cnn.com/2020/08/17/europe/uk-school-exams-coronavirus-gbr-intl"]]});
})();
