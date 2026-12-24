/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Öğretim görevlisi","Makineye sordu, cevabına inandı."],["Makine","Yazmadığına da “evet” dedi."],["Hile yapanlar","Şüpheyi onlar başlattı."]], suc:["Suçlu öğretim görevlisi.","Suçlu makine.","Suçlu, hile yapanlar."],
onkes:[[[0,"s2",0]],[[0,"s4",0]],[[0,"s3",0]]],
kes:[[0,null,0,"Avustralya"],[1,"s4",0],[3,null,0,"#6000|dosya"],[4,"q1",0],[6,"q1",0],[7,null,0,"Suçlanan yine öğrenciydi."]],
ad:"Bunu sen mi yazdın?", dosya:"bunu-sen-mi-yazdin", foto:["s2","Texas, 2023","Avustralya, 2024"], ucuncu:"Emek veren",
bas:"Ödevden şüphelenen öğretmen,", son:"kimseyi suçlayamaz.",
cip:[["makineye sormadan",["makine: evet","program: evet"]],["program yüksek puan vermeden",["puan yoktu","puan yüksekti"]],["taslağına bakıp onu dinlemeden",["önce suçlandı","önce suçlandı"]]],
kendi:["İkisinde de makineye güvenildi, öğrenci sonra dinlendi. Senin kuralın o e-postayı durdurur muydu?","Durdururdu","Yine suçlanırlardı","Kimse baştan suçlanmadı.","Yine suçlandılar."],
is:{dugme:"Sandalyeye sen otur", f:function(D, el, bitti){
  var S = [["“Yemin ederim ben yazdım.”",0],["Belgenin sürüm geçmişi",1],["Karaladığın müsvedde",1],["“Sorun, anlatayım.”",1],["Başka bir programın puanı",0]], sc = [];
  el.innerHTML = '<p class="msj" aria-live="polite">Şimdi suçlanan sensin. Masaya iki şey koyabilirsin.</p><div class="cipler">'+S.map(function(s, i){ return '<button class="cip" aria-pressed="false" data-s="'+i+'">'+s[0]+'</button>'; }).join("")+'</div>';
  D.$$("[data-s]", el).forEach(function(b){ b.onclick = function(){ var i = +b.dataset.s; if(sc.indexOf(i) > -1) return; sc.push(i); b.setAttribute("aria-pressed", "true"); if(sc.length < 2) return; var p = S[sc[0]][1]+S[sc[1]][1]; D.$(".cipler", el).inert = true; D.bekle(500, function(){ D.$(".msj", el).textContent = p === 2 ? "Öğretmen baktı, dinledi, ikna oldu. İkisi de senden bir iz taşıyor." : p === 1 ? "Biri iz, öbürü değil. Öğretmen biraz daha soru sordu, sonra ikna oldu." : "Öğretmen ikna olmadı. Söz de puan da, nasıl yazdığını göstermiyor."; D.ekle(el, '<button class="d gel">Devam</button>').onclick = bitti; }); }; });
}},
itiraz:[{s:"Kanıt yoksa ceza da yok.", b:"Üç gece uğraşan, haksızlığı sineye çeker.", kim:"anne", yaz:"Kanıt yoksa ceza da yok."},{s:"Şüpheli ödev sınıfta yeniden yazılsın.", b:"Suçsuz olan da iki kez yazar.", kim:"kapi", yaz:"Şüphede yeniden yazılır."},{s:"Herkes ödevini iki dakika anlatsın.", b:"Topluluk önünde dili tutulan zorlanır.", kim:"bos", yaz:"Herkes ödevini anlatır."}],
oder:["Üç gece uğraşan kız","Haksız yere suçlanan biri"],
ogretmen:"Dayandığı ilke: insan denetimi ve adil yargılanma. Öğrenci, daha iyi bir programın aynı soruyu çözmediğini, sıranın (önce dinlemek) önemli olduğunu kendi bulur. Kendi okulunuzun ödev kuralını da konuşturabilirsiniz.",
bilgi:"İkinci olay, Avustralya Katolik Üniversitesi’dir: 2024’te 6.000’e yakın dosya açıldı, haberlere göre yaklaşık yüzde 90’ı yapay zekâyla ilgiliydi. Üniversite aracı Mart 2025’te bıraktı ve tek kanıtı o programın sonucu olan dosyaların düşürüldüğünü açıkladı. Açılan dosyaların kaçında öğrencinin haklı olduğu bilinmiyor.",
kaynak:[["RNZ, ABC","https://www.rnz.co.nz/news/world/575416/university-wrongly-accuses-students-of-using-artificial-intelligence-to-cheat"],["Üniversitenin duyurusu","https://staff.acu.edu.au/our_university/news/2025/march/turnitin-ai-indicator-tool"]]};
