/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Program","“Kadınlar” sözünü görünce puan kırdı."],["Mühendisler","Ona ne öğrettiklerine bakmadılar."],["Eski alışkanlık","On yılın başvurularının çoğu erkektendi."]], suc:["Suçlu program.","Suçlu mühendisler.","Suçlu, eski alışkanlık."],
onkes:[[[0,"s1",0]],[[0,"s2",0]],[[0,"s3",0]]],
kes:[[0,"s1",0],[1,"q1",0],[3,null,0,"Yalnız bir tarih."],[4,"q1",0],[5,"s4",0],[6,"q1",0],[7,null,0,"Eleme aynı kaldı."]],
ad:"Eleyen program", dosya:"eleyen-program", foto:["s3","Amazon, 2014","Başka şirket, 2020"], ucuncu:"Okuyacak olan",
bas:"Program birini elerse,", son:"karar kesinleşmez.",
cip:[["kötü kelimeler silinmeden",["kelime silindi","kelime yoktu"]],["program bir daha çalıştırılmadan",["aynı cevap","aynı cevap"]],["bir insan okuyup sebebini yazmadan",["sebep yazılmadı","sebep yazılmadı"]]],
kendi:["İkisinde de program eledi, kimse sebebini yazmadı. Senin kuralın bu insanları görüşmeye götürür müydü?","Götürürdü","Yine elenirlerdi","İkisi de görüşmeye girdi.","Yine elendiler."],
is:{once:true, f:function(D, el, bitti){
  var ilk = true;
  el.innerHTML = '<p class="msj">Aynı başvuru, aynı kadın. Yalnız doğum yılını oynat.</p><div class="bsv"><p>30 yıl öğretmenlik. İki dil. Tavsiye mektubu var.</p><label>Doğum yılı <b>1962</b><input type="range" min="1950" max="1995" value="1962" aria-label="Doğum yılı"></label><strong class="red" aria-live="polite">Reddedildi</strong></div>';
  var r = D.$("input", el), k = D.$("strong", el); r.oninput = function(){ var v = +r.value, i = v > 1965; D.$("b", el).textContent = v; k.textContent = i ? "Görüşmeye çağrıldı" : "Reddedildi"; k.className = i ? "" : "red"; if(i && ilk){ ilk = false; D.ekle(el, '<p class="msj">Emeği aynı kaldı. Değişen yalnız bir tarih.</p>'); D.ekle(el, '<button class="d gel">Devam</button>').onclick = bitti; } };
}},
itiraz:[{s:"Okusunlar. Gerekirse iş gecikir.", b:"Aylarca kimse işe giremez.", kim:"anne", yaz:"Geç olsa da."},{s:"Yalnız itiraz edene bakılsın.", b:"Neden elendiğini bilmeyen hiç sormaz.", kim:"kapi", yaz:"Yalnız itiraz ederse."},{s:"Elenenlerden rastgele yüzü okunsun.", b:"Yüz birinci kişi haksızlığıyla kalır.", kim:"bos", yaz:"Elenenlerden yüzü okunur."}],
oder:["On bin dosya okuyacak üç kişi","Okunmadan elenen biri"],
ogretmen:"Dayandığı ilke: adalet ve ayrımcılık yapmama. Öğrenci, sorunlu kelimeyi silmenin önyargıyı silmediğini, sebep yazma zorunluluğunun ne işe yaradığını kendi bulur.",
bilgi:"İkinci olay, ABD’nin iş hayatında eşitlik kurumunun (EEOC) iTutorGroup adlı şirkete açtığı davadır: iddiaya göre 55 yaş ve üstü kadınlarla 60 yaş ve üstü erkekler baştan eleniyordu, 200’den çok kişi. Şirket suçlamayı kabul etmedi, 2023’te 365.000 dolarlık uzlaşmaya vardı. Oradaki kural, programın kendi başına öğrendiği bir şey değil, yazılmış bir ayardı. Fotoğraftaki kadın ve başvuru örnektir.",
kaynak:[["EEOC açıklaması","https://www.eeoc.gov/newsroom/itutorgroup-pay-365000-settle-eeoc-discriminatory-hiring-suit"],["Bloomberg Law","https://news.bloomberglaw.com/ip-law/eeoc-settles-first-of-its-kind-ai-bias-lawsuit-for-365-000"]]};
