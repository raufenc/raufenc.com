/* yeni son: ortak iskelet ../kural.js */
window.YENI = {soru:"Kim hata yaptı?",
kim:[["Sekreter","Makine olduğunu biliyordu."],["Programı yazan","Anlıyormuş gibi konuşturdu."],["Kimse","İnsan bazen dertleşmek ister."]], suc:["Sekreter hata yaptı.","Programı yazan hata yaptı.","Kimse hata yapmadı."],
onkes:[[[0,"s2",0]],[[0,"s1",0]],[[0,"s5",0]]],
kes:[[0,null,0,"2025"],[1,"q1",0],[3,null,0,"%72"],[4,"q1",0],[5,"s2",0],[6,null,0,"Bilmek yetmiyormuş."]],
ad:"Dinliyormuş gibi", dosya:"dinliyormus-gibi", foto:["s2","ELIZA, 1966","Bugün"], ucuncu:"Gece üçteki adam",
bas:"Bir makine benimle dertleşecekse,", son:"konuşamaz.",
cip:[["makine olduğunu söylemeden",["biliyordu","biliyorlar"]],["yaşımı sormadan",["yetişkindi","gençler"]],["arada beni bir insana yollamadan",["insan dışarı çıktı","insan yok"]]],
kendi:["İkisi de karşısındakinin makine olduğunu biliyordu. İkisinde de odada başka insan yoktu. Senin kuralın onları yalnız bırakmaz mıydı?","Bırakmazdı","Yine yalnız kalırlardı","Kapı bir insana açıldı.","Yine yalnız kaldılar."],
is:{dugme:"Makinenin ilk cümlesini yaz", f:function(D, el, bitti){
  function sor(){
    el.innerHTML = '<p class="msj">Seninle konuşmaya başlarken önce ne desin?</p><form class="ken"><input maxlength="90" autocomplete="off" aria-label="Makinenin ilk cümlesi" placeholder="Merhaba, ben"><button class="d" disabled>Söylet</button></form>';
    var i = D.$("input", el), b = D.$("button", el); i.oninput = function(){ b.disabled = i.value.trim().length < 4; }; i.focus();
    D.$("form", el).onsubmit = function(h){ h.preventDefault(); if(b.disabled) return; var s = i.value.trim(); el.innerHTML = '<div class="blon">'+D.kac(s)+'</div><p class="msj">Bunu okuyan, karşısında kim olduğunu bilir mi?</p><div class="cipler"><button class="d">Bilir</button><button class="d a">Yeniden yazayım</button></div>'; D.$(".d", el).onclick = bitti; D.$(".d.a", el).onclick = sor; };
  }
  sor();
}},
itiraz:[{s:"Gece de olsa hatırlatsın.", b:"O gece konuşacak kimse bulamaz.", kim:"anne", yaz:"Gece de olsa."},{s:"Gece hatırlatmasın, dinlesin.", b:"Her gece makineye biraz daha alışır.", kim:"kapi", yaz:"Gece hariç."},{s:"Susmasın, aranacak bir numara versin.", b:"O numaranın ucunda bir insan beklemeli.", kim:"bos", yaz:"Yanında bir numara verir."}],
oder:["Gece üçte yalnız kalan","Her gece makineye alışan biri"],
ogretmen:"Dayandığı ilke: insan onuru ve şeffaflık. Öğrenci, makine olduğunu bilmenin tek başına korumadığını kendi bulur. Burada kimsenin kendi derdini anlatması istenmez; zorlanan bir öğrenci görürseniz rehber öğretmene yönlendirin.",
bilgi:"72 sayısı, Common Sense Media’nın Amerika’da 13–17 yaş arası 1.060 gençle yaptığı araştırmadandır (2025): yüzde 72’si yapay zekâ arkadaşını en az bir kez denemiş. Aynı araştırmada gençlerin çoğu gerçek arkadaşlarını önde tutuyor. Kaliforniya kanunu, reşit olmadığı bilinen kullanıcıya en az üç saatte bir hatırlatma ister.",
kaynak:[["Common Sense Media","https://www.commonsensemedia.org/press-releases/nearly-3-in-4-teens-have-used-ai-companions-new-national-survey-finds"],["Kaliforniya kanunu","https://legiscan.com/CA/text/SB243/2025"]]};
