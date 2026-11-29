/**
 * Tarabya Yıldız Kurs 2026–2027 Eğitim Kataloğu'ndan alınan içerikler.
 * Metinler katalogdaki ifadelerle birebir aynıdır.
 */

/* Katalog s.4 — Tarabya Yıldız Kurs | Hakkımızda */
export const KURS_ABOUT = [
  {
    title: 'Öğretmenlikten gelen birikim',
    text: 'Yıldız Eğitim Kurumlarının yönetimindeki her eğitimci mesleğe öğretmen olarak başladı. Bugün yarım asırlık eğitim birikimimizi İstanbul’daki beş kurs şubemizde sürdürüyoruz. Dersleri planlarken sınıfta duyduğumuz sorulardan yola çıkıyoruz.',
  },
  {
    title: 'Kime eşlik ediyoruz?',
    text: 'İlkokulda bir çocuğun ödevini kendi başına yapabilmesi, ortaokulda bir soruyu yorumlaması, lisede ise hedeflediği bölüme hazırlanması öncelik kazanır. Her kademede öğrencinin yaşını, okul düzenini ve ihtiyacını birlikte değerlendiririz.',
  },
  {
    title: 'Öğrenciyi tanıyarak başlarız',
    text: 'Bir öğrencinin matematikte çözüm yolunu anlatırken nerede duraksadığı, Türkçede bir yorumu hangi cümleye dayandırdığı bize çok şey söyler. İlk değerlendirmeyi bu gözlemlerle tamamlar, ders ve etüt planını buna göre kurarız.',
  },
  {
    title: 'Aileyle aynı masada',
    text: 'Danışman öğretmen, öğrencinin derslerini ve deneme sonuçlarını izler. Aileyle yapılan görüşmelerde bir sonraki çalışma için somut bir hedef belirleriz. Öğrenci de neyi, neden tekrar edeceğini bilir.',
  },
]

/* Katalog s.5 — Yeni nesil eğitim anlayışımız */
export const EDU_APPROACH = [
  {
    title: 'Öğrencinin düşüncesini duymak',
    text: 'Sınıfta doğru cevaba ulaşan öğrenciye “Bunu nereden anladın?” diye sorarız. Bir Türkçe sorusunda metinden kanıt göstermesi, bir matematik probleminde seçtiği işlemi açıklaması, öğretmenine nasıl düşündüğünü gösterir.',
  },
  {
    title: 'Bir bilgiyi başka yerde kullanmak',
    text: 'Bir otobüsün hareket saatlerini önce tablodan okur, sonra aynı bilgiyi zaman çizelgesine yerleştiririz. Öğrenci iki gösterim arasında geçiş yaparken hangi bilginin sabit kaldığını ve neyin değiştiğini kendi sözleriyle anlatır.',
  },
  {
    title: 'Hatanın başladığı adımı bulmak',
    text: 'Örneğin bir öğrenci deney grafiğindeki çizgiyi doğru okuduğu hâlde birimi atlayabilir. Öğretmeniyle önce eksenin başlığına döner, ardından farklı bir grafiği kendisi yorumlar. Verdiğimiz geri bildirim böylece yeni bir denemeye dönüşür.',
  },
  {
    title: 'Teknolojiyi ders kararına bağlamak',
    text: 'Yapay zekâ destekli deneme analizi, hangi kazanımlarda güçlük yaşandığını görünür kılar. Öğretmenimiz o sorulardan birini öğrenciyle açar, çözümünü dinler ve sonraki etütte ele alacağı örneği seçer.',
  },
]

