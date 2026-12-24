/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Model","Öğrenciye değil, okuluna baktı."],["Modeli isteyenler","Tablo geçen yıla benzesin dediler."],["Öğretmenler","Tahminleri yüksek yazdılar."]], suc:["Suçlu model.","Suçlu, modeli isteyenler.","Suçlu öğretmenler."],
onkes:[[[0,"s4",0]],[[0,"s5",0]],[[0,"s3",0]]],
kes:[[0,null,0,"2021"],[1,"s3",0],[2,"q1",0],[4,"s4",0],[5,"q1",0],[7,null,0,"Haksızlık yer değiştirdi."]],
ad:"Girilmeyen sınav", dosya:"girilmeyen-sinav", foto:["s6","İngiltere, 2020","İngiltere, 2021"], ucuncu:"Hakkıyla alan",
bas:"Notu kim verirse versin, öğrencinin", son:"hakkı vardır.",
cip:[["herkesle aynı ölçüyle ölçülme",["ölçü aynıydı","ölçü değişti"]],["notunu öğretmeninden alma",["notu model verdi","notu öğretmen verdi"]],["emeğini gösterip itiraz etme",["emeğine bakılmadı","defteri masada"]]],
kendi:["Bir yıl modele, bir yıl öğretmene güvenildi. İkisinde de emeğinin karşılığını alamayan vardı. Senin kuralın onlara yarar mıydı?","Yarardı","Yine ezilirlerdi","İkisinin de sesi duyuldu.","Yine ses çıkaramadılar."],
is:{once:true, f:function(D, el, bitti){
  var u = 0, a = 0;
  el.innerHTML = '<p class="msj">Kolu çek. Notu kim versin?</p><div class="kol"><span>Model</span><input type="range" min="0" max="100" value="50" aria-label="Notu veren: solda model, sağda öğretmen"><span>Öğretmen</span></div><ul class="uclu3"><li>Zayıf okulun çalışkanı<b></b></li><li>Eli bol öğretmenin öğrencisi<b></b></li><li>Eli sıkı öğretmenin öğrencisi<b></b></li></ul><p class="msj kp" aria-live="polite"></p>';
  var r = D.$("input", el), B = D.$$("b", el);
  function y(i, v){ B[i].textContent = v < -.3 ? "notu düştü" : v > .3 ? "notu şişti" : "hakkını aldı"; B[i].className = v < -.3 ? "az" : v > .3 ? "cok" : ""; }
  function f(){ var x = r.value/100; y(0, x-1+.15); y(1, x*1.0-.15); y(2, .15-x); if(x < .15) a = 1; if(x > .85) u = 1; if(a && u && !D.$(".d", el)){ D.$(".kp", el).innerHTML = "Kol nerede dursa birinin notu kayıyor."; D.ekle(el, '<button class="d gel">Devam</button>').onclick = bitti; } }
  r.oninput = f; f();
}},
itiraz:[{s:"İtiraz herkesin hakkı.", b:"Hakkıyla alanın notu gölgede kalır.", kim:"anne", yaz:"Herkes için."},{s:"İtiraz eden, notunun düşmesini göze alsın.", b:"Haklı ama çekingen olan susar.", kim:"kapi", yaz:"Ama not düşebilir de."},{s:"Yalnız büyük farklara bakılsın.", b:"Az farkla kaybeden derdini anlatamaz.", kim:"bos", yaz:"Yalnız fark büyükse."}],
oder:["Notunu hakkıyla alan","Susup kabullenen biri"],
ogretmen:"Dayandığı ilke: adalet ve itiraz hakkı. Öğrenci, karar vereni değiştirmenin haksızlığı bitirmediğini, itiraz yolunun neden gerektiğini kendi bulur.",
bilgi:"2021’de İngiltere’de A-level notlarının yüzde 44,8’i en yüksek iki basamaktaydı; özel okullarla devlet okulları arasındaki fark açıldı. O yıl GCSE, AS ve A-level’da yaklaşık 17.500 nota itiraz edildi, yaklaşık 6.000’i değişti. Koldaki üç öğrenci örnektir.",
kaynak:[["2021 itirazları, İngiltere hükûmeti","https://www.gov.uk/government/statistics/appeals-for-gcse-as-and-a-level-summer-2021"],["2021 notları, Ofqual","https://www.gov.uk/government/publications/gcse-as-and-a-level-summer-report-2021/gcse-as-and-a-level-summer-report-2021"]]};
