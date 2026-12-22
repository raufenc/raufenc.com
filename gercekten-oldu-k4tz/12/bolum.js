/* 12. bölüm: ELIZA, 1966. Öğrencinin işi: gerçekten çalışan küçük bir ELIZA ile yazışmak, sonra kuralını görmek */
(function(){
"use strict";
/* [aranan parçalar, cevaplar, kuralın adı]. Sıra önemlidir: ilk tutan kazanır. {x} yakalanan kelime */
var K = [
 [/(bilgisayar|makine|robot|yapay zek)/, ["Makineler seni kaygılandırıyor mu?","Neden makinelerden söz ettin?"], "“makine” kelimesini aradı"],
 [/(annem|babam|ablam|abim|ağabeyim|kardeşim|ailem|dedem|ninem|anneannem|babaannem)/, ["Bana ailenden biraz daha söz et.","Ailende başka kim var?"], "aileyle ilgili bir kelime aradı", "aile"],
 [/(rüya)/, ["Bu rüya sana ne düşündürüyor?","Sık rüya görür müsün?"], "“rüya” kelimesini aradı"],
 [/(üzgün|mutsuz|yalnız|yorgun|kötü|kaygılı|kızgın)/, ["Ne zamandır {x} hissediyorsun?","Böyle olduğunu duyduğuma üzüldüm."], "bir duygu kelimesi buldu, sana geri çevirdi"],
 [/(sıkıl|bunal|kork|ağla)/, ["Bu his sana ne zaman geliyor?","Bunu biraz daha anlatır mısın?"], "bir duygu fiili aradı"],
 [/(mutlu|sevin|iyiyim|harika)/, ["Seni sevindiren ne oldu?","Bunu konuşmak sana iyi geliyor mu?"], "sevinçle ilgili bir kelime aradı"],
 [/(\S+) istiyorum/, ["{X} sana ne kazandırırdı?","Diyelim ki oldu. Sonra ne olacak?"], "“istiyorum” kelimesinin önündekini alıp soruya çevirdi"],
 [/(amıyorum|emiyorum)/, ["Yapamadığını nereden biliyorsun?","Denedin mi?"], "“-amıyorum” ekini aradı"],
 [/(herkes|hiç kimse|kimse)/, ["Aklına özellikle biri geliyor mu?","Örneğin kim?"], "“herkes” ya da “kimse” kelimesini aradı"],
 [/(her zaman|hep )/, ["Bir örnek verebilir misin?","Hangi zaman mesela?"], "“hep” kelimesini aradı"],
 [/(çünkü)/, ["Gerçek sebep bu mu?","Başka bir sebep olabilir mi?"], "“çünkü” kelimesini aradı"],
 [/(arkadaş)/, ["Arkadaşların sana nasıl davranıyor?","Neden arkadaşlarından söz ettin?"], "“arkadaş” kelimesini aradı"],
 [/(okul|sınav|ders|ödev)/, ["Bunun seni bu kadar meşgul etmesi ilginç. Neden?","Okul deyince aklına ilk ne geliyor?"], "okulla ilgili bir kelime aradı"],
 [/(özür|pardon|kusura)/, ["Özür dilemene gerek yok."], "“özür” kelimesini aradı"],
 [/(^|\s)(sen|seni|sana|senin|sensin)(\s|$)/, ["Benden değil, senden konuşalım.","Neden beni merak ediyorsun?"], "“sen” kelimesini gördü, konuyu sana çevirdi"],
 [/^(evet|aynen|tabii)/, ["Çok emin görünüyorsun.","Anlıyorum. Devam et."], "“evet” kelimesini aradı"],
 [/^(hayır|yok)/, ["Neden hayır?","Biraz karamsar değil misin?"], "“hayır” kelimesini aradı"],
 [/(belki|galiba)/, ["Pek emin değilsin galiba."], "“belki” kelimesini aradı"],
 [/(neden|niye|nasıl|kim|ne zaman|\?)/, ["Bunu neden soruyorsun?","Sence cevabı ne?"], "soru kelimesi aradı"]
];
var BOS = ["Anlıyorum. Devam et.","Bunu biraz açar mısın?","Bu sana ne hissettiriyor?","Lütfen devam et."], css = ".dk{flex:1;background:#efe6cf;color:#2a2418;border-radius:4px;padding:26px clamp(18px,4vw,44px);font-family:'Courier New',Courier,monospace;font-size:1.08rem;line-height:1.5;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;min-height:300px;overflow:hidden}.dk p{color:inherit;font-size:inherit;max-width:none}.dk .sn{font-weight:700}.dk .kr{font-family:var(--t);font-size:.92rem;background:#d8451f;color:#fff;border-radius:4px;padding:3px 10px;justify-self:start;align-self:flex-start}.dk:not(.ac) .kr{display:none}.kn{display:flex;gap:10px}.kn input{flex:1;min-width:0;border:0;border-radius:8px;background:#f4f4f2;color:#000;padding:0 18px;font:inherit;min-height:54px}";
BOLUM({no:12, ad:"Sekreteri, odadan çıkmasını istedi.", alt:"1966. Dünyanın ilk sohbet programlarından biri yazıldı. Hiçbir şey anlamıyordu. İnsanlar ona içini döktü.", dugme:"Makinenin başına otur", kapak:"s2",
medya:["s1","s2","s4","s5"], foto:["s3","s6"], konum:{s1:"52%",s2:"45%",s4:"70%",s5:"54%"},
kes:{
 f1:[[0,"s1",0],[2,"s1",4],[3,"s6",0],[5,"s2",0],[7,"s3",0],[8,"s4",0],[9,"s6",0]],
 f2:[[0,"s6",0],[1,"s3",0],[3,"s2",2],[5,"s1",1],[6,"s4",2],[7,"s1",5],[8,"s5",0],[9,"s6",0],[10,"s5",4]]},
oyun:function(D){
  var say = 0, sayac = {}, bos = 0, aile = false, gosterdi = false;
  var e = D.ekran('<style>'+css+'</style><div class="dk" aria-live="polite"><p>MERHABA. ADIM ELIZA. SENİ BUGÜN BURAYA NE GETİRDİ?</p></div><form class="kn"><input type="text" maxlength="120" placeholder="Bir cümle yaz" aria-label="ELIZA’ya yaz" autocomplete="off"><button class="tb" type="submit">Gönder</button></form><div class="sr al"></div><p class="gor">Bu, 1966 programının Türkçeye uyarlanmış küçük bir hâlidir. Yazdıkların hiçbir yere gitmez.</p>', {});
  var dk = D.$(".dk", e), inp = D.$("input", e), al = D.$(".al", e);
  function cevap(t){
    var s = t.toLocaleLowerCase("tr"), i, m;
    for(i=0;i<K.length;i++){ m = s.match(K[i][0]); if(m){ var c = K[i][1], n = sayac[i] = (sayac[i]||0)+1, x = m[1].trim(); if(K[i][3]) aile = true; return [c[(n-1)%c.length].replace("{x}", x).replace("{X}", x.charAt(0).toLocaleUpperCase("tr")+x.slice(1)), K[i][2]]; } }
    bos++; if(aile && bos > 1){ aile = false; return ["Daha önce ailenden söz etmiştin. Bununla bir ilgisi var mı?", "kelime bulamadı, eski cümlene döndü"]; }
    return [BOS[(bos-1)%BOS.length], "tanıdığı hiçbir kelime bulamadı"];
  }
  function sirala(){ while(dk.scrollHeight > dk.clientHeight+4 && dk.children.length > 4) dk.removeChild(dk.firstElementChild); }
  D.$("form", e).onsubmit = function(x){ x.preventDefault(); var t = inp.value.trim(); if(!t) return; inp.value = ""; say++; D.ekle(dk, '<p class="sn">'+D.kac(t)+'</p>'); sirala(); var c = cevap(t);
    D.bekle(750, function(){ D.ekle(dk, '<p>'+D.kac(c[0].toLocaleUpperCase("tr"))+'</p>'); D.ekle(dk, '<span class="kr">Kural: '+c[1]+'</span>'); sirala(); dugme(); }); };
  function dugme(){
    if(say >= 3 && !D.$(".kural", al)){ var k = D.ekle(al, '<button class="tb kural gel">Nasıl cevap verdiğini göster</button>'); k.onclick = function(){ gosterdi = true; dk.classList.add("ac"); k.remove(); sirala(); cik(); }; }
    if(say >= 5) cik();
  }
  function cik(){ if(D.$(".cik", al)) return; var c = D.ekle(al, '<button class="d cik gel">Makineden kalk</button>'); c.onclick = function(){ D.bitir("Seni dinleyen kimse yoktu.", gosterdi ? "Kuralını gördün: Yazdığının içinde birkaç kelime arıyordu." : say+" cümle yazdın. Hiçbirini anlamadı, yine de cevap verdi."); }; }
  inp.focus({preventScroll:true});
},
soru:{b:"Seni anlamadığını bildiğin bir makineyle dertleşir misin?", p:"", arka:"s5", sn:2, sec:[
 ["Evet, iyi geliyorsa ne var?","Yazmak bile rahatlatır.","Yazmak iyi gelebilir. Günlük de cevap vermez.","Fark şu: Günlük seni anlıyormuş gibi yapmaz. Makine yapar ve yarın yine gelmeni ister."],
 ["Hayır, taş duvarla konuşmak gibi","Karşımda kimse yok.","Sekreter de bunu biliyordu.","Makine olduğunu bile bile odada yalnız kalmak istedi. Bilmek, her zaman korumuyor."],
 ["Bir insan yoksa, belki","Gece ikide kimi arayayım?","En dürüst cevap bu olabilir.","O saatte makine cevap verir. Ama seni kalkıp kapına gelecek kadar merak eden, yine bir insandır."]]},
koru:[["Bunu bir insana da anlattım mı?","Makineye yazdığını bir kere de birine söyle."],["“Seni anlıyorum” cümlesinde dur.","O cümleyi kurmak için anlamak gerekmiyor."],["Taşıyamıyorsan yalnız kalma.","Rehber öğretmenin ya da güvendiğin bir büyük bunu dinlemek ister."]],
bilgi:"ELIZA gerçek; ayrıntıları 1966 tarihli makalede yayımlandı. Sekreterin odadan çıkmasını istediğini yalnız programı yazan bilim insanı anlatıyor: önce 1967'deki bir makalesinde, sonra 1976'daki kitabında. Sekreterin adını ve ne yazdığını bilmiyoruz. Buradaki kurallar, özgün programın İngilizce kurallarından yararlanılarak Türkçe için yeniden yazıldı.",
kaynak:[["1966 makalesi","https://courses.cs.umbc.edu/331/papers/eliza.html"],["Sekreter hikâyesinin izi","https://sites.google.com/view/elizaarchaeology/blog/3-weizenbaums-secretary"],["MIT","https://news.mit.edu/2008/obit-weizenbaum-0310"]]});
})();