/* Katalog s.12–25 — Kademelere göre programlar */
export const LEVEL_PROGRAMS = [
  {
    key: 'ilkokul',
    title: 'İlkokul',
    sub: 'Okul sonrası destek',
    grades: '1. – 4. Sınıf',
    image: '/img/okul/ilkokul-sinif.jpg',
    lead: 'Sefaköy şubemizde 1–4. sınıf öğrencileri okuldan sonra okuma, yazma ve temel matematik üzerine çalışır.',
    items: [
      { title: 'Okuma', text: 'Çocuğumuz kısa bir öyküyü okur, en çok dikkatini çeken yeri seçer ve orada ne olduğunu kendi sözleriyle anlatır.' },
      { title: 'Yazma', text: 'Yaşadığı bir olayı birkaç cümleyle yazar. Yazdıklarını sesli okuyunca eklemek istediği bir ayrıntıyı ya da eksik bıraktığı kelimeyi fark edebilir.' },
      { title: 'Matematik', text: 'Bir problemi önce nesnelerle ya da çizerek gösterir. Sonra yapacağı işlemi seçer ve bulduğu sayının soruda ne anlama geldiğini söyler.' },
      { title: 'Ödev', text: 'Öğretmen eşliğinde ödevine başlar, yönergeyi okur ve takıldığı adımı gösterir. Çalışması bittiğinde defterini açıp yaptığı işi gözden geçirir.' },
    ],
    story: {
      title: 'Okuduğunu Anlama Atölyesi',
      lead: 'Kısa bir öykü, çocuğun tahminde bulunması ve tahminini destekleyen kelimeleri bulması için yeterli olabilir.',
      text: '“Ela, akşam penceresinin önüne boş bir kavanoz koydu. Sabah uyanır uyanmaz pencereye koştu. Kavanozun dibinde biriken suya baktı, sonra defterindeki küçük bulut resminin altına mavi bir damla çizdi.”',
      traceTitle: 'Öykünün izini sürmek',
      trace: '“Ela neyi öğrenmek istemiş olabilir?” diye sorarız. Çocuğumuz gece yağmur yağıp yağmadığını merak ettiğini düşünebilir. Önce bu düşünceyi destekleyen ayrıntıyı bulur. Sonra “Kavanoz boş kalsaydı Ela ne çizerdi?” sorusuna kendi yanıtını verir.',
      prompts: [
        ['Tahmin', 'Ela kavanozu neden dışarı koydu?'],
        ['İpucu', 'Öyküde hangi ayrıntı bunu düşündürüyor?'],
        ['Olasılık', 'Yağmur yağmasaydı kavanoz nasıl görünürdü?'],
        ['Yorum', 'Ela, defterine başka ne çizebilirdi?'],
      ],
    },
    homework: {
      title: 'Okul Sonrası Ödev Desteği',
      lead: 'Sefaköy şubemizde ilkokul öğrencilerine hafta içi beş gün okul ve ödev desteği sunuyoruz.',
      items: [
        { title: 'Nereden başlayacağını bilmek', text: 'Çocuğumuz defterini açar ve okulda verilen çalışmayı öğretmeniyle birlikte okur. Neye ihtiyacı olduğunu söyler. Örneğin bir öyküyü resimle anlatacaksa önce hangi sahneyi seçeceğine karar verir ve çizimine öyle başlar.' },
        { title: 'Yardım istemeyi öğrenmek', text: 'Bir problem güç geldiğinde çocuğumuz öğretmenine o ana kadar ne yaptığını gösterir. Öğretmeni “Buradaki üç sayısı neyi anlatıyor?” gibi bir soruyla ona yol açar. Kalemi elinde tutan ve çözümüne devam eden çocuktur.' },
        { title: 'Yaptığı işe geri bakmak', text: 'Ödevi tamamladığında çocuğumuz yönergeyi bir kez daha okur. Altını çizmesi gereken kelimeyi bulmuş mu, işlemin sonucunu yazmış mı? Kendi çalışmasına yeniden bakması, bir sonraki ödevine taşıyabileceği bir alışkanlıktır.' },
      ],
    },
    math: {
      title: 'Matematiği Somutlaştırmak',
      lead: 'Eşit grupları birkaç düğmeyle kurmak, toplama ve çarpma arasındaki bağı çocuğun kendi gözüyle görmesini sağlar.',
      items: [
        { title: 'Düğmeleri gruplayalım', text: 'Masaya üç küçük tabak koyar, her tabağa ikişer düğme yerleştiririz. Çocuğumuz düğmeleri tek tek sayar ve toplam altı düğme bulur.' },
        { title: 'Örüntüyü görelim', text: 'Tabakları sırayla önümüze çekeriz. Bir tabakta iki, iki tabakta dört, üç tabakta altı düğme vardır. Her yeni tabakla sayı iki artar.' },
        { title: 'İşleme geçelim', text: 'Çocuğumuz üç tabaktaki düğmeleri 2 + 2 + 2 = 6 biçiminde yazar. Aynı üç eş grubu 3 × 2 = 6 işlemiyle de gösterebilir.' },
      ],
      formula: '3 × 2 = 6',
      caption: 'Üç tabak, altı düğme.',
    },
  },
  {
    key: 'ortaokul',
    title: 'Ortaokul',
    sub: 'Ders desteği',
    grades: '5. – 7. Sınıf',
    image: '/img/okul/ortaokul-ders.jpg',
    lead: '5, 6 ve 7. sınıflarda soruyu anlamaya, çözüm yolu seçmeye ve düşüncesini anlatmaya zaman ayırırız.',
    items: [
      { title: 'Okuduğunu kendi sözleriyle anlatmak', text: 'Türkçe dersinde öğrenciden bir öyküdeki karakterin neden öyle davrandığını açıklamasını isteriz. Yorumuna dayanak olan cümleyi bulduğunda, kendi düşüncesiyle yazarın verdiği bilgiyi ayırt etmeyi öğrenir. Aynı alışkanlık, sosyal bilgilerde bir kaynağı okurken de işine yarar.' },
      { title: 'Bir soruya farklı yollardan yaklaşmak', text: 'Matematikte kesirleri karşılaştıran bir öğrenci sayı doğrusunu kullanabilir, bir başkası kâğıdı eş parçalara katlayabilir. Çözümleri yan yana getirir, iki yolun neden aynı sonuca ulaştığını birlikte konuşuruz.' },
    ],
  },
  {
    key: 'lgs',
    title: 'LGS Hazırlığı',
    sub: 'Sözel ve sayısal dersler · Deneme ve etüt',
    grades: '8. Sınıf',
    image: '/img/kurs/sinif.jpg',
    lead: 'Sözel ve sayısal derslerde öğrendiklerimizi sorulara uygular, denemelerde süreyi yönetme becerimizi geliştiririz.',
    items: [
      { title: 'Metinle görseli birlikte okumak', text: 'Bir fen sorusunda öğrenci önce deneyin açıklamasını okur, ardından grafikte hangi değişkenin arttığını bulur. Öğretmeni, vardığı sonucun hangi gözleme dayandığını sorar. Bu konuşma, benzer bir soruda ilk olarak nereye bakacağını hatırlamasına yardım eder.' },
      { title: 'Denemeden etüde', text: 'Denemenin sonunda öğrencimiz yanlışlarını ve boş bıraktığı soruları ayrı ayrı inceler. İki seçenek arasında kaldığı bir soruyu etüde getirir. Öğretmeniyle seçenekleri karşılaştırır, hangisini hangi bilgiye dayanarak eleyebileceğini açıklar.' },
    ],
  },
  {
    key: 'lise',
    title: 'Lise',
    sub: 'Yazılılara hazırlık',
    grades: '9. – 11. Sınıf',
    image: '/img/kurs/lise-sinif.jpg',
    lead: 'Lisenin ilk yıllarında okul derslerini pekiştirir, 11. sınıfta üniversite sınavına hazırlığı bu düzenin içine alırız.',
    items: [
      { title: '9 ve 10. Sınıf', text: 'Okulda yeni işlenen bir konuyu öğrencinin kendi defterinden açarız. Neyi anladığını bir örnek üzerinden gösterir. Ardından öğretmeni aynı bilgiyi başka biçimde sorar. Yazılı yaklaşırken sınavda ele alınacak konuları birlikte sıralarız. Öğrencimiz bir soruya baştan sona yazılı cevap verir, işlem basamaklarını gözden geçirir ve eksik bıraktığı açıklamayı kendi cümleleriyle tamamlar. Böylece sınavdan önce hangi konuya yeniden dönmesi gerektiğini kendisi de görebilir.' },
      { title: '11. Sınıf', text: 'Haftalık programda okulun alan derslerine ve TYT konularına ayrı zaman ayırırız. Örneğin sayısal alandaki bir öğrenci, okulda işlenen fizik konusunu tekrar ettikten sonra daha önce öğrendiği oran ve orantıyla ilgili sorulara döner. Danışman öğretmeniyle haftayı değerlendirirken yetiştirdiği konuları sıralar. Süresini aşan bir çalışmanın neden uzadığını konuşur. Bir sonraki etütte öğretmenine hangi soruyu sormak istediğini ve tekrar için hangi dersin öncelikli olduğunu belirler.' },
    ],
    tips: [
      ['Yazılı öncesi', 'Defterinden bir örnek seç. Çözümü kapat ve hangi adımı neden attığını yazarak yeniden çöz.'],
      ['Alan dersinden TYT’ye', 'Son fizik sorunda kullandığın oranı başka bir problemde göster. İki çözümde ortak olan adımı işaretle.'],
    ],
  },
  {
    key: 'yks',
    title: 'YKS Hazırlığı',
    sub: '12. sınıfta YKS hazırlığı',
    grades: '12. Sınıf',
    image: '/img/kurs/etut-salonu.jpg',
    lead: 'Üniversite hedefini, okul takvimini ve öğrencimizin son denemelerini birlikte ele alırız.',
    items: [
      { title: 'TYT çalışmaları', text: 'Bir problem sorusunda ilk adım, verilenleri ve isteneni ayırmaktır. Öğrencimiz süreli çalışmada takıldığı soruyu işaretler, ardından yeniden çözer. Böylece hangi soruyu sonraya bırakmasının zaman kazandıracağını kendi deneyimiyle görür.' },
      { title: 'AYT ve alan dersleri', text: 'Öğrencinin hedeflediği bölüm ve puan türü, alan derslerine ayıracağı zamanı belirler. Örneğin sayısal alanda bir fizik sorusuna dönerken önce kullandığı ilişkiyi açıklar, sonra aynı ilişkiyi farklı verilerle sınar.' },
      { title: 'Okul ve sınav takvimi', text: 'Yazılıların yoğun olduğu bir haftayı planlarken öğrenciyle önce okul tarihlerini işaretleriz. Ders tekrarlarını, alan denemesini ve öğretmenine götüreceği soruları bu takvime yerleştirir, hafta sonunda hangi çalışmaları tamamlayabildiğine bakarız.' },
    ],
  },
  {
    key: 'mezun',
    title: 'Mezun & Açık Lise',
    sub: 'Mezun ve açık lise programları',
    grades: 'Mezun · Açık Lise',
    image: '/img/kurs/kutuphane.jpg',
    lead: 'Hazırlığa, öğrencinin önceki deneyimini ve bugün çalışmaya ayırabileceği zamanı konuşarak başlarız.',
    items: [
      { title: 'Mezun grubunda', text: 'İlk görüşmede öğrencimiz önceki sınavda hangi dersleri yetiştirdiğini, nerelerde zorlandığını anlatır. Birlikte son denemesinden birkaç soruya bakarız. Bildiği konularda hız kazanmasına yardımcı olacak sorular seçer, yeniden öğrenmek istediği konulara tekrar zamanı ayırırız.' },
      { title: 'Açık lisede', text: 'Açık lise öğrencilerimiz için okul dersleri ve sınav tarihleri haftalık planın başlangıç noktasıdır. Kurs günleri arasında hangi saatlerde bağımsız çalışabileceklerini ve çözemedikleri soruları ne zaman öğretmenlerine getireceklerini birlikte belirleriz.' },
      { title: 'Program seçenekleri', text: 'Şirinevler ve Mimaroba şubelerimizde açık lise öğrencilerine yönelik programlar bulunur. İlk görüşmeye son denemenizi ve haftalık takviminizi getirmeniz, danışman öğretmenimizle size uygun çalışma düzenini konuşmanızı kolaylaştırır.' },
    ],
  },
]

