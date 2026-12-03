// Yazarken önerilecek market ürünleri (çizimi olsun olmasın). Küçük harf, Türkçe.
window.URUNLER = [
  // Manav: sebze
  "domates", "salatalık", "biber", "sivri biber", "çarliston biber", "kapya biber", "dolmalık biber", "acı biber",
  "patates", "soğan", "kuru soğan", "taze soğan", "mor soğan", "sarımsak", "havuç", "patlıcan", "kabak", "bal kabağı",
  "ıspanak", "pazı", "lahana", "kırmızı lahana", "karnabahar", "brokoli", "pırasa", "kereviz", "turp", "kırmızı turp",
  "pancar", "marul", "göbek marul", "aysberg", "roka", "tere", "semizotu", "maydanoz", "dereotu", "nane", "fesleğen",
  "mantar", "mısır", "bezelye", "taze fasulye", "barbunya", "bamya", "enginar", "zencefil", "limon", "lime",
  // Manav: meyve
  "elma", "yeşil elma", "armut", "muz", "portakal", "mandalina", "greyfurt", "üzüm", "çilek", "kiraz", "vişne",
  "şeftali", "kayısı", "erik", "karpuz", "kavun", "nar", "ayva", "incir", "kivi", "ananas", "avokado", "mango",
  "hurma", "dut", "böğürtlen", "ahududu", "yaban mersini", "trabzon hurması",
  // Kasap, şarküteri
  "kıyma", "kuşbaşı", "dana eti", "kuzu eti", "biftek", "antrikot", "pirzola", "köfte", "dana sucuk", "sucuk",
  "pastırma", "salam", "sosis", "jambon (hindi)", "kavurma", "tavuk", "bütün tavuk", "tavuk göğsü", "tavuk but",
  "tavuk kanat", "tavuk baget", "tavuk pirzola", "hindi", "ciğer", "balık", "hamsi", "levrek", "çipura", "somon",
  "ton balığı", "karides", "sardalya",
  // Süt ürünleri, kahvaltılık
  "süt", "yarım yağlı süt", "laktozsuz süt", "yoğurt", "süzme yoğurt", "ayran", "kefir", "peynir", "beyaz peynir",
  "kaşar", "tulum peyniri", "lor", "çökelek", "labne", "krem peynir", "dil peyniri", "örgü peyniri", "hellim",
  "parmesan", "mozzarella", "tereyağı", "margarin", "kaymak", "krema", "sıvı krema", "yumurta", "zeytin",
  "siyah zeytin", "yeşil zeytin", "bal", "reçel", "çilek reçeli", "vişne reçeli", "pekmez", "tahin", "tahin pekmez",
  "fındık ezmesi", "fıstık ezmesi", "çikolata kreması", "helva", "müsli", "yulaf", "yulaf ezmesi", "mısır gevreği",
  // Fırın
  "ekmek", "tam buğday ekmeği", "çavdar ekmeği", "kepekli ekmek", "pide", "lavaş", "tost ekmeği", "hamburger ekmeği",
  "simit", "poğaça", "açma", "kruvasan", "galeta", "grissini", "bazlama", "yufka", "milföy", "kek", "pasta",
  // Bakliyat, kuru gıda
  "pirinç", "baldo pirinç", "osmancık pirinç", "basmati pirinç", "bulgur", "pilavlık bulgur", "köftelik bulgur",
  "mercimek", "kırmızı mercimek", "yeşil mercimek", "nohut", "kuru fasulye", "barbunya", "börülce", "makarna",
  "spagetti", "erişte", "şehriye", "arpa şehriye", "tel şehriye", "mantı", "kuskus", "irmik", "un", "mısır unu",
  "nişasta", "kabartma tozu", "maya", "vanilin", "şeker", "toz şeker", "küp şeker", "pudra şekeri", "esmer şeker",
  "tuz", "kaya tuzu", "karabiber", "pul biber", "kırmızı toz biber", "kimyon", "nane (kuru)", "kekik", "sumak",
  "tarçın", "zerdeçal", "köri", "yenibahar", "defne yaprağı", "bulyon", "et suyu", "tavuk suyu",
  // Yağ, sos, konserve
  "ayçiçek yağı", "zeytinyağı", "mısırözü yağı", "fındık yağı", "salça", "domates salçası", "biber salçası",
  "ketçap", "mayonez", "hardal", "sirke", "elma sirkesi", "üzüm sirkesi", "nar ekşisi", "soya sosu", "acı sos",
  "domates püresi", "konserve mısır", "konserve bezelye", "ton balığı konservesi", "turşu", "kornişon turşu",
  "közlenmiş biber", "zeytin ezmesi", "hazır çorba", "ezogelin çorbası", "mercimek çorbası",
  // Atıştırmalık, tatlı
  "bisküvi", "kraker", "çikolata", "sütlü çikolata", "bitter çikolata", "gofret", "cips", "patlamış mısır",
  "kuruyemiş", "fındık", "ceviz", "badem", "antep fıstığı", "yer fıstığı", "kaju", "leblebi", "ay çekirdeği",
  "kabak çekirdeği", "kuru üzüm", "kuru kayısı", "kuru incir", "lokum", "şekerleme", "sakız", "jöle", "puding",
  "sütlaç", "dondurma", "kakao", "pasta malzemesi", "hindistan cevizi", "kek karışımı",
  // İçecek
  "su", "damacana su", "pet şişe su", "maden suyu", "meyveli soda", "meyve suyu", "portakal suyu", "vişne suyu",
  "şalgam", "limonata", "soğuk çay", "kola", "gazoz", "çay", "demlik poşet çay", "bitki çayı", "ıhlamur",
  "adaçayı", "yeşil çay", "kahve", "türk kahvesi", "filtre kahve", "hazır kahve", "kahve kreması", "sıcak çikolata",
  "salep", "boza",
  // Dondurulmuş
  "dondurulmuş pizza", "dondurulmuş börek", "dondurulmuş sebze", "patates kızartması", "nugget", "dondurulmuş mantı",
  // Bebek
  "bebek bezi", "ıslak mendil", "bebek maması", "bebek şampuanı", "biberon",
  // Temizlik
  "çamaşır deterjanı", "sıvı deterjan", "toz deterjan", "yumuşatıcı", "bulaşık deterjanı", "bulaşık makinesi tableti",
  "bulaşık makinesi tuzu", "parlatıcı", "çamaşır suyu", "yüzey temizleyici", "cam temizleyici", "kireç çözücü",
  "tuvalet temizleyici", "yağ çözücü", "sünger", "bulaşık süngeri", "temizlik bezi", "mikrofiber bez", "eldiven",
  "çöp poşeti", "buzdolabı poşeti", "streç film", "alüminyum folyo", "pişirme kağıdı", "oda spreyi", "haşere ilacı",
  // Kağıt
  "tuvalet kağıdı", "kağıt havlu", "peçete", "mendil", "cep mendili",
  // Kişisel bakım
  "sabun", "sıvı sabun", "şampuan", "saç kremi", "duş jeli", "diş macunu", "diş fırçası", "diş ipi", "ağız gargarası",
  "deodorant", "tıraş bıçağı", "tıraş köpüğü", "pamuk", "kulak çubuğu", "hijyenik ped", "el kremi", "güneş kremi",
  "nemlendirici", "tarak", "kolonya",
  // Ev, diğer
  "pil", "ampul", "kibrit", "çakmak", "mum", "kedi maması", "köpek maması", "kedi kumu", "çiçek toprağı",

  // --- Ek ürünler ---
  // Manav
  "cherry domates", "salkım domates", "köy domatesi", "kornişon", "çengelköy salatalık", "yeni patates", "kızartmalık patates",
  "beyaz lahana", "brüksel lahanası", "kuşkonmaz", "kara lahana", "ebegümeci", "ısırgan", "kuzukulağı", "tere otu",
  "taze nane", "taze kekik", "biberiye", "kişniş", "yeşil biber", "kırmızı biber", "jalapeno", "kestane mantarı",
  "istiridye mantarı", "kültür mantarı", "taze börülce", "taze bakla", "kuru bakla", "bakla", "zerdali", "yeni dünya",
  "malta eriği", "can eriği", "papaya", "hindistan cevizi", "misket limonu", "kan portakalı", "mürdüm eriği",
  "kestane", "taze ceviz", "taze fındık", "şeker kamışı", "frenk üzümü", "kuşburnu", "alıç", "muşmula",
  // Et, tavuk, balık
  "dana kıyma", "kuzu kıyma", "yağlı kıyma", "yağsız kıyma", "dana kuşbaşı", "kuzu kuşbaşı", "dana bonfile",
  "kontrfile", "dana incik", "kuzu incik", "kuzu kol", "kuzu but", "kuzu pirzola", "dana kaburga", "kemikli et",
  "haşlamalık et", "sote et", "döner eti", "tavuk döner", "tavuk sote", "tavuk kuşbaşı", "tavuk kıyma", "tavuk ciğeri",
  "tavuk taşlık", "tavuk kalçası", "tavuk şiş", "köftelik kıyma", "hazır köfte", "inegöl köfte", "kasap sucuk",
  "fermente sucuk", "hindi füme", "hindi salam", "dana salam", "piliç sosis", "kokteyl sosis", "dana pastırma",
  "işkembe", "paça", "dil", "beyin", "böbrek", "yürek", "mezgit", "istavrit", "palamut", "lüfer", "uskumru",
  "kalkan", "barbunya balığı", "alabalık", "kılıç balığı", "kalamar", "midye", "ahtapot", "balık köftesi",
  // Süt ürünleri, kahvaltılık
  "tam yağlı süt", "light süt", "kakaolu süt", "çilekli süt", "muzlu süt", "keçi sütü", "uzun ömürlü süt",
  "günlük süt", "badem sütü", "yulaf sütü", "soya sütü", "meyveli yoğurt", "tava yoğurdu", "kaymaklı yoğurt",
  "probiyotik yoğurt", "yayık ayranı", "köy peyniri", "ezine peyniri", "edirne peyniri", "keçi peyniri",
  "koyun peyniri", "taze kaşar", "eski kaşar", "dilimli kaşar", "rendelenmiş kaşar", "üçgen peynir", "çeçil peyniri",
  "otlu peynir", "mihaliç peyniri", "gravyer", "cheddar", "rokfor", "lor peyniri", "süzme peynir", "kahvaltılık sos",
  "köy tereyağı", "tuzsuz tereyağı", "sade yağ", "tereyağlı margarin", "kaymaklı bal", "çiçek balı", "çam balı",
  "petek bal", "kestane balı", "kayısı reçeli", "gül reçeli", "incir reçeli", "ayva reçeli", "portakal reçeli",
  "böğürtlen reçeli", "dut pekmezi", "üzüm pekmezi", "keçiboynuzu pekmezi", "harnup pekmezi", "kakaolu fındık kreması",
  "granola", "çikolatalı gevrek", "yumurta (köy)", "organik yumurta", "bıldırcın yumurtası",
  // Fırın, hamur işi
  "köy ekmeği", "somun ekmek", "baget ekmek", "francala", "ramazan pidesi", "kepekli lavaş", "tortilla", "dürüm lavaşı",
  "sandviç ekmeği", "glutensiz ekmek", "sarı ekmek", "susamlı simit", "kaşarlı poğaça", "peynirli poğaça",
  "zeytinli poğaça", "çatal", "kurabiye", "tuzlu kurabiye", "un kurabiyesi", "kek dilimi", "baklava", "sütlü tatlı",
  "kadayıf", "tel kadayıf", "güllaç", "börek", "su böreği", "sigara böreği", "baklavalık yufka", "dondurulmuş milföy",
  "pizza hamuru", "galete", "peksimet", "kızarmış ekmek", "ekmek kırıntısı", "galeta unu",
  // Kuru gıda
  "jasmine pirinç", "esmer pirinç", "kırık pirinç", "sütlaçlık pirinç", "siyez bulguru", "ince bulgur", "firik",
  "karabuğday", "kinoa", "chia tohumu", "keten tohumu", "susam", "çörek otu", "haşhaş", "dövme", "aşurelik buğday",
  "yarma", "yeşil mercimek", "sarı mercimek", "maş fasulyesi", "kırmızı fasulye", "fiyonk makarna", "burgu makarna",
  "kalem makarna", "boncuk makarna", "yıldız şehriye", "lazanya", "noodle", "tam buğday makarna", "kuskus makarna",
  "tam buğday unu", "çavdar unu", "pirinç unu", "nohut unu", "badem unu", "tapyoka", "jelatin", "krem şanti",
  "hazır puding", "kakaolu puding", "muhallebi", "kazandibi", "irmik helvası", "un helvası", "şeker pancarı şekeri",
  "hindistan cevizi şekeri", "tatlandırıcı", "stevya", "glikoz", "limon tuzu", "karbonat", "çeşni", "isot",
  "sarımsak tozu", "soğan tozu", "zencefil tozu", "muskat", "karanfil", "kakule", "safran", "çemen", "susam yağı",
  "köfte baharatı", "tavuk baharatı", "balık baharatı", "et baharatı", "pilav baharatı", "yedi türlü baharat",
  "kuru dereotu", "kuru fesleğen", "kuru biberiye", "kekik yağı", "toz kırmızı biber", "tatlı toz biber",
  // Konserve, sos, hazır yemek
  "domates rendesi", "doğranmış domates konservesi", "nohut konservesi", "fasulye konservesi", "barbunya konservesi",
  "türlü konservesi", "dolma konservesi", "sarma", "yaprak sarma", "biber dolma", "asma yaprağı", "lahana turşusu",
  "biber turşusu", "karışık turşu", "pancar turşusu", "acuka", "muhammara", "humus", "haydari", "tarama", "pesto",
  "barbekü sosu", "ranch sos", "sezar sos", "tartar sos", "burger sos", "sarımsaklı mayonez", "acılı ketçap",
  "balzamik sirke", "limon sosu", "hazır pilav", "hazır menemen", "hazır yemek", "konserve et", "kavurma konservesi",
  "sardalya konservesi", "uskumru konservesi", "mantar konservesi", "ananas konservesi", "şeftali konservesi",
  "kapari", "kurutulmuş domates", "zeytin turşusu",
  // Atıştırmalık
  "tuzlu kraker", "çubuk kraker", "pirinç patlağı", "mısır cipsi", "baharatlı cips", "kuru meyve", "kuru erik",
  "kuru dut", "kuru vişne", "kuru elma", "hurma (medine)", "pestil", "cevizli sucuk", "köme", "kavrulmuş fındık",
  "çiğ badem", "tuzlu fıstık", "kabak çekirdeği", "karışık kuruyemiş", "fındıklı çikolata", "antep fıstıklı çikolata",
  "beyaz çikolata", "çikolatalı bar", "protein bar", "tahıl bar", "gofret çikolata", "kek (paketli)", "kurabiye (paketli)",
  "çikolatalı bisküvi", "kremalı bisküvi", "yulaflı bisküvi", "petibör", "kakaolu kek", "marshmallow", "akide şekeri",
  "naneli şeker", "lolipop", "pamuk şeker", "cezerye", "pişmaniye", "fındık ezmeli şekerleme", "sakızsız şeker",
  // İçecek
  "1,5 litre su", "0,5 litre su", "19 litre damacana", "doğal maden suyu", "sade soda", "limonlu soda",
  "elmalı soda", "şeftali suyu", "kayısı suyu", "elma suyu", "nar suyu", "havuç suyu", "domates suyu", "karışık meyve suyu",
  "smoothie", "ice tea", "enerji içeceği", "sporcu içeceği", "kefirli içecek", "probiyotik içecek",
  "siyah çay", "rize çayı", "earl grey", "dökme çay", "papatya çayı", "kuşburnu çayı", "elma çayı", "nane limon",
  "rezene çayı", "melisa çayı", "kapsül kahve", "espresso", "çekirdek kahve", "öğütülmüş kahve", "3'ü 1 arada kahve",
  "2'si 1 arada kahve", "dibek kahvesi", "menengiç kahvesi", "süt tozu", "şerbet",
  // Dondurulmuş
  "dondurulmuş bezelye", "dondurulmuş fasulye", "dondurulmuş ıspanak", "dondurulmuş karışık sebze", "dondurulmuş çilek",
  "dondurulmuş meyve", "dondurulmuş köfte", "dondurulmuş balık", "dondurulmuş karides", "dondurulmuş hamburger köftesi",
  "dondurulmuş poğaça", "dondurulmuş simit", "dondurulmuş sigara böreği", "dondurulmuş içli köfte", "dondurulmuş lahmacun",
  "külah dondurma", "kutu dondurma", "çubuk dondurma",
  // Bebek, çocuk
  "devam sütü", "bebek bisküvisi", "bebek kaşık maması", "bebek pişik kremi", "bebek yağı", "bebek sabunu",
  "bebek deterjanı", "emzik", "alıştırma külodu", "külot bez",
  // Temizlik, ev
  "renkliler için deterjan", "beyazlar için deterjan", "siyahlar için deterjan", "kapsül deterjan", "elde yıkama deterjanı",
  "leke çıkarıcı", "çamaşır kurutma mendili", "ütü suyu", "kolalık sprey", "halı şampuanı", "parke temizleyici",
  "fayans temizleyici", "banyo temizleyici", "mutfak temizleyici", "ocak temizleyici", "fırın temizleyici",
  "lavabo açıcı", "kireç önleyici", "çamaşır makinesi temizleyici", "bulaşık makinesi temizleyici", "arap sabunu",
  "sirke (temizlik)", "karbonat (temizlik)", "tel sünger", "çelik yünü", "paspas", "paspas bezi", "mop", "çekpas",
  "süpürge", "faraş", "çöp kovası", "büzgülü çöp poşeti", "büyük çöp poşeti", "kilitli poşet", "saklama kabı",
  "buzdolabı kokusu", "naftalin", "sinek ilacı", "karınca ilacı", "fare yapışkanı", "sivrisinek tableti",
  "elektrikli sinek kovucu", "ahşap mandal", "mandal", "askı", "ütü masası örtüsü",
  // Kağıt, mutfak gereçleri
  "kağıt bardak", "plastik bardak", "karton tabak", "plastik çatal", "kürdan", "pipet", "kek kalıbı (kağıt)",
  "muffin kağıdı", "buzdolabı torbası", "dondurucu poşeti", "çay süzgeci", "filtre kahve kağıdı", "peçete (masa)",
  "rulo havlu", "sofra bezi",
  // Kişisel bakım, sağlık
  "kalıp sabun", "zeytinyağlı sabun", "antibakteriyel sabun", "el dezenfektanı", "kepek şampuanı", "bebek şampuanı",
  "saç boyası", "saç jölesi", "saç spreyi", "saç tokası", "lastik toka", "vücut losyonu", "dudak kremi", "makyaj temizleyici",
  "makyaj pamuğu", "yüz temizleme jeli", "yüz maskesi", "tırnak makası", "tırnak törpüsü", "oje", "aseton",
  "tıraş jeli", "tıraş losyonu", "tıraş makinesi", "ağda", "tüy dökücü krem", "roll-on", "parfüm", "misvak",
  "diş protezi temizleyici", "çocuk diş macunu", "ara yüz fırçası", "günlük ped", "tampon", "yara bandı",
  "ağrı kesici", "ateş düşürücü", "vitamin", "c vitamini", "d vitamini", "maske", "termometre", "gazlı bez",
  "sargı bezi", "tentürdiyot", "batikon", "oksijenli su", "serum fizyolojik", "burun spreyi", "pastil",
  // Ev, diğer
  "kalem pil", "ince pil", "şarjlı pil", "led ampul", "uzatma kablosu", "priz", "bant", "koli bandı", "yapıştırıcı",
  "japon yapıştırıcı", "makas", "kalem", "kurşun kalem", "silgi", "defter", "a4 kağıt", "zarf", "ip", "çivi", "vida",
  "tutkal", "ayakkabı boyası", "ayakkabı bağı", "şemsiye", "termos", "çakmak gazı", "tüp", "kömür", "odun",
  "mangal kömürü", "ateş tutuşturucu", "çiçek gübresi", "saksı", "tohum", "kuş yemi", "balık yemi", "kedi ödül maması",
  "köpek ödül maması", "kedi kumu (bentonit)", "pet şampuanı",
];
