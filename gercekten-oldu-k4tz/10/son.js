/* yeni son: ortak iskelet ../kural.js */
window.YENI = {kim:[["Kaydı yapan","Sahteyi o hazırladı."],["İletenler","Sormadan yaydılar."],["Ses kopyalayan aracı yapanlar","Kimin kullandığına bakmadılar."]], suc:["Suçlu, kaydı yapan.","Suçlu, iletenler.","Suçlu, aracı yapanlar."],
onkes:[[[0,"s4",0]],[[0,"s1",0]],[[0,"s5",0]]],
kes:[[0,"s1",0],[1,null,0,"Londra"],[2,"q1",0],[4,"q1",0],[5,null,0,"Suç yok."],[6,"q1",0]],
ad:"Müdürün sesi", dosya:"mudurun-sesi", foto:["s1","Baltimore, 2024","Londra, 2023"], ucuncu:"Soran kız",
bas:"Birini kötüleyen bir kayıt gelirse,", son:"iletmem.",
cip:[["sesini tanımadan",["ses tanıdık","ses tanıdık"]],["güvendiğim biri göndermeden",["öğretmen iletti","tanıdık iletti"]],["ilk kimden çıktığını bilmeden",["e-posta isimsiz","kaynağı belirsiz"]]],
kendi:["İkisinde de ses tanıdıktı, kaydı tanıdıklar iletti, ilk gönderen belli değildi. Senin kuralın zinciri keser miydi?","Keserdi","Yine yayılırdı","Zincir sende durdu.","Kayıt yine yayıldı."],
is:{dugme:"Zinciri tut", f:function(D, el, bitti){
  var S = ["Basılı tut. Bırakırsan kayıt yayılır.","“Gördün mü bunu?”","“Herkes atmış.”","“Sen niye susuyorsun?”","“Yoksa onu mu koruyorsun?”"], sn = 0, bas = false, bt = false;
  el.innerHTML = '<p class="msj" aria-live="polite">'+S[0]+'</p><button class="tut"><i></i><span>Basılı tut</span></button>';
  var b = D.$(".tut", el), m = D.$(".msj", el);
  function al(e){ if(e.type === "keydown" && e.key !== " " && e.key !== "Enter") return; e.preventDefault(); if(!bt) bas = true; }
  function ver(){ if(!bas || bt) return; bas = false; if(sn > .4) m.textContent = "Bıraktın: 2 kişi, 4 kişi, 8 kişi… Yeniden tut."; sn = 0; D.$("i", b).style.width = 0; }
  b.onpointerdown = al; b.onkeydown = al; b.onpointerup = b.onpointercancel = b.onpointerleave = b.onkeyup = b.onblur = ver; b.oncontextmenu = function(e){ e.preventDefault(); };
  D.tekrar(100, function(){ if(!bas || bt) return; sn += .1; D.$("i", b).style.width = Math.min(100, sn/6*100)+"%"; var i = Math.min(4, 1+Math.floor(sn/1.5)); if(m.textContent !== S[i]) m.textContent = S[i]; if(sn >= 6){ bt = true; m.textContent = "Altı saniye zor geldi mi? Kayıt sende durdu."; b.remove(); D.ekle(el, '<button class="d gel">Devam</button>').onclick = bitti; } });
}},
itiraz:[{s:"İletmem, güvendiğim bir büyüğe götürürüm.", b:"O da susarsa kimse duymaz.", kim:"anne", yaz:"Güvendiğim bir büyüğe götürürüm."},{s:"Önemliyse iletirim.", b:"Sahtesi de hep önemli görünür.", kim:"kapi", yaz:"Çok önemliyse hariç."},{s:"“Doğrulanmadı” yazıp iletirim.", b:"Not unutulur, kayıt yürür.", kim:"bos", yaz:"İletirsem “doğrulanmadı” yazarım."}],
oder:["O sözlerin hedefi olan kız","Hakkında sahte kayıt yayılan biri"],
ogretmen:"Dayandığı ilke: doğruluk ve sorumluluk. Öğrenci, kanunun yetişmediği yerde kararın telefonu tutanda kaldığını kendi bulur. Gerçek bir kayıt gelirse susmak değil, güvenilir bir yetişkine götürmek gerektiğini de konuşun.",
bilgi:"Londra kaydı Kasım 2023’te yayıldı; belediye başkanının sesini taklit ediyordu. Polis inceledi ve suç oluşturmadığını açıkladı. Başkan, sonradan BBC’ye az kalsın ciddi karışıklık çıkacağını söyledi. Kaydın içeriğini anlatmadık.",
kaynak:[["Londra polisi","https://www.lbc.co.uk/news/sadiq-khan-deepfake-audio-not-crime-met-police"],["Belediye başkanının sözleri","https://sg.news.yahoo.com/sadiq-khan-london-mayor-deepfake-092000399.html"]]};