/* Katalog s.26–33 — Kurs yaşamı */
export const COURSE_WEEK = {
  title: 'Kursta Bir Hafta',
  lead: 'Sınıfta başlayan bir konu, hafta içindeki etütte ve soru çözüm saatinde yeniden öğrencinin karşısına çıkar.',
  steps: [
    { title: 'Ders', image: '/img/kurs/sinif.jpg', text: 'Öğretmen bir alışveriş problemini sınıfa getirir. Öğrenciler hangi iki büyüklüğün karşılaştırılacağını belirler, işlemlerini yazar ve seçtikleri yolu sınıftaki arkadaşlarına anlatır.' },
    { title: 'Etüt', image: '/img/kurs/bireysel.jpg', text: 'Öğrencimiz aynı konuyu bu kez farklı sayılarla dener. Çözüm yarıda kaldığında öğretmeniyle o basamağa geri döner ve soruyu kendi başına tamamlar.' },
    { title: 'Soru Çözümü', image: '/img/kurs/etut-salonu.jpg', text: 'Öğrencimiz hafta boyunca işaretlediği sorulardan birini getirir. Öğretmenine nerede zorlandığını gösterir, aldığı ipucuyla soruyu yeniden ele alır ve çözümünü kontrol eder.' },
  ],
}

export const TRIAL_CLUB = {
  title: 'Deneme Kulübü',
  lead: 'Farklı yayınevlerinin sorularıyla karşılaşan öğrenci, kendi sınav alışkanlıklarını tanır.',
  steps: [
    { title: 'Sınav', text: 'Öğrenci denemeye süre tutulan bir sınav ortamında girer. Bir derste zaman kazandığını ya da belli bir soru türünde uzun süre kaldığını fark eder.' },
    { title: 'Analiz', text: 'Sonuçlar açıklandığında öğrenci ve öğretmen derslere göre netleri inceler. Boş bırakılan sorulardan birini seçerek öğrencinin hangi noktada ilerleyemediğini birlikte araştırırlar.' },
    { title: 'Tekrar', text: 'Öğrencimiz yeniden çalışacağı bir konuyu seçer. Sonraki denemede o konudan gelen soruya bakar ve yaptığı tekrarın çözümüne nasıl yansıdığını öğretmeniyle değerlendirir.' },
  ],
}

