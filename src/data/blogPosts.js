/** Blog yazılarının gövdeleri. Blok türleri: h2, h3, p, ul, ol, table, tip. p/ul/ol/tip metinlerinde [bağlantı metni](/yol) sözdizimi ve **kalın** desteklenir. */
export const POST_BODIES = {
  'lgs-hazirlik-rehberi': [
    {
      p: 'LGS hazırlık süreci çoğu aile için 8. sınıfın ilk haftalarında gündeme gelir; oysa sınavda 7. sınıf kazanımları da yer aldığı için hazırlık aslında daha önce başlar. Bu rehberde LGS’nin yapısını, Eylül’den Haziran’a aylık planı, örnek bir haftalık LGS çalışma programını, deneme ve net analizi yöntemlerini ve velinin bu süreçteki rolünü adım adım anlatıyoruz.',
    },
    {
      p: 'Amacımız, öğrencinin yılı panikle değil bir planla geçirmesi. Aşağıdaki öneriler, sınav hazırlığı alanındaki öğretmenlik birikimimizden ve sınıfta en sık karşılaştığımız sorulardan derlendi.',
    },
    { h2: 'LGS nedir, sınav nasıl yapılıyor?' },
    {
      p: 'Liselere Geçiş Sistemi (LGS) kapsamındaki merkezî sınav, her yıl Haziran ayında Millî Eğitim Bakanlığı (MEB) tarafından yapılır. Sınav sözel ve sayısal olmak üzere iki oturumdan oluşur ve toplam 90 soru içerir.',
    },
    {
      table: {
        head: ['Oturum', 'Ders', 'Soru sayısı'],
        rows: [
          ['Sözel bölüm', 'Türkçe', '20'],
          ['Sözel bölüm', 'T.C. İnkılap Tarihi ve Atatürkçülük', '10'],
          ['Sözel bölüm', 'Din Kültürü ve Ahlak Bilgisi', '10'],
          ['Sözel bölüm', 'Yabancı Dil', '10'],
          ['Sayısal bölüm', 'Matematik', '20'],
          ['Sayısal bölüm', 'Fen Bilimleri', '20'],
          ['Toplam', '', '90'],
        ],
      },
    },
    {
      ul: [
        '**Yanlışlar doğruyu götürür:** Her 3 yanlış cevap 1 doğru cevabı siler. Bu nedenle tahminle işaretleme alışkanlığı denemelerde kontrol altına alınmalıdır.',
        '**Dersler eşit ağırlıkta değildir:** Türkçe, matematik ve fen bilimleri puan hesaplamasında daha yüksek ağırlığa sahiptir. Bu üç derste kazanılan her net, toplam puana daha fazla yansır.',
        '**Kapsam iki yılı içerir:** Sorular ağırlıklı olarak 8. sınıf kazanımlarından gelse de 7. sınıfta öğrenilen temel konular soruların altyapısını oluşturur.',
      ],
    },
    {
      tip: 'Sınav tarihi, başvuru takvimi ve kapsam açıklamaları her yıl MEB tarafından duyurulur. Planınızı yaparken yalnızca MEB’in resmî duyurularını esas alın.',
    },
    { h2: 'LGS hazırlığına ne zaman başlanmalı?' },
    {
      p: 'Kısa cevap: temel 7. sınıfta atılır, yoğun hazırlık 8. sınıfta yapılır. 7. sınıfta matematikteki oran-orantı, cebirsel ifadeler ve denklemler gibi konular ile fen bilimlerinin temel üniteleri sağlam öğrenilmezse 8. sınıfta hem yeni konuları hem eski eksikleri aynı anda kapatmak gerekir.',
    },
    { h3: '7. sınıfta yapılması gerekenler' },
    {
      ul: [
        'Okul derslerini düzenli takip etmek ve konu bitiminde kısa testlerle kendini ölçmek',
        'Her gün 20–30 dakika kitap okuyarak okuduğunu anlama ve hızlı okuma becerisini geliştirmek',
        'Matematikte işlem hatalarını azaltmak için düzenli soru çözmek',
        'Yılın ikinci yarısında ayda bir deneme çözerek sınav formatına alışmak',
        'Yaz tatilinde 7. sınıf konularının genel tekrarını yapmak',
      ],
    },
    { h2: 'Eylül’den Haziran’a aylık LGS çalışma programı' },
    {
      p: 'Aşağıdaki tablo, 8. sınıf öğrencisi için genel bir yol haritasıdır. Her öğrencinin başlangıç seviyesi farklı olduğundan bu planı kendi deneme sonuçlarınıza göre esnetmeniz gerekir.',
    },
    {
      table: {
        head: ['Ay', 'Ana odak', 'Deneme sıklığı'],
        rows: [
          ['Eylül', 'Başlangıç seviyesini ölçmek, 7. sınıf eksiklerini listelemek, günlük rutini kurmak', 'Ay başında 1 seviye denemesi'],
          ['Ekim', 'Okulla paralel konu çalışması, her konudan sonra konu testi', 'İki haftada 1'],
          ['Kasım', 'Konu çalışmasına devam, ilk hata defterini oluşturmak', 'İki haftada 1'],
          ['Aralık', 'Matematik ve fen ağırlıklı soru çözümü, sözel derslerde düzenli tekrar', 'İki haftada 1'],
          ['Ocak', 'Birinci dönem konularının genel tekrarı; yarıyıl tatilinde eksik kapatma', 'Haftada 1'],
          ['Şubat', 'İkinci dönem konularına başlangıç, karışık soru setleri', 'Haftada 1'],
          ['Mart', 'Yeni konular ile tekrarın dengelenmesi, süre tutarak test çözme', 'Haftada 1'],
          ['Nisan', 'Konuların büyük kısmının tamamlanması, zayıf konulara yoğunlaşma', 'Haftada 1–2'],
          ['Mayıs', 'Genel tekrar, hata defteri ve yanlış soruların yeniden çözümü', 'Haftada 2'],
          ['Haziran', 'Hafif tempo, uyku düzeni, sınav günü provası', 'Sınavdan önceki haftada en fazla 1'],
        ],
      },
    },
    {
      p: 'Planın en kritik noktası Ocak ayıdır. Yarıyıl tatili, birinci dönemde biriken eksikleri kapatmak için yılın en verimli zaman dilimidir; bu iki haftayı tamamen dinlenmeye ayırmak yerine yarı tempoda bir tekrar programı yapmak ikinci döneme rahat başlamayı sağlar.',
    },
    { h2: 'Haftalık LGS çalışma programı örneği' },
    {
      p: 'Okulu olan bir 8. sınıf öğrencisi için gerçekçi bir haftalık program, okul sonrası 2–3 saatlik odaklı çalışma ve hafta sonu daha uzun bloklardan oluşur. Aşağıdaki örnek, kursa gitmeyen bir öğrenci için kurgulanmıştır; kurs saatleri varsa bu bloklar kurs programına göre yeniden düzenlenmelidir.',
    },
    {
      table: {
        head: ['Gün', 'Birinci blok (45–50 dk)', 'İkinci blok (45–50 dk)', 'Kısa blok (25–30 dk)'],
        rows: [
          ['Pazartesi', 'Matematik konu tekrarı + test', 'Türkçe paragraf', 'İngilizce kelime'],
          ['Salı', 'Fen bilimleri konu + test', 'İnkılap Tarihi', 'Hata defteri'],
          ['Çarşamba', 'Matematik soru çözümü', 'Türkçe dil bilgisi', 'Din Kültürü'],
          ['Perşembe', 'Fen bilimleri soru çözümü', 'Türkçe paragraf', 'İngilizce okuma'],
          ['Cuma', 'Haftanın zayıf konusu', 'Kitap okuma', 'Serbest'],
          ['Cumartesi', 'Deneme sınavı (gerçek süreyle)', 'Deneme analizi', 'Yanlışların tekrar çözümü'],
          ['Pazar', 'Dinlenme ve sosyal etkinlik', 'Haftalık planın gözden geçirilmesi', '—'],
        ],
      },
    },
    {
      ul: [
        'Bloklar arasında 10 dakikalık mola verin; telefonu çalışma odasının dışında tutun.',
        'Her gün en az bir sayısal ve bir sözel ders çalışın; tek derse gün ayırmak unutmayı hızlandırır.',
        'Haftada bir tam gün dinlenme, uzun vadede verimi artırır.',
        'Programı her pazar akşamı o haftanın deneme sonucuna göre güncelleyin.',
      ],
    },
    { h2: 'Deneme sınavı stratejisi' },
    {
      p: 'Deneme sınavı bir ölçme aracıdır; sayısı tek başına başarı getirmez. Analiz edilmeyen bir deneme, yalnızca öğrencinin yorulmasına yol açar. Deneme gününü gerçek sınav gibi kurgulamak, Haziran’daki sınav anını tanıdık hâle getirir.',
    },
    {
      ol: [
        'Denemeyi sınavın yapıldığı saat dilimine yakın bir saatte, sessiz bir ortamda çözün.',
        'Süreyi tutun ve sözel ile sayısal oturumlar arasına kısa bir ara verin.',
        'Önce emin olduğunuz soruları çözün, zaman alan soruları işaretleyip sona bırakın.',
        'Optik form doldurmayı da çalışmaya dahil edin; kodlama hatası denemede fark edilmelidir.',
        'Denemeden sonra aynı gün ya da ertesi gün analiz yapın; sonucu yalnızca net sayısına bakarak değerlendirmeyin.',
      ],
    },
    { h3: 'Farklı yayınlardan deneme çözmek' },
    {
      p: 'Tek bir yayının denemelerine alışan öğrenci, farklı bir soru üslubuyla karşılaştığında zorlanabilir. Bu yüzden yıl boyunca farklı yayın gruplarının denemelerini dönüşümlü kullanmak gerçek seviyeyi daha doğru gösterir. [Yıldız Kurs Başarı Modeli](/basari-modeli)’ndeki Yıldız 360 adımı da tam olarak bu fikre dayanır.',
    },
    { h2: 'Net analizi: Deneme sonucunu nasıl okumalı?' },
    {
      p: 'Net analizi, bir yanlışın neden yapıldığını bulmaktır. Her yanlış ve boş soru için kısa bir not almak, sonraki haftanın çalışma programını belirler. Yanlışları genellikle dört gruba ayırmak işe yarar:',
    },
    {
      ul: [
        '**Bilgi eksiği:** Konu bilinmiyor veya yanlış öğrenilmiş. Çözüm: konu tekrarı ve konu testi.',
        '**Dikkat hatası:** Soru kökü yanlış okunmuş, “değildir” atlanmış, işlem hatası yapılmış. Çözüm: dikkat çalışmaları ve soru kökünü işaretleme alışkanlığı.',
        '**Süre sorunu:** Konu biliniyor ama soruya zaman kalmamış. Çözüm: süre tutarak test çözme ve soru atlama stratejisi.',
        '**Yorum güçlüğü:** Özellikle yeni nesil sorularda metin, tablo veya grafik doğru yorumlanamamış. Çözüm: okuma çalışmaları ve görsel veri içeren sorularla pratik.',
      ],
    },
    {
      p: 'Bu notları bir hata defterinde toplamak, Mayıs ayında öğrencinin elinde kendi yanlışlarından oluşan kişisel bir tekrar kaynağı bırakır. Son haftalarda bu defteri yeniden çözmek, genel bir tekrar kitabından çok daha verimlidir.',
    },
    {
      tip: 'Netlerin haftadan haftaya dalgalanması normaldir. Tek bir denemeye değil, son dört denemenin ortalamasına ve ders bazındaki eğilime bakın.',
    },
    {"h2": "Ders bazında LGS çalışma önerileri"},
    {"h3": "Türkçe"},
    {"p": "Türkçe sorularının büyük kısmı okuduğunu anlama ve yorumlama becerisine dayanır. Her gün belirli sayıda paragraf sorusu çözmek, düzenli kitap okumak ve yanlış yapılan paragraflarda doğru cevabı metinden kanıtla göstermek bu beceriyi geliştirir. Sözel mantık ve görsel yorum sorularına da haftada en az bir kez yer verin."},
    {"h3": "Matematik"},
    {"p": "Matematikte yeni nesil sorular, uzun bir metnin içinden gerekli bilgiyi çekip işleme dökmeyi gerektirir. Konuyu öğrendikten sonra önce temel sorularla işlem hızını, ardından metin ve tablo içeren sorularla yorum becerisini çalışın. Çözümü yanlış çıkan soruyu silmeden, hatanın başladığı adımı bulmaya çalışın."},
    {"h3": "Fen Bilimleri"},
    {"p": "Fen bilimlerinde deney düzenekleri, grafikler ve tablolar sıkça kullanılır. Konuyu ezberlemek yerine deneyde neyin değiştiğini, neyin sabit tutulduğunu ve sonucun neden öyle çıktığını açıklayabilmek gerekir. Her ünite sonunda kısa bir kavram haritası çıkarmak tekrarları hızlandırır."},
    {"h3": "İnkılap Tarihi, Din Kültürü ve Yabancı Dil"},
    {"p": "Bu üç ders 10’ar soruyla temsil edilir ve düzenli tekrarla net artışı en hızlı görülen derslerdendir. İnkılap Tarihi’nde olayları kronolojik bir zaman çizelgesinde toplamak, Din Kültürü’nde ünite özetlerini düzenli okumak, İngilizcede ise her gün kısa kelime tekrarı yapmak yeterli bir rutin oluşturur."},
    { h2: 'Motivasyon ve velinin rolü' },
    {
      p: 'LGS yılı, 13–14 yaşındaki bir çocuk için uzun bir maratondur. Velinin rolü öğretmenlik yapmak değil, düzeni ve sakinliği korumaktır. Evdeki atmosfer, öğrencinin sınav kaygısını doğrudan etkiler.',
    },
    {
      ul: [
        'Deneme sonuçlarını başka öğrencilerle kıyaslamayın; çocuğun kendi gelişimine odaklanın.',
        'Netler düştüğünde suçlamak yerine “Hangi konuda zorlandın?” diye sorun.',
        'Uyku, beslenme ve ekran süresi düzenini birlikte belirleyin.',
        'Küçük hedefler koyun ve ulaşıldığında fark ettiğinizi gösterin.',
        'Öğretmen ve rehberlik servisiyle düzenli iletişimde kalın; evde gördüğünüz değişiklikleri paylaşın.',
      ],
    },
    { h2: 'LGS kursu ne zaman fark yaratır?' },
    {
      p: 'Her öğrencinin kursa ihtiyacı yoktur. Ancak bazı durumlarda düzenli bir LGS kursu, evde kurulamayan yapıyı sağlar. Aşağıdaki işaretlerden birkaçı sizin için de geçerliyse kurs desteğini değerlendirmek mantıklı olabilir:',
    },
    {
      ul: [
        'Öğrenci evde düzenli çalışma rutini kurmakta zorlanıyor.',
        'Netler birkaç aydır aynı aralıkta kalıyor ve nedeni bulunamıyor.',
        'Deneme sonuçlarını konu ve kazanım bazında analiz edecek bir rehbere ihtiyaç var.',
        'Öğrenci akranlarıyla birlikte, sınıf ortamında daha verimli çalışıyor.',
      ],
    },
    {
      p: 'İstanbul’da LGS kursu arayan aileler için [Tarabya Yıldız Kurs şubelerinin tamamını](/kurslar) tek sayfada inceleyebilirsiniz. Yalnızca 5–8. sınıflara odaklanan [Halkalı’daki LGS kursumuz](/kurslar/halkali) haftalık LGS denemesi ve yapay zekâ destekli net analiziyle çalışır; [Sefaköy şubemiz](/kurslar/sefakoy) ise 8. Sınıf VIP programı ve haftalık denemelerle LGS hazırlığına destek verir. Kurs seçerken nelere dikkat etmeniz gerektiğini [LGS ve YKS kursu seçim rehberimizde](/blog/lgs-yks-kursu-secimi) ayrıntılı olarak ele aldık.',
    },
    { h2: 'Son düzlük: Mayıs ve Haziran' },
    {
      ul: [
        'Yeni konuya başlamayın; bilinen konuları pekiştirin.',
        'Hata defterini ve işaretlediğiniz soruları yeniden çözün.',
        'Deneme sayısını artırın ama her denemenin analizini kısaltmadan yapın.',
        'Sınavdan önceki hafta uyku saatini sınav sabahına göre ayarlayın.',
        'Sınav günü kimlik belgesi, kalem ve silgi gibi malzemeleri bir gün önceden hazırlayın.',
      ],
    },
    {
      p: 'LGS hazırlığında en büyük fark, düzenli ölçme ve ölçmenin sonucuna göre plan yapmaktan doğar. Çocuğunuzun mevcut seviyesini görmek ve ona uygun bir yol haritası oluşturmak isterseniz [iletişim sayfamızdan](/iletisim) bize ulaşabilir, size en yakın şubemizle bir ön görüşme planlayabilirsiniz.',
    },
  ],

  'yks-tyt-ayt-calisma-plani': [
    {
      p: 'YKS hazırlık süreci, iyi kurulmuş bir TYT AYT çalışma programı ile başlar. Konuları rastgele değil belirli bir sırayla çalışmak, deneme sınavlarını düzenli analiz etmek ve son aylarda doğru tempoyu tutturmak, aynı çalışma süresinden çok daha fazla verim almanızı sağlar. Bu yazıda 11. ve 12. sınıf öğrencileri ile mezunlar için 12 aylık bir YKS planını, alana göre AYT stratejisini ve deneme ritmini anlatıyoruz.',
    },
    { h2: 'YKS’nin yapısı: TYT, AYT ve YDT' },
    {
      p: 'Yükseköğretim Kurumları Sınavı (YKS), ÖSYM tarafından her yıl Haziran ayında yapılır ve üç oturumdan oluşur. TYT tüm adaylar için zorunludur; AYT ve YDT ise hedeflenen puan türüne göre seçilir.',
    },
    {
      table: {
        head: ['Oturum', 'Soru', 'Süre', 'İçerik'],
        rows: [
          ['TYT (Temel Yeterlilik Testi)', '120', '165 dk', 'Türkçe 40, Sosyal Bilimler 20, Temel Matematik 40, Fen Bilimleri 20'],
          ['AYT (Alan Yeterlilik Testleri)', '160', '180 dk', 'Türk Dili ve Edebiyatı-Sosyal Bilimler-1 40, Sosyal Bilimler-2 40, Matematik 40, Fen Bilimleri 40'],
          ['YDT (Yabancı Dil Testi)', '80', '120 dk', 'Dil puan türüyle öğrenci alan programlar için'],
        ],
      },
    },
    {
      ul: [
        '**Yanlışlar:** TYT, AYT ve YDT’de 4 yanlış 1 doğruyu götürür.',
        '**Puan türleri:** Sayısal (SAY), Eşit Ağırlık (EA), Sözel (SÖZ) ve Dil (DİL). Her puan türünde TYT puanı da hesaba katılır.',
        '**AYT’de seçim:** Aday, AYT’de yalnızca kendi puan türü için gereken testleri çözer.',
      ],
    },
    {
      tip: 'Sınav ve başvuru tarihleri her yıl ÖSYM tarafından ilan edilir. Takviminizi ÖSYM’nin resmî duyurularına göre kurun; tahminî tarihlerle plan yapmayın.',
    },
    { h2: 'Önce TYT: Temel neden önce gelir?' },
    {
      p: 'TYT, AYT’nin altyapısıdır. Temel matematikte problem çözme hızı oturmayan bir öğrenci AYT matematikte zorlanır; paragraf okuma hızı düşük olan öğrenci hem Türkçede hem sosyal bilimlerde süre sıkıntısı yaşar. Ayrıca TYT puanı tüm puan türlerinde hesaba katıldığı için ihmal edilebilecek bir oturum değildir.',
    },
    {
      ul: [
        'Türkçede her gün paragraf çözmek, okuma hızını ve yorum becerisini birlikte geliştirir.',
        'Temel matematikte sayılar, problemler ve temel geometri, AYT matematiğin yapı taşlarıdır.',
        'TYT fen ve sosyal soruları, 9. ve 10. sınıf konularından gelir; bu konular 11. sınıfta tekrar edilmelidir.',
        'TYT’de net artışı genellikle AYT’ye göre daha hızlı görülür; bu da motivasyonu korur.',
      ],
    },
    {"h2": "11. sınıfta YKS’ye nasıl başlanır?"},
    {"p": "11. sınıf, YKS hazırlığının en çok hafife alınan yılıdır. Oysa AYT konularının önemli bir kısmı bu yılın müfredatında yer alır ve 11. sınıfta sağlam öğrenilen her konu, 12. sınıfta tekrar dönemine daha fazla zaman bırakır."},
    {"ul": ["Okul derslerini, özellikle AYT ile örtüşen matematik ve alan derslerini düzenli takip edin.", "Haftada birkaç gün TYT paragraf ve temel matematik sorusu çözerek temeli canlı tutun.", "Yılın ikinci yarısında ayda bir TYT denemesi çözerek seviyenizi görün.", "Hedeflediğiniz puan türünü ve ilgi duyduğunuz bölümleri bu yıl içinde netleştirin."]},
    { h2: '12 aylık YKS çalışma planı' },
    {
      p: 'Aşağıdaki plan, 11. sınıfın sonundaki yaz tatilinden başlayıp 12. sınıfın sonundaki sınava kadar uzanır. Mezun öğrenciler aynı planı Temmuz’dan itibaren, kendi eksiklerine göre sıkıştırarak uygulayabilir.',
    },
    {
      table: {
        head: ['Dönem', 'TYT', 'AYT', 'Deneme'],
        rows: [
          ['Temmuz – Ağustos', '9–10. sınıf konularının tekrarı, günlük paragraf ve problem', 'Alanın temel konularına giriş', 'Ay sonunda 1 TYT seviye denemesi'],
          ['Eylül – Ekim', 'Eksik konuların kapatılması', 'Okulla paralel 11–12. sınıf konuları', 'İki haftada 1 TYT'],
          ['Kasım – Aralık', 'Haftalık TYT tekrar bloğu', 'AYT konu çalışmasında yoğunlaşma', 'Haftada 1 TYT, ayda 1 AYT'],
          ['Ocak – Şubat', 'TYT genel tekrarı (yarıyıl)', 'Birinci dönem AYT konularının tekrarı', 'Haftada 1 TYT, iki haftada 1 AYT'],
          ['Mart – Nisan', 'Hız ve süre çalışması', 'Kalan AYT konularının tamamlanması', 'Haftada 1 TYT, haftada 1 AYT'],
          ['Mayıs', 'Hata defteri ve karışık testler', 'Zayıf konulara odaklı tekrar', 'Haftada 2–3 deneme'],
          ['Haziran', 'Hafif tempo, kısa tekrarlar', 'Formül ve özet tekrarları', 'Sınav öncesi haftada en fazla 1'],
        ],
      },
    },
    {
      p: 'Bu planda kritik eşik Mart ayıdır. AYT konularının Nisan sonuna kadar en az bir kez bitmiş olması, Mayıs ayının tamamen tekrar ve denemeye ayrılmasını sağlar.',
    },
    { h2: 'Alanına göre AYT stratejisi' },
    { h3: 'Sayısal (SAY)' },
    {
      p: 'AYT matematik ve fen bilimleri (fizik, kimya, biyoloji) bu puan türünün omurgasıdır. Matematikte fonksiyonlar, türev ve integral gibi konular birbirine bağlı olduğundan sıralı ilerlemek gerekir. Fen bilimlerinde her ders için haftalık sabit bir gün ayırmak, üç dersin birden geri kalmasını önler.',
    },
    { h3: 'Eşit Ağırlık (EA)' },
    {
      p: 'EA’da AYT matematik ile Türk Dili ve Edebiyatı-Sosyal Bilimler-1 testi birlikte değerlendirilir. Matematik çalışması sayısal öğrencisininkine yakın tempoda yürütülmeli; edebiyat, tarih-1 ve coğrafya-1 ise düzenli tekrar gerektiren ezber ağırlıklı konular olduğu için yıla yayılmalıdır.',
    },
    { h3: 'Sözel (SÖZ)' },
    {
      p: 'Sözel öğrenciler AYT’de Türk Dili ve Edebiyatı-Sosyal Bilimler-1 ve Sosyal Bilimler-2 testlerini çözer. Tarih, coğrafya, felsefe grubu ve din kültürü konuları için kronolojik özet tabloları ve haritalı çalışma, bilgiyi kalıcı hâle getirir. Sözel öğrencinin en büyük riski TYT matematiği ihmal etmektir.',
    },
    { h3: 'Dil (DİL)' },
    {
      p: 'Dil puanıyla öğrenci alan programları hedefleyenler için YDT belirleyicidir. Kelime bilgisi, okuduğunu anlama ve çeviri soruları üzerine düzenli çalışma yapılmalı, TYT ise yine ihmal edilmemelidir.',
    },
    { h2: 'Haftalık çalışma düzeni' },
    {
      p: 'Okula giden bir 12. sınıf öğrencisi için örnek bir haftalık düzen aşağıdadır. Mezun öğrenciler gündüz saatlerini de ekleyerek blok sayısını artırabilir.',
    },
    {
      table: {
        head: ['Gün', 'Akşam 1. blok', 'Akşam 2. blok', 'Kısa tekrar'],
        rows: [
          ['Pazartesi', 'AYT matematik', 'TYT paragraf', 'Kelime veya formül'],
          ['Salı', 'AYT alan dersi 1', 'TYT temel matematik', 'Hata defteri'],
          ['Çarşamba', 'AYT matematik', 'TYT fen veya sosyal', 'Paragraf'],
          ['Perşembe', 'AYT alan dersi 2', 'TYT temel matematik', 'Hata defteri'],
          ['Cuma', 'Haftanın zayıf konusu', 'TYT dil bilgisi', 'Serbest'],
          ['Cumartesi', 'TYT denemesi', 'Deneme analizi', 'Yanlışların tekrarı'],
          ['Pazar', 'AYT denemesi veya konu tekrarı', 'Haftalık değerlendirme', 'Dinlenme'],
        ],
      },
    },
    { h2: 'Deneme sıklığı ve analiz' },
    {
      p: 'YKS’de deneme sayısını artırmak kolaydır; zor olan her denemeyi öğretici hâle getirmektir. Genel bir kural olarak, bir denemenin analizine en az çözüm süresi kadar zaman ayırın.',
    },
    {
      ul: [
        '**Konu çalışması dönemi:** İki haftada bir TYT denemesi yeterlidir; asıl iş konu öğrenmektir.',
        '**İkinci dönem:** Haftada bir TYT ve iki haftada bir AYT denemesiyle ritim kazanın.',
        '**Son iki ay:** Haftada iki ila üç denemeye çıkın, her denemeden sonra yanlışları konu bazında listeleyin.',
        '**Yayın çeşitliliği:** Farklı yayın gruplarının denemelerini dönüşümlü kullanın.',
      ],
    },
    {
      p: 'Analizde yanlışları bilgi eksiği, dikkat hatası, süre sorunu ve yorum güçlüğü olarak ayırmak, bir sonraki haftanın planını netleştirir. Kurslarımızda bu analiz yapay zekâ destekli olarak konu ve kazanım bazında yapılır; yıl boyunca biriken yanlışlardan Mayıs ortasında öğrenciye özel bir tekrar kitapçığı hazırlanır. Bu süreci [Yıldız Kurs Başarı Modeli sayfasında](/basari-modeli) adım adım inceleyebilirsiniz.',
    },
    {"h2": "YKS hazırlığında sık yapılan hatalar"},
    {"p": "Plan ne kadar iyi olursa olsun, bazı alışkanlıklar çalışmanın verimini sessizce düşürür. Sınıfta en sık gördüğümüz hatalar şunlardır:"},
    {"ul": ["**Yalnızca sevilen derse çalışmak:** Netin zaten yüksek olduğu derse saat ayırmak rahatlatıcıdır ama puanı en çok artıracak olan zayıf derslerdir.", "**Konu anlatımını izleyip soru çözmemek:** Bir konuyu dinlemek onu öğrendiğiniz anlamına gelmez; öğrenme, soru çözerken pekişir.", "**Deneme çözüp analiz etmemek:** Analizi yapılmayan deneme, aynı hataların tekrar etmesine yol açar.", "**TYT’yi 12. sınıfın sonuna bırakmak:** TYT konuları unutulmaya en açık konulardır; düzenli tekrar gerektirir.", "**Uykudan çalmak:** Gece geç saatlere kadar çalışmak ertesi günün verimini düşürür ve sınav saatine uyumu zorlaştırır.", "**Kaynak değiştirip durmak:** Her hafta yeni bir kitaba başlamak yerine seçilen kaynakları bitirmek daha verimlidir."]},
    {"p": "Bu hataların çoğu, haftalık bir değerlendirme alışkanlığıyla fark edilir. Her pazar akşamı on beş dakikanızı geçen haftaya ayırın: Planın ne kadarı tamamlandı, hangi derste geride kaldınız, gelecek haftanın önceliği ne? Bu kısa değerlendirme, uzun bir yılda rotadan çıkmamanızı sağlar."},
    { h2: 'Mezun yılı: İkinci şansı doğru kullanmak' },
    {
      p: 'Mezun öğrencinin en büyük avantajı zamandır; en büyük riski de aynı zamanın yapılandırılmamış olmasıdır. Okul zili olmayan bir yılda günün planlanmaması, haftaların fark edilmeden geçmesine yol açabilir.',
    },
    {
      ul: [
        'Önceki yılın sonuç belgesini ve deneme geçmişini analiz ederek işe başlayın: Hangi testte, hangi konularda kayıp yaşandı?',
        'Günü okul saatlerine benzer bir düzende kurun; sabah belirli bir saatte çalışmaya başlayın.',
        'Evde değil, sessiz bir çalışma alanında çalışmak odaklanmayı kolaylaştırır.',
        'Sosyal hayatı tamamen kesmeyin; haftada bir gün dinlenmek sürdürülebilirliği artırır.',
        'Hedef bölümü ve gereken puan aralığını yılın başında belirleyin, motivasyonu bu hedefe bağlayın.',
      ],
    },
    {
      p: 'Mezun kursu arayan öğrenciler için [Şirinevler şubemizde](/kurslar/sirinevler) Mezun ve Mezun VIP programlarının yanında haftanın her günü açık Baykuş Kütüphanesi bulunur. Büyükçekmece ve çevresindeki öğrenciler için [Mimaroba şubemiz](/kurslar/mimaroba) Mezun VIP sınıfları ve eğitim koçluğuyla hizmet verir.',
    },
    { h2: 'YKS kursu seçerken nelere bakmalı?' },
    {
      p: 'YKS kursu seçerken sınıf mevcudu, deneme analizinin nasıl yapıldığı, öğrenciye atanan danışman ve veliyle iletişim sıklığı en çok fark yaratan başlıklardır. Boğaz hattında yaşayan öğrenciler için [Tarabya’daki YKS ve LGS kursumuz](/kurslar/tarabya) 10, 11, 12. sınıf ve mezun programlarını bireysel danışman öğretmen ve yapay zekâ destekli sınav analiziyle sunar. Tüm şubeleri ve kurs seçiminde sorulacak soruları [LGS ve YKS kursu seçim rehberimizde](/blog/lgs-yks-kursu-secimi) bir arada bulabilirsiniz.',
    },
    { h2: 'Sınavdan sonra: Tercih dönemi' },
    {
      p: 'YKS’nin son aşaması sınav değil tercihtir. Puanın doğru bölüme dönüşmesi için tercih listesi; ilgi alanları, meslek koşulları, üniversitenin konumu ve önceki yılların taban sıralamaları birlikte değerlendirilerek hazırlanmalıdır. Sınav sonuçları açıklanmadan önce aday bölüm listesini oluşturmak, tercih döneminin kısa süresinde aceleyle karar vermeyi önler.',
    },
    {
      ul: [
        'İlgi ve yetenek alanlarınızı tercih döneminden önce netleştirin.',
        'Hedef bölümlerin derslerini ve mezuniyet sonrası çalışma alanlarını araştırın.',
        'Tercih listesini yalnızca puana göre değil, sıralamaya göre kurun.',
        'Listenizi bir rehber öğretmen veya tercih danışmanıyla birlikte gözden geçirin.',
      ],
    },
    {
      p: 'Kurslarımızdaki Yıldız University adımı, tercih sürecinde öğrenci ve aileye birebir mesleki rehberlik sunar. YKS hazırlık planınızı birlikte oluşturmak veya size uygun programı öğrenmek için [iletişim sayfamızdan](/iletisim) ön kayıt formunu doldurabilir ya da size en yakın şubemizi arayabilirsiniz.',
    },
  ],

  'lgs-yks-kursu-secimi': [
    {
      p: 'LGS ve YKS kursu seçimi, bir sınav yılının nasıl geçeceğini büyük ölçüde belirler. Yanlış seçilen bir kurs öğrencinin hem zamanını hem motivasyonunu tüketebilir; doğru kurs ise evde kurulamayan düzeni, ölçmeyi ve takibi sağlar. Bu rehberde kurs veya dershane seçerken sorulması gereken soruları sıraladık; ardından İstanbul’daki Tarabya Yıldız Kurs şubelerini bölge bölge tanıttık.',
    },
    { h2: 'Dershane mi, kurs mu?' },
    {
      p: 'Günlük dilde hâlâ “dershane” diye aranan kurumlar, bugün çoğunlukla özel öğretim kursu olarak hizmet verir. Veli açısından önemli olan kurumun adı değil; programın içeriği, sınıf yapısı, ölçme sistemi ve öğrencinin nasıl takip edildiğidir. Aşağıdaki sorular, hangi kurumu değerlendirirseniz değerlendirin işinize yarayacak.',
    },
    { h2: 'Kurs seçerken sorulması gereken 10 soru' },
    {
      ol: [
        'Kayıttan önce öğrencinin seviyesi ölçülüyor mu, sınıflar seviyeye göre mi oluşturuluyor?',
        'Sınıflar kaç kişilik, VIP veya küçük grup seçeneği var mı?',
        'Haftalık ders saati ne kadar, dersler hangi günlerde yapılıyor?',
        'Deneme sınavları ne sıklıkla yapılıyor ve farklı yayınlardan mı seçiliyor?',
        'Deneme sonuçları konu ve kazanım bazında analiz ediliyor mu, bu analiz öğrenciye nasıl yansıyor?',
        'Her öğrenciye bir danışman öğretmen atanıyor mu?',
        'Veliye ne sıklıkla ve hangi yollarla bilgi veriliyor?',
        'Rehberlik ve psikolojik danışmanlık desteği var mı?',
        'Ders dışında etüt, soru çözüm saati veya çalışma alanı sunuluyor mu?',
        'Kursa ulaşım ne kadar sürüyor, öğrencinin okul saatleriyle uyumlu mu?',
      ],
    },
    { h3: 'Ölçme ve deneme analizi' },
    {
      p: 'Bir kursun kalitesini en iyi gösteren şey, deneme sonucunun ardından ne olduğudur. Sonuç yalnızca bir net tablosu olarak mı veriliyor, yoksa öğrencinin hangi kazanımda neden hata yaptığı tespit edilip bir sonraki haftanın programına mı yansıtılıyor? Bu soruya verilen somut cevap, kurumun çalışma biçimi hakkında çok şey söyler.',
    },
    { h3: 'Sınıf mevcudu ve bireysel ilgi' },
    {
      p: 'Kalabalık sınıflarda soru sormaya çekinen öğrenci kolayca geride kalabilir. Seviyeye göre oluşturulmuş homojen sınıflar ve küçük gruplu VIP seçenekler, öğretmenin öğrenciyi tanımasını kolaylaştırır.',
    },
    { h3: 'Rehberlik ve veli iletişimi' },
    {
      p: 'Sınav yılı yalnızca akademik değil, duygusal olarak da yorucudur. Düzenli bireysel görüşmeler, motivasyon ve sınav kaygısı çalışmaları ile veliyle planlı iletişim, sürecin sağlıklı ilerlemesini sağlar.',
    },
    { h3: 'Ulaşım ve zaman' },
    {
      p: 'Haftada birkaç kez gidilecek bir kursa ulaşım süresi, öğrencinin çalışma süresinden doğrudan düşer. Evinize veya okulunuza yakın bir şube, uzun vadede ciddi bir zaman kazancı demektir.',
    },
    {"p": "Ulaşımın yanında ders saatlerinin okul programıyla uyumu da önemlidir. Hafta içi akşam derslerine yetişmek için okuldan aceleyle çıkan, hafta sonunu tamamen kursta geçiren bir öğrencinin dinlenmeye ve kendi başına çalışmaya zamanı kalmayabilir. Haftalık programı kayıttan önce isteyin ve öğrencinin kendi çalışma saatlerini de bu programa yerleştirip yerleştiremeyeceğini birlikte değerlendirin."},
    {
      tip: 'Başarı iddialarını dinlerken “Bunu nasıl ölçüyorsunuz?” diye sormaktan çekinmeyin. Kurumun ölçme ve takip sistemini somut olarak anlatabilmesi, genel vaatlerden daha güvenilir bir göstergedir.',
    },
    {"h2": "Sınıf düzeyine göre doğru program"},
    {"p": "Kurs ihtiyacı her yaşta farklıdır. Programı seçerken öğrencinin bulunduğu kademeyi ve o kademenin önceliğini göz önünde bulundurmak gerekir:"},
    {"ul": ["**İlkokul (1–4. sınıf):** Amaç sınav değil, okuma, yazma, temel matematik ve ödev alışkanlığıdır.", "**5–7. sınıf:** Okul derslerine destek ve LGS’nin temelini oluşturacak konuların sağlam öğrenilmesi öne çıkar.", "**8. sınıf:** Yoğun LGS hazırlığı, düzenli deneme ve net analizi yılın merkezindedir.", "**9–11. sınıf:** Okul başarısını korurken TYT temelini erken atmak, 12. sınıfın yükünü hafifletir.", "**12. sınıf ve mezun:** TYT ve AYT’nin birlikte planlandığı, deneme sıklığının arttığı tam bir YKS programı gerekir.", "**Açık lise:** Okul düzeni olmayan öğrenci için ders saatleri ve çalışma alanı sunan yapılandırılmış bir program önemlidir."]},
    {"h2": "Kurs seçiminde sık yapılan hatalar"},
    {"ul": ["Yalnızca arkadaşının gittiği kursu seçmek; her öğrencinin seviyesi ve ihtiyacı farklıdır.", "Kursu sadece ücrete göre karşılaştırmak; ders saati, deneme sayısı ve takip sistemi aynı değilse karşılaştırma yanıltıcıdır.", "Seviye ölçümü yapılmadan sınıfa yerleşmek; yanlış seviyedeki sınıf öğrenciyi ya sıkar ya da geride bırakır.", "Ulaşım süresini hesaba katmamak; uzun yolculuklar haftalık çalışma süresinden ciddi bir pay alır.", "Kayıttan sonra süreci takip etmemek; danışman öğretmenle düzenli görüşmeler velinin de sorumluluğudur."]},
    { h2: 'Bölgelere göre Tarabya Yıldız Kurs şubeleri' },
    {
      p: 'Yıldız Eğitim Kurumları, yarım asırlık eğitim birikimini İstanbul’un Avrupa Yakası’ndaki beş kurs şubesinde sürdürüyor. Her şubenin odaklandığı sınav ve sınıf düzeyleri farklıdır; aşağıdaki tablo hızlı bir karşılaştırma sunar.',
    },
    {
      table: {
        head: ['Şube', 'İlçe', 'Odak', 'Sınıf düzeyi'],
        rows: [
          ['Tarabya', 'Sarıyer', 'LGS & YKS', '5 – 12. Sınıf · Mezun'],
          ['Şirinevler', 'Bahçelievler', 'YKS & LGS', '5 – 12. Sınıf · Mezun · Açık Lise'],
          ['Sefaköy', 'Küçükçekmece', 'LGS & YKS', '1 – 12. Sınıf · Mezun'],
          ['Halkalı', 'Küçükçekmece', 'LGS', '5 – 8. Sınıf'],
          ['Mimaroba', 'Büyükçekmece', 'YKS & LGS', '6 – 12. Sınıf · Mezun · Açık Lise'],
        ],
      },
    },
    { h3: 'Tarabya – Sarıyer: Boğaz hattında LGS ve YKS kursu' },
    {
      p: 'Tarabya şubemiz, Tarabya Yıldız Schools ile aynı semtte, Ferahevler’de yer alır. 6, 7 ve 8. sınıf ile 8. Sınıf VIP programları LGS’ye; 10, 11, 12. sınıf ve mezun programları YKS’ye yöneliktir. Deneme Kulübü ve özel ders seçenekleri de bulunur.',
    },
    {
      ul: [
        'VIP sınıflar 6–10 öğrenci',
        'Hafta sonu günde 4–6 ders',
        'Yapay zekâ destekli sınav analizi',
        'Bireysel danışman öğretmen',
        'Adres: Ferahevler, Aydın Sokak No:13, 34457 Sarıyer / İstanbul',
      ],
    },
    {
      p: 'Program ayrıntıları ve iletişim bilgileri için [Tarabya Yıldız Kurs Tarabya sayfasını](/kurslar/tarabya) inceleyebilirsiniz.',
    },
    { h3: 'Şirinevler – Bahçelievler: YKS ağırlıklı kurs ve ayrı LGS birimi' },
    {
      p: 'Şirinevler şubemiz YKS hazırlığına odaklanır; 9, 10, 11, 12. sınıf, 12. Sınıf VIP, Mezun ve Mezun VIP programları sunar. 5–8. sınıflar için ayrı bir LGS birimi ve açık lise programı da bulunur. Bahçelievler ve çevresinde YKS kursu arayan öğrenciler için kişiye özel kitap uygulaması ve Baykuş Kütüphanesi öne çıkan özelliklerdir.',
    },
    {
      ul: [
        'Kişiye özel kitap',
        'Baykuş Kütüphanesi',
        'Ayrı LGS birimi',
        'Birebir öğrenci takibi',
        'Adres: Hürriyet Mah., Mahmutbey Cad. No:5 – 5A, Bahçelievler / İstanbul',
      ],
    },
    {
      p: 'Ayrıntılar için [Şirinevler YKS ve LGS kursu sayfamıza](/kurslar/sirinevler) göz atabilirsiniz.',
    },
    { h3: 'Sefaköy – Küçükçekmece: İlkokuldan mezuniyete tek çatı' },
    {
      p: 'Sefaköy şubemiz, 1–4. sınıflar için ilkokul grubu bulunan tek şubemizdir. İlkokul öğrencileri okuldan sonra okuma, yazma ve temel matematik üzerine çalışır. 5, 6, 7, 8. sınıf ve 8. Sınıf VIP programları LGS’ye; 9–12. sınıf ve mezun programları YKS’ye hazırlık sunar.',
    },
    {
      ul: [
        'İlkokul grubu (1–4. sınıf)',
        '8. Sınıf VIP',
        'Haftalık deneme',
        'Rehberlik ve psikolojik danışmanlık',
        'Adres: Kartaltepe Mah. Halkalı Cad. 2. Orkide Sok. No:2, Küçükçekmece / İstanbul',
      ],
    },
    {
      p: 'Sefaköy’de kurs arayan aileler [Sefaköy şubesi sayfasından](/kurslar/sefakoy) tüm programları inceleyebilir.',
    },
    { h3: 'Halkalı – Küçükçekmece: LGS’ye odaklı butik şube' },
    {
      p: 'Halkalı şubemiz yalnızca 5–8. sınıf öğrencilerine hizmet veren, LGS odaklı butik bir yapıdır. 5, 6, 7. sınıf ve 8. sınıf & LGS programlarının yanında Deneme Kulübü ve özel ders seçenekleri bulunur. Halkalı’da LGS kursu arayan aileler için haftalık deneme ve net analizi, şubenin çalışma düzeninin merkezindedir.',
    },
    {
      ul: [
        'Hafta sonu +16 ders saati',
        'Haftalık LGS denemesi',
        'Yapay zekâ ile net analizi',
        'Bireysel rehberlik',
        'Adres: Halkalı Merkez, Fatih Cad. No:18 Kat:2, 34303 Küçükçekmece / İstanbul',
      ],
    },
    {
      p: 'Program ayrıntıları için [Halkalı LGS kursu sayfamızı](/kurslar/halkali) ziyaret edebilirsiniz.',
    },
    { h3: 'Mimaroba – Büyükçekmece: VIP sınıflar ve eğitim koçluğu' },
    {
      p: 'Mimaroba şubemiz Büyükçekmece’de, Mustafa Kemal Bulvarı üzerindedir. 6, 7, 8. sınıf ve 8. Sınıf VIP programları LGS’ye; 10, 11, 12. sınıf, 12. Sınıf VIP, Mezun ve Mezun VIP programları YKS’ye yöneliktir. Açık lise programı da bulunur. Büyükçekmece’de YKS kursu arayan öğrenciler için VIP sınıflar ve eğitim koçluğu öne çıkar.',
    },
    {
      ul: [
        'VIP sınıflar',
        'Eğitim koçluğu',
        'Psikolojik danışmanlık',
        'Yapay zekâ destekli model',
        'Adres: Sinanoba Mah., Mustafa Kemal Bulvarı, Melek Plaza No:52/1, Büyükçekmece / İstanbul',
      ],
    },
    {
      p: 'Ayrıntılar için [Mimaroba YKS ve LGS kursu sayfasına](/kurslar/mimaroba) göz atabilirsiniz.',
    },
    { h2: 'Tüm şubelerde ortak çalışma modeli' },
    {
      p: 'Şubelerin odakları farklı olsa da çalışma modeli ortaktır. Her öğrenci yıl boyunca aynı sistemin içinde ilerler:',
    },
    {
      ul: [
        '**Bireysel danışman öğretmen:** Her öğrenciye bir danışman öğretmen atanır ve veliyle düzenli iletişim kurulur.',
        '**Yapay zekâ destekli analiz:** Deneme sonuçları konu ve kazanım bazında analiz edilir, eksikler hedeflenir.',
        '**Deneme Kulübü:** Gerçek sınav koşullarında denemeler ve net takibi yapılır.',
        '**VIP sınıflar:** Küçük gruplu, akıllı tahtalı sınıflar ve birebir ders desteği sunulur.',
        '**Rehberlik ve psikolojik destek:** Stres ve kaygı yönetimi ile bireysel çalışma programları hazırlanır.',
        '**Etüt ve soru çözüm:** Hafta içi ek dersler ve soru çözüm saatleri düzenlenir.',
      ],
    },
    {
      p: 'Bu modelin sekiz adımını, Hazır Bulunuşluk Sınavı’ndan tercih danışmanlığına kadar [Yıldız Kurs Başarı Modeli](/basari-modeli) sayfasında ayrıntılı olarak anlattık. Şubelerin tamamını tek ekranda karşılaştırmak için [kurslar sayfasını](/kurslar) kullanabilirsiniz.',
    },
    {"h2": "Deneme Kulübü ve özel ders: Ek destek kimler için?"},
    {"p": "Her öğrencinin tam kapsamlı bir kurs programına ihtiyacı olmayabilir. Okul derslerinde sorun yaşamayan ama sınav pratiğine ihtiyaç duyan öğrenciler için Deneme Kulübü, gerçek sınav koşullarında düzenli deneme ve net takibi sunar. Belirli bir derste veya konuda zorlanan öğrenciler için ise özel ders, eksiği hedefli biçimde kapatmanın yolu olabilir. Deneme Kulübü ve özel ders seçenekleri şubelerimizin çoğunda bulunur; hangi şubede hangi seçeneğin olduğunu şube sayfalarından kontrol edebilirsiniz."},
    { h2: 'Kayıt süreci nasıl işler?' },
    {
      ol: [
        '**Tanışma ve ön kayıt:** Formu doldurursunuz ya da size en yakın şubeyi ararsınız; eğitim danışmanımız öğrencinin hedeflerini sizinle konuşur.',
        '**Seviye belirleme sınavı:** Öğrencinin başlangıç noktası ölçülür; rehberlik birimi kişisel gelişim dosyasını oluşturur.',
        '**Sınıf ve kişisel program:** Seviyeye göre homojen sınıf ya da VIP sınıf belirlenir, danışman öğretmen haftalık çalışma programını hazırlar.',
        '**Ölçme, analiz ve paylaşım:** Yaprak test, tarama ve deneme sınavları analiz edilir; çalışmalar iki haftada bir veliyle paylaşılır.',
      ],
    },
    {
      p: 'Kursa başlamadan önce evde nasıl bir plan izlenebileceğini merak ediyorsanız [LGS hazırlık rehberimize](/blog/lgs-hazirlik-rehberi) ve [TYT AYT çalışma programı yazımıza](/blog/yks-tyt-ayt-calisma-plani) göz atabilirsiniz. Size en uygun şubeyi ve programı birlikte belirlemek için [iletişim sayfamızdan](/iletisim) ön kayıt formunu doldurmanız yeterli; eğitim danışmanımız sizi arayacaktır.',
    },
  ],

  'sariyer-ozel-okul-secimi': [
    {
      p: 'Sarıyer’de özel okul arayan aileler için seçenek az değil; ancak seçenek çoğaldıkça doğru kararı vermek zorlaşıyor. Tarabya, Yeniköy, Ferahevler ve çevresinde özel ilkokul veya ortaokul arıyorsanız, broşürlerdeki genel ifadelerin ötesine geçip somut sorular sormanız gerekir. Bu rehberde Sarıyer ve Tarabya’da özel okul seçerken dikkat edilmesi gereken başlıkları, TED AD’nin ne anlama geldiğini ve okul ziyaretinde sorabileceğiniz soruları bir araya getirdik.',
    },
    { h2: 'Özel okul seçimine nereden başlamalı?' },
    {
      p: 'Okulları karşılaştırmaya başlamadan önce ailenin kendi önceliklerini netleştirmesi, ziyaretleri çok daha verimli hâle getirir. Aşağıdaki sıralama bir başlangıç noktası olabilir:',
    },
    {
      ol: [
        '**Çocuğunuzu tanıyın:** Kalabalık ortamda mı yoksa küçük gruplarda mı daha rahat öğreniyor? Sanata, spora veya bilime ilgisi ne yönde?',
        '**Uzun vadeli hedefi belirleyin:** LGS ile nitelikli bir liseye geçiş mi, yurt dışında eğitim mi, yoksa her ikisine de açık bir yol mu?',
        '**Kademe sürekliliğini düşünün:** Okul öncesinden ortaokula kadar aynı kurumda kalmak, çocuğun uyum sürecini kolaylaştırır.',
        '**Ulaşımı hesaplayın:** Sarıyer’in sahil ve iç bölgeleri arasındaki trafik, günlük servis süresini belirgin şekilde etkiler.',
        '**Kısa liste oluşturun:** Üç dört okulu yerinde ziyaret etmek, onlarca okulu internetten incelemekten daha fazla bilgi verir.',
      ],
    },
    {"h2": "Özel okulda gerçekte neye yatırım yapıyorsunuz?"},
    {"p": "Özel okul kararı, ailenin uzun soluklu bir eğitim yatırımıdır. Bu yatırımın karşılığını değerlendirirken binanın büyüklüğünden çok, çocuğunuzun her gün karşılaşacağı üç şeye odaklanmak gerekir: sınıftaki öğretmen, sınıftaki öğrenci sayısı ve öğrencinin gelişiminin ne kadar yakından takip edildiği."},
    {"p": "Bu üç başlık güçlüyse kampüs, etkinlik ve dil programı bu temelin üzerine anlam kazanır. Zayıfsa en gösterişli tesisler bile çocuğun akademik ve sosyal gelişimine beklenen katkıyı sağlamayabilir. Aşağıdaki başlıklar, bu temeli değerlendirmenize yardımcı olacak."},
    { h2: 'Akademik kalite hangi göstergelerle anlaşılır?' },
    {
      p: 'Her okul “nitelikli eğitim” sunduğunu söyler. Bu ifadeyi somutlaştırmak için şu başlıklara bakmanızı öneririz:',
    },
    {
      ul: [
        '**Dış denetim ve akreditasyon:** Okulun eğitim süreçleri bağımsız bir kurum tarafından düzenli olarak denetleniyor mu?',
        '**Öğretmen seçimi:** Öğretmenler hangi aşamalardan geçerek işe alınıyor, mesleki gelişimleri nasıl destekleniyor?',
        '**Ölçme ve değerlendirme:** Öğrencinin gelişimi hangi araçlarla, ne sıklıkla ölçülüyor ve sonuçlar veliyle nasıl paylaşılıyor?',
        '**Sınıf mevcudu:** Bir sınıfta en fazla kaç öğrenci bulunuyor?',
        '**Rehberlik:** Her öğrenci için bireysel gelişim takibi yapılıyor mu?',
      ],
    },
    { h2: 'TED AD nedir, veliler için ne anlama gelir?' },
    {
      p: 'TED AD, Türk Eğitim Derneği’nin Akreditasyon ve Danışmanlık programıdır. Sarıyer’in Tarabya semtinde yer alan Tarabya Yıldız Schools bu program kapsamında faaliyet gösterir. Veliler açısından bunun anlamı; çocuklarının, Türk Eğitim Derneği’nin 98 yıllık köklü eğitim geleneğinin standartlarında, düzenli olarak denetlenen ve sürekli geliştirilen bir ortamda eğitim almasıdır.',
    },
    {
      ul: [
        '**Eğitim standartları:** Müfredat, pedagoji ve ölçme-değerlendirme TED okullarıyla birebir örtüşür.',
        '**İnsan kaynakları:** Öğretmen alımları dâhil tüm insan kaynakları süreçleri TED onayından geçer.',
        '**Periyodik denetim:** TED ekipleri Ankara’dan belirli aralıklarla sistematik denetim yapar.',
        '**Saha gözlemleri:** Öğretmenlerle birebir çalışma, sınıf içi gözlem ve özel eğitimler yapılır.',
        '**Sürdürülebilir kalite:** Geri bildirimler izlenir, gelişim sürekli takip edilir.',
      ],
    },
    { h3: 'TED AD süreci nasıl işler?' },
    {
      ol: [
        '**Durum analizi:** Okulun akademik, yönetsel ve finansal yapısı değerlendirilir.',
        '**Gelişim planı:** TED uzmanlarınca kuruma özel bir yol haritası çizilir.',
        '**Uygulama ve denetim:** Periyodik ziyaretler, gözlemler ve öğretmen eğitimleri yapılır.',
        '**Sürekli gelişim:** Kalite standartları sürdürülebilir şekilde korunur.',
      ],
    },
    {
      p: 'Tarabya Yıldız Schools’ta öğretmen adayları önce okulun çok aşamalı mülakatlarını tamamlar, ardından TED Ankara ile yapılan değerlendirme sürecine dahil edilir; yalnızca TED tarafından da onaylanan adaylar kadroya katılır.',
    },
    { h2: 'Sınıf mevcudu ve bireysel ilgi' },
    {
      p: 'Sınıf mevcudu, özellikle ilkokulda öğretmenin her öğrenciyi ne kadar tanıyabileceğini belirler. Tarabya Yıldız Schools’ta ilkokul sınıflarının mevcudu en fazla 18 öğrencidir. Tam Öğrenme Modeli kapsamında düzenli formatif taramalar yapılır ve öğrenme eksikleri bireysel etüt programlarıyla kapatılır. Okul ziyaretinde yalnızca sınıf mevcudunu değil, eksik tespit edildiğinde nasıl bir yol izlendiğini de sormanızı öneririz.',
    },
    { h2: 'Çift dilli eğitim ve İngilizce' },
    {
      p: 'Sarıyer’de özel okul arayan ailelerin en sık sorduğu konulardan biri İngilizce eğitimidir. Burada önemli olan haftalık ders saatinden çok, dilin okul gününe ne kadar doğal biçimde yerleştiğidir.',
    },
    {
      ul: [
        '**Okul öncesi:** Hafta içi 08:30 – 16:00 arasındaki günlük etkinliklerin yarısı İngilizce yürütülür.',
        '**Anaokulu ve ilkokul:** İletişim odaklı çift dilli model ve Communication English (CE) yaklaşımıyla dil, ezberlenen bir ders değil, iletişim aracı olarak kullanılır.',
        '**Bilingual Education Program:** Türkçe ve İngilizce, ana dili İngilizce öğretmenlerle tam gün, tematik bir ortamda.',
        '**Ortaokul:** İleri düzey İngilizce ile CEFR B1–B2 hedeflenir.',
      ],
    },
    {"h2": "Okul öncesi ve ilkokulda nelere bakmalı?"},
    {"p": "Okul öncesi ve ilkokul yılları, çocuğun okulla ilişkisinin şekillendiği dönemdir. Bu kademelerde akademik içerik kadar öğrenme ortamının çocuğun merakını ne ölçüde desteklediği de önemlidir."},
    {"p": "Tarabya Yıldız Schools’un okul öncesi kademesinde öğrenme ortamları Montessori, Reggio Emilia, High Scope ve Çoklu Zeka Kuramı’ndan beslenir; sanat ve mutfak atölyesi, doğa ve ekoloji, drama ve sahne sanatları ile bilim ve teknoloji çalışmaları programın parçasıdır. İlkokulda MEB müfredatı disiplinlerarası projeler, uluslararası standartlarda İngilizce, bilim uygulamaları, sanat ve spor ile zenginleştirilir; her öğrenciye sanat ve spor dersi ile birebir etüt imkânı sunulur."},
    {"p": "Ziyaret sırasında çocuğunuzun bir gününün nasıl geçtiğini adım adım sorun: Sabah nasıl karşılanıyor, öğle arasında ne yapıyor, gün sonunda hangi etkinliklere katılıyor? Bu soruların cevabı, okulun pedagojik yaklaşımını broşürden daha net gösterir."},
    { h2: 'Kampüs, atölyeler ve ders dışı etkinlikler' },
    {
      p: 'Bir okulun kampüsü, çocuğun gün boyunca neler yapabileceğini belirler. Ziyarette tesislerin yalnızca varlığına değil, hangi sıklıkla ve hangi öğrenciler tarafından kullanıldığına da bakın. Tarabya Yıldız Schools kampüsünde şu alanlar bulunur:',
    },
    {
      ul: [
        'Yarı olimpik yüzme havuzu',
        'Kapalı spor salonu ve halı saha',
        'Fen, bilişim ve dil laboratuvarları',
        'Resim, heykel, seramik, müzik, dans ve drama atölyeleri',
        'Kütüphane ve etüt alanları',
        'Peyzajlı bahçe',
      ],
    },
    {
      p: 'Akademik programın yanında liderlik, girişimcilik, finansal okuryazarlık, yapay zekâ okuryazarlığı ve topluluk önünde konuşma gibi beceri alanlarında çalışmalar yapılır. Ders dışı etkinlikler arasında satranç, robotik kodlama, yüzme, futbol, voleybol, müzik ve English Speaking Activities yer alır.',
    },
    { h2: 'Ortaokul ve LGS hazırlığı' },
    {
      p: 'Ortaokul seçiminde ailelerin önündeki en büyük soru, LGS’ye nasıl hazırlanılacağıdır. Tarabya Yıldız Schools, sınav hazırlığında yarım asırlık birikime sahip Yıldız Eğitim Kurumları’nın bünyesindedir. Öğrenciler 5. sınıftan itibaren planlı ve kademeli bir LGS hazırlık programına alınır, akademik tarama sınavlarıyla ilerlemeleri izlenir ve 8. sınıfta yoğunlaştırılmış hazırlık programı uygulanır. LGS sürecinde kişiye özel akademik yol haritası aileyle birlikte kurgulanır.',
    },
    {
      p: 'Evde nasıl bir plan izlenebileceğini merak eden aileler için [Eylül’den Haziran’a LGS hazırlık rehberimizi](/blog/lgs-hazirlik-rehberi) hazırladık. Yurt dışı eğitimi hedefleyen öğrenciler için ise okulun BIS Okulları ile yürüttüğü stratejik iş birliği kapsamında, belirli akademik kriterler ve kontenjanlar dahilinde Zekeriyaköy BIS High School’a geçiş fırsatı bulunur.',
    },
    {"h2": "Okul kültürü ve veliyle iletişim"},
    {"p": "Akademik program ne kadar güçlü olursa olsun, çocuğun kendini güvende hissetmediği bir ortamda öğrenme zorlaşır. Bu yüzden okul kültürü ve veli iletişimi, seçim sürecinde en az akademik başlıklar kadar önemlidir."},
    {"ul": ["**Güvenli ortam:** Tarabya Yıldız Schools’ta akran zorbalığına ve veli zorbalığına müsamaha gösterilmez; okul kültürü sevgi, saygı ve sorumluluk üzerine kuruludur.", "**Düzenli iletişim:** Geri bildirim toplantıları, dijital iletişim platformları ve rehberlik görüşmeleriyle aileler öğrencinin gelişim sürecine dahil edilir.", "**Ebeveyn Atölyeleri:** Uzman katılımcılar eşliğinde ebeveyn-çocuk iletişimi, gelişim psikolojisi ve eğitim süreçleri üzerine seminerler düzenlenir.", "**Bireysel gelişim profili:** Rehberlik birimi her öğrenci için bireysel gelişim profili oluşturur ve kişiselleştirilmiş destek planları hazırlar."]},
    {"p": "Okulumuzla aynı semtte, Ferahevler’de bulunan [Tarabya Yıldız Kurs Tarabya şubesi](/kurslar/tarabya) ve kurslarımızda uygulanan [Yıldız Kurs Başarı Modeli](/basari-modeli), kurumumuzun sınav hazırlığındaki birikimini yakından görmek isteyen aileler için iyi bir başlangıç noktasıdır."},
    { h2: 'Burs imkânları' },
    {
      p: 'Tarabya Yıldız Schools’ta 5, 6 ve 7. sınıflar için Akademik Başarı Bursu uygulanır. Akademik Değerlendirme Sınavı ve mülakat sonucunda %100’e varan burs imkânı sunulur. Sınav tarihleri ve başvuru koşulları her dönem değişebildiği için güncel bilgiyi doğrudan okuldan almanızı öneririz.',
    },
    {"p": "Burs sınavına girecek öğrenciler için en iyi hazırlık, okul derslerini düzenli takip etmek ve sınav formatına önceden alışmaktır. Sınavın ardından yapılan mülakat, öğrencinin yalnızca akademik bilgisini değil, öğrenmeye bakışını ve okul hayatına dair beklentilerini de anlamaya yöneliktir. Bu nedenle çocuğunuzla sınav sürecini bir yarış gibi değil, okulu tanıma fırsatı olarak konuşmanız kaygıyı azaltır."},
    { h2: 'Okul ziyaretinde sorulacak sorular' },
    {
      p: 'Okul ziyareti, broşürde yazmayanları öğrenmenin en iyi yoludur. Aşağıdaki listeyi yanınızda götürebilirsiniz:',
    },
    {
      ul: [
        'Okul hangi kurum tarafından, ne sıklıkla denetleniyor?',
        'Öğretmenler nasıl seçiliyor, mesleki gelişimleri nasıl destekleniyor?',
        'Sınıf mevcudu en fazla kaç öğrenci?',
        'İngilizce günün hangi bölümünde, kimler tarafından veriliyor?',
        'Öğrencinin akademik gelişimi nasıl ölçülüyor ve veliyle ne sıklıkla paylaşılıyor?',
        'Öğrenme eksiği fark edildiğinde nasıl bir destek planı uygulanıyor?',
        'Rehberlik servisi öğrenciyi bireysel olarak nasıl takip ediyor?',
        'Akran zorbalığı konusunda okulun politikası nedir?',
        'Ortaokulda LGS hazırlığı nasıl planlanıyor, ek kurs ihtiyacı doğuyor mu?',
        'Velilere yönelik seminer veya atölye çalışmaları yapılıyor mu?',
      ],
    },
    {
      tip: 'Ziyareti mümkünse ders saatinde yapın. Koridorlardaki ve sınıflardaki gündelik atmosfer, tanıtım sunumundan daha fazlasını anlatır.',
    },
    { h2: 'Tarabya Yıldız Schools’u yakından tanıyın' },
    {
      p: 'Tarabya Yıldız Schools; okul öncesi, ilkokul ve ortaokul kademelerinde, Ferahevler Mahallesi Nuri Paşa Caddesi No:113/1, Sarıyer adresinde eğitim veriyor. Kademeler, kampüs ve TED AD kapsamı hakkındaki tüm ayrıntıları [Tarabya Yıldız Schools okul sayfasında](/okul) bulabilirsiniz. Kurumumuzun öğretmenlikten gelen eğitim anlayışını merak ediyorsanız [Biz Kimiz](/hakkimizda) sayfamıza da göz atabilirsiniz.',
    },
    {
      p: 'Sarıyer’de özel okul seçimi sürecinizde kampüsü yerinde görmek ve sorularınızı yüz yüze sormak için [iletişim sayfamızdan](/iletisim) okul ziyareti randevusu alabilir ya da 0212 286 20 20 numarasından bize ulaşabilirsiniz.',
    },
  ],
}