export const COURSE_LIFE = [
  {
    key: 'baykus',
    title: 'Baykuş Kütüphanesi',
    image: '/img/kurs/kutuphane.jpg',
    lead: 'Şirinevler’de öğrencilerimiz, ders dışında kendi çalışmalarına sessiz bir ortamda devam edebilir.',
    items: [
      { title: 'Masaya bir hedefle oturmak', text: 'Kimi öğrenci okuldan getirdiği ödevi bitirmek, kimi son denemedeki sorulara dönmek ister. Çalışmaya başlamadan önce yapacağı işi seçmesi, kütüphanede geçireceği zamanı düzenlemesine ve ilerlemesini görmesine yardımcı olur.' },
      { title: 'Kendi başına çalışabilmek', text: 'Kütüphanede bir öğrenci, sorunun hangi adımında durduğunu defterine not edebilir. Bu küçük notu soru çözüm saatine götürdüğünde öğretmeni nereden başlayacağını, öğrencimiz de tam olarak neyi sormak istediğini bilir.' },
    ],
  },
  {
    key: 'rehberlik',
    title: 'Haftalık Rehberlik Görüşmesi',
    image: '/img/okul/ogretmen.jpg',
    lead: 'Her görüşmeye öğrencinin o hafta yaşadığı somut bir güçlükten başlayabiliriz.',
    items: [
      { title: 'Öğrenciyi dinlemek', text: '“Çalışırken en çok hangi soruda durdun?” sorusu bazen bir deneme sonucundan daha fazla şey anlatır. Öğrencimiz o anı tarif eder. Rehber öğretmeni de zamanını nasıl kullandığını ve hangi desteğe ihtiyaç duyduğunu onunla konuşur.' },
      { title: 'Bir sonraki haftayı planlamak', text: 'Örneğin paragraf sorularına vakit ayıramadığını söyleyen bir öğrenci, haftalık programında uygun bir zaman seçer. Sonraki görüşmede hangi gün çalıştığını, çalışmanın nasıl geçtiğini ve planda neyi değiştirmek istediğini birlikte değerlendiririz.' },
    ],
  },
  {
    key: 'yz',
    title: 'Yapay Zekâ Destekli Deneme Analizi',
    image: '/img/okul/bilisim.jpg',
    lead: 'Deneme verileri, öğretmenimizin hangi soruyu öğrenciyle yeniden ele alacağını seçmesine yardımcı olur.',
    items: [
      { title: 'Sonuçları konuya göre okumak', text: 'Sistem, denemede verilen yanıtları konu ve kazanıma göre gruplar. Öğretmen böylece birden fazla sınavda tekrarlanan güçlükleri görebilir. Aynı konu başlığındaki soruları öğrenciyle birlikte açarak incelemeye başlar.' },
      { title: 'Bir örneğin izini sürmek', text: 'İki grafik sorusunda hata yapan bir öğrenciden grafiği sesli anlatmasını isteriz. Öğrencimiz sütunların yüksekliğini doğru karşılaştırıyor ama düşey eksenin birimini atlıyorsa öğretmeni, bir sonraki çalışmayı bu ayrıntıya göre seçer.' },
      { title: 'Çalışmayı yeniden değerlendirmek', text: 'Öğrenci, aynı hafta başka bir grafiğin eksenlerini ve birimlerini kendi sözleriyle açıklar. Öğretmeni bu açıklamayı dinler, çözümüne bakar ve bir sonraki adımı belirlerken deneme sonuçlarıyla sınıftaki gözlemini birlikte değerlendirir.' },
    ],
  },
  {
    key: 'soru-bankasi',
    title: 'Kişiye Özel Soru Bankası',
    image: '/img/okul/ogrenciler.jpg',
    lead: 'Öğrencinin denemede zorlandığı sorular, kendi tekrar kitabındaki örneklere yön verir.',
    items: [
      { title: 'Tekrarlanacak konuyu seçmek', text: 'Denemelerdeki yanlış ve boş yanıtları inceleyerek öğrencinin yeniden karşılaşması gereken soru türlerini belirleriz. Örneğin yüzde değişim sorularında hangi sayıyı başlangıç kabul edeceği konusunda zorlanan bir öğrenciye benzer örnekler hazırlayabiliriz.' },
      { title: 'Aynı artışı karşılaştırmak', text: 'Bir raftaki kitap sayısı 20’den 30’a, diğerinde 40’tan 50’ye çıkıyor. Her iki rafa da 10 kitap ekleniyor. Öğrenciye, kitap sayısının hangi rafta daha yüksek oranda arttığını soruyoruz.' },
      { title: 'Çözümü kontrol etmek', text: 'İlk rafta 10 kitabı başlangıçtaki 20 kitaba böleriz. Artış yüzde 50’dir. İkinci rafta 10’u 40’a böldüğümüzde yüzde 25 buluruz. Öğrenci, karşılaştırmada başlangıç sayısının sonucu nasıl değiştirdiğini görür.' },
    ],
  },
  {
    key: 'aile',
    title: 'Aileyle İletişim',
    image: '/img/okul/resepsiyon.jpg',
    lead: 'Danışman öğretmenimiz, öğrencimizin çalışmalarını iki haftada bir ailesiyle paylaşır.',
    items: [
      { title: 'Gelişimi örnekle anlatmak', text: 'Aileyle görüşürken derslere katılımı, çalışma programını ve deneme sonuçlarını birlikte ele alırız. Örneğin öğrencimizin artık sözel bir problemi kendi başına tabloya dönüştürebildiğini anlatmak, ailesine öğrendiği beceri hakkında somut bir fikir verir.' },
      { title: 'Evden gelen gözlem', text: 'Velimiz, çocuğunun ödeve başlamakta zorlandığı bir günü ya da keyifle anlattığı bir dersi paylaşabilir. Bu gözlem, danışman öğretmenimizin öğrencimizle bir sonraki görüşmede hangi konuyu ele alacağını belirlemesine yardımcı olur.' },
    ],
  },
  {
    key: 'vip',
    title: 'VIP Sınıflar ve Özel Ders',
    image: '/img/kurs/lise-sinif.jpg',
    lead: 'Öğrencinin sorusuna ayırdığı zaman ve ihtiyaç duyduğu destek, program seçiminde yol gösterir.',
    items: [
      { title: 'VIP sınıfta çalışma', text: 'Şubeye ve programa göre VIP gruplarımız 6–8 ya da 8–10 kişiliktir. Öğrencilerimiz aynı soru üzerinde farklı çözüm yolları deneyebilir. Öğretmen, her birinin izlediği adımları dinleyerek nerede desteğe ihtiyaç duyduğunu görür.' },
      { title: 'Birebir ders', text: 'Bazı VIP programlarımız birebir ders de içerir. Öğrenci belirli bir soruyla geldiğinde öğretmeni önce kendi çözümünü anlatmasını ister. Birlikte takıldığı adımı çalışır, ardından öğrenci benzer bir örneği tek başına dener.' },
    ],
  },
]

/* Katalog s.34–39 — Şubeler */
export const BRANCH_NOTE = 'Şirinevler’de ayrıca 4 ve 5. sınıflara yönelik matematik ve İngilizce programı bulunur.'

export const BRANCH_CATALOG = {
  tarabya: {
    scope: '5–12. sınıf ve mezun',
    blocks: [
      { title: 'LGS ve YKS hazırlığı', text: 'Ortaokul öğrencileri LGS’ye, lise ve mezun grupları üniversite sınavına hazırlanır. Başlangıç değerlendirmesinin ardından öğrenciye uygun sınıf ve çalışma düzeni belirlenir.' },
      { title: 'Küçük grupta çalışma', text: 'VIP sınıflarda öğretmen, öğrencinin çözümüne daha fazla zaman ayırabilir. Danışman öğretmen denemeleri ve ödevleri izleyerek hangi konulara ağırlık verileceğini öğrenciyle birlikte seçer.' },
    ],
  },
  sirinevler: {
    scope: 'Ortaokul, lise, mezun ve açık lise',
    blocks: [
      { title: 'Ortaokul ve LGS birimi', text: 'Ortaokul derslerinin ve LGS hazırlığının yanında 4 ve 5. sınıflara matematik ve İngilizce programı sunulur. Bu gruplarda okul ödevlerine destek ve İngilizce konuşma pratiği de yer alır.' },
      { title: 'Baykuş Kütüphanesi', text: 'Öğrenciler ders dışındaki saatlerde kütüphanede çalışabilir. Lise, mezun ve açık lise gruplarında denemeler ve kişiye özel soru kitapları üniversiteye hazırlığı destekler.' },
    ],
  },
  sefakoy: {
    scope: '1–12. sınıf ve mezun',
    blocks: [
      { title: 'İlkokulda okul sonrası destek', text: '1–4. sınıf öğrencileri hafta içi beş gün öğretmen eşliğinde ödevlerine zaman ayırır. Okuma, yazma ve temel matematik çalışmalarıyla okulda öğrendiklerini pekiştirirler.' },
      { title: 'LGS’den YKS’ye', text: 'Ortaokuldan itibaren okul derslerine ve LGS’ye, lise ve mezun gruplarında YKS’ye yönelik çalışmalar yürütülür. 8. sınıf öğrencileri için VIP sınıf seçeneği bulunur.' },
    ],
  },
  halkali: {
    scope: '5–8. sınıf ve LGS hazırlığı',
    blocks: [
      { title: 'Ortaokula odaklanan şube', text: 'Hafta sonu derslerinde ele alınan konular hafta içindeki etütlerde yeniden çalışılır. Öğrenci, okul yazılısına hazırlanırken ya da bir problemi çözerken takıldığı yeri öğretmenine sorabilir.' },
      { title: 'LGS denemeleri', text: '8. sınıf grubunda haftalık denemelerin sonuçları ders ve kazanım bazında değerlendirilir. Öğrenci ve rehber öğretmen, bir sonraki hafta hangi soru türlerine döneceklerine karar verir.' },
    ],
  },
  mimaroba: {
    scope: '6–12. sınıf, mezun ve açık lise',
    blocks: [
      { title: 'Sınıf ve program seçenekleri', text: 'Ortaokul ve lise öğrencileri için ders desteği ve sınav hazırlığı sunulur. 8. sınıf, 12. sınıf ve mezun gruplarında VIP seçenekleri bulunur. Açık lise öğrencileri kendilerine ayrılan programı takip eder.' },
      { title: 'Haftalık eğitim koçluğu', text: 'Öğrenci koçuyla buluşup denemelerini ve çalışma düzenini gözden geçirir. Birlikte ulaşılabilir bir haftalık plan hazırlar ve sonraki görüşmede hangi hedefleri tamamladığını değerlendirir.' },
    ],
  },
}

/* Katalog s.40 — Velilerin sık sorduğu sorular */
export const PARENT_FAQ = [
  {
    q: 'Ders günleri nasıl seçiliyor?',
    a: 'Haftalık ders ve etüt günleri şubeye ve sınıf düzeyine göre değişir. İlk görüşmede öğrencinin okul saatlerini ve hazırlık hedefini birlikte ele alır, katılabileceği programın gün ve saatlerini paylaşırız.',
  },
  {
    q: 'Sınıf seçimi nasıl yapılıyor?',
    a: 'Öğrencinin ilk değerlendirmesi ve tanışma görüşmesi sınıf seçimine yön verir. Standart ve VIP grupların hangi sınıflarda açıldığını, program sayfalarından ya da doğrudan şubeden öğrenebilirsiniz.',
  },
]

/* Katalog s.41 — Ön kayıt ve ilk görüşme */
export const ENROLL_STEPS = {
  lead: 'Size yakın şubeyi arayabilir veya internet sitemizdeki ön kayıt formundan görüşme talep edebilirsiniz.',
  items: [
    { title: 'Tanışma ve değerlendirme', text: 'Eğitim danışmanımız öğrencinin sınıfını, hedeflerini ve haftalık düzenini sizinle görüşür. Seviye belirleme çalışması ve öğrenci tanıma formu, hangi konulara ve nasıl bir desteğe ihtiyaç duyduğunu anlamamıza yardımcı olur.' },
    { title: 'Program ve kesin kayıt', text: 'Öğrenciye uygun sınıf, ders düzeni ve program kapsamı aileyle paylaşılır. Seçenekleri eğitim danışmanımızla birlikte değerlendirdikten sonra kesin kaydı tamamlayabilirsiniz.' },
  ],
}

/* Katalog s.6–11 — Yıldız Başarı Modeli: aşama başlıkları ve sınıftan örnekler */
export const MODEL_PHASES = [
  { title: 'Öğrenciyi Tanımak', steps: ['focus', 'analiz'], lead: 'İlk dersin nereden başlayacağını belirlerken öğrencinin bildiklerini, merak ettiklerini ve çalışma alışkanlıklarını birlikte ele alırız.' },
  { title: 'Dikkat ve Ölçme', steps: ['dikkat', '360'], lead: 'Soruyu okumaktan süreyi kullanmaya, farklı kaynaklardan bilgiyi başka biçimde okumaya kadar her açıdan çalışırız.' },
  { title: 'Yıllık Plan ve Kişisel Tekrar', steps: ['full', 'total'], lead: 'Derste başlayan çalışmayı etüt, soru çözümü ve denemeyle sürdürür, tekrar konularını öğrencinin ihtiyacına göre seçeriz.' },
  { title: 'Üniversite ve Bölüm Seçimi', steps: ['university', 'global'], lead: 'Tercih görüşmelerinde öğrencimizin sevdiği derslerden, ilgilendiği işlerden ve gelecekte nasıl bir ortamda çalışmak istediğinden yola çıkarız.' },
]

export const MODEL_PRACTICE = {
  focus: [{ title: 'Sınıfta', text: 'Yıldız Hazır Bulunuşluk Sınavı, öğrencimizin hangi konularda rahat ilerlediğini ve nerede desteğe ihtiyaç duyduğunu gösterir. Öğretmenlerimiz bu bilgiyi sınıfı belirlerken ve ilk haftalarda hangi konulara zaman ayıracaklarını planlarken kullanır.' }],
  analiz: [{ title: 'Sınıfta', text: 'Öğrencimiz bir konuyu nasıl çalıştığını, zorlandığında ne yaptığını ve hangi dersleri merak ettiğini anlatır. Danışman öğretmeni ile rehberlik ekibimiz bu görüşmelerden ve ders gözlemlerinden yararlanarak ona uygun çalışma yolları önerir.' }],
  dikkat: [
    { title: 'Soruyu okumak', text: 'Yıldız Dikkat çalışmalarında öğrencimiz, soruda verilen bilgileri ve kendisinden isteneni kendi cümleleriyle söyler. Örneğin “en az” ifadesini okuduğunda sınırdaki değerin de cevaba girdiğini bir sayı doğrusu üzerinde gösterebilir.' },
    { title: 'Süreyi kullanmak', text: 'Bir denemenin ardından öğrencimiz hangi soruda uzun süre kaldığını ve hangi soruya dönmek istediğini işaretler. Öğretmeniyle bir sonraki uygulama için küçük bir karar alır. İşlemini bitirince birimi kontrol etmek bunlardan biridir.' },
  ],
  360: [
    { title: 'Farklı kaynaklarla çalışmak', text: 'Yıldız 360 kapsamında kurum yayınlarımızın yanı sıra farklı yayınevlerinin sorularını kullanırız. Öğrencimiz, bir konuda karşısına çıkan değişik soru biçimlerini tanır ve alıştığı çözüm yolunu yeni bir soruda dener.' },
    { title: 'Bilgiyi başka biçimde okumak', text: 'Bir haftanın sıcaklıkları önce tabloda, sonra çizgi grafiğinde verilebilir. Öğrencimiz en sıcak günü iki gösterimde de bulur. Cevabını açıklarken tablodaki sayının grafikte hangi noktaya karşılık geldiğini arkadaşlarına gösterir.' },
  ],
  full: [{ title: 'Sınıfta', text: 'Dersleri, etütleri, denemeleri ve rehberlik görüşmelerini yıllık planda bir araya getiririz. Öğrencimiz hafta içinde hangi konuya döneceğini bilir. Danışman öğretmenimiz planın nasıl ilerlediğini ve sırada hangi çalışma olduğunu aileyle paylaşır.' }],
  total: [{ title: 'Sınıfta', text: 'Öğrencimizin yıl boyunca yaptığı yanlışlardan ve yeniden çalışması gereken konulardan kişisel bir tekrar kaynağı hazırlarız. Mayıs ortasında aldığı Kazanım ve Yanlış Kitapçığı sayesinde sınava yaklaşırken hangi sorulara döneceğini kolayca bulur.' }],
  university: [{ title: 'Sınıfta', text: 'Bir bölümü tanımak için ders programını ve mezunlarının yaptığı işleri birlikte inceleriz. Öğrencimiz ilgisini çeken dersleri işaretler, bunların hangi mesleklerde karşılığı olduğunu araştırır. Ailesiyle seçeneklerini konuşurken kendi gerekçelerini anlatabilir.' }],
  global: [{ title: 'Sınıfta', text: 'Yurt dışında eğitim düşünen öğrencimizle önce okumak istediği alanı ve eğitim diline ilişkin beklentilerini konuşuruz. Ardından akademik hazırlığına ve hedeflerine uygun ülke, üniversite ve bölüm seçeneklerini birlikte değerlendiririz.' }],
}

/* Katalog s.11 — Öğretmenlerimiz */
export const TEACHERS = {
  lead: 'Bir öğrencinin çözümünü nasıl anlattığı, öğretmenimize bir sonraki derste nereden devam edeceğini gösterir.',
  feedback: {
    title: 'Sınıfta Geri Bildirim',
    text: 'Öğretmenimiz bir soruda güçlük yaşayan öğrenciden izlediği yolu anlatmasını ister. Öğrenci bazen yalnızca bir kelimeyi yeniden okuyarak, bazen çizimini değiştirerek çözümüne devam eder. Ardından benzer bir soruda bu yolu kendisi dener.',
  },
  mega: {
    title: 'Yıldız Mega Günü',
    text: 'Her ayın 1’inde ve 15’inde öğretmen ve yöneticilerimiz uzman eğitimcilerle bir araya gelir. Bu buluşmalarda ders anlatımını, ölçme ve değerlendirmeyi, öğrenciye rehberlik ederken kullandığımız yöntemleri ele alır, sınıftan örnekler üzerine konuşuruz.',
  },
}
