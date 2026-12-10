/** Blog yazılarının özet bilgisi (SEO, liste sayfası). Gövde metinleri blogPosts.js'te. */
export const POSTS = [
  {
    slug: 'lgs-hazirlik-rehberi',
    title: 'LGS’ye Nasıl Hazırlanılır? Eylül’den Haziran’a Adım Adım LGS Hazırlık Rehberi',
    seoTitle: 'LGS Hazırlık Rehberi: Aylık Plan ve Çalışma Programı',
    description:
      'LGS hazırlık rehberi: sınavın yapısı, Eylül’den Haziran’a aylık plan, haftalık LGS çalışma programı, deneme ve net analizi, veliye öneriler ve kurs desteği.',
    excerpt:
      '7. ve 8. sınıf öğrencileri ile veliler için LGS’nin yapısını, aylık ve haftalık çalışma planını, deneme ve net analizi yöntemlerini tek rehberde topladık.',
    date: '2026-12-02',
    updated: '2026-12-04',
    image: '/img/kurs/sinif.jpg',
    imageAlt: 'Tarabya Yıldız Kurs sınıfında LGS’ye hazırlanan ortaokul öğrencileri',
    category: 'LGS',
    readMin: 10,
    keywords: ['LGS hazırlık', 'LGS çalışma programı', 'LGS kursu İstanbul', 'LGS deneme stratejisi', 'LGS net analizi', '8. sınıf LGS'],
    faq: [
      {
        q: 'LGS hazırlığına ne zaman başlamak gerekir?',
        a: 'Konu temelini 7. sınıfta sağlamlaştırıp düzenli LGS hazırlığına 8. sınıfın başında, Eylül ayında başlamak çoğu öğrenci için dengeli bir plandır. 7. sınıf kazanımları da sınav kapsamında olduğundan bu yılı boş geçirmemek önemlidir.',
      },
      {
        q: 'LGS’de kaç soru var ve yanlışlar doğruları götürür mü?',
        a: 'LGS toplam 90 sorudan oluşur: sözel bölümde 50, sayısal bölümde 40 soru bulunur. Her 3 yanlış 1 doğru cevabı götürür; bu yüzden emin olunmayan sorularda dikkatli olmak gerekir.',
      },
      {
        q: '8. sınıfta haftada kaç deneme çözülmeli?',
        a: 'Dönem başında iki haftada bir deneme yeterliyken ikinci dönemde haftada bir, son iki ayda ise haftada bir ila iki denemeye çıkmak önerilir. Asıl değer, denemeden sonra yapılan net analizindedir.',
      },
      {
        q: 'LGS kursu gerekli mi?',
        a: 'Her öğrenci için zorunlu değildir. Düzenli çalışma alışkanlığı kurmakta zorlanan, netleri uzun süredir yerinde sayan ya da deneme analizine ihtiyaç duyan öğrencilerde planlı bir LGS kursu belirgin destek sağlayabilir.',
      },
      {
        q: 'LGS 2027 ne zaman yapılacak?',
        a: 'LGS her yıl Haziran ayında MEB tarafından yapılır. Kesin tarih ve başvuru takvimi için MEB’in resmî duyurularını takip etmenizi öneririz.',
      },
    ],
  },
  {
    slug: 'yks-tyt-ayt-calisma-plani',
    title: 'TYT ve AYT Çalışma Programı: 11, 12. Sınıf ve Mezunlar İçin 12 Aylık YKS Hazırlık Planı',
    seoTitle: 'TYT AYT Çalışma Programı: 12 Aylık YKS Hazırlık Planı',
    description:
      'YKS hazırlık planı: TYT ve AYT’nin yapısı, 12 aylık TYT AYT çalışma programı, alana göre AYT stratejisi, deneme sıklığı, mezun yılı ve tercih dönemi ipuçları.',
    excerpt:
      'TYT’yi önce, AYT’yi alanına göre nasıl planlamalısın? 11. ve 12. sınıf öğrencileri ile mezunlar için ay ay YKS hazırlık programı ve deneme stratejisi.',
    date: '2026-11-25',
    updated: '2026-12-03',
    image: '/img/kurs/lise-sinif.jpg',
    imageAlt: 'Tarabya Yıldız Kurs’ta YKS’ye hazırlanan lise öğrencileri derste',
    category: 'YKS',
    readMin: 11,
    keywords: ['YKS hazırlık', 'TYT AYT çalışma programı', 'YKS kursu', 'mezun kursu', 'TYT çalışma planı', 'AYT hazırlık'],
    faq: [
      {
        q: 'Önce TYT’ye mi, AYT’ye mi çalışmalıyım?',
        a: 'Çoğu öğrenci için önce TYT temelini oturtmak doğru başlangıçtır; çünkü TYT konuları AYT’nin de altyapısını oluşturur. 12. sınıfın ilk aylarından itibaren AYT payı kademeli olarak artırılmalıdır.',
      },
      {
        q: 'TYT ve AYT’de kaç soru var?',
        a: 'TYT 165 dakikada 120 sorudan (Türkçe 40, Sosyal Bilimler 20, Temel Matematik 40, Fen Bilimleri 20), AYT ise 180 dakikada 160 sorudan oluşur. Her iki oturumda da 4 yanlış 1 doğruyu götürür.',
      },
      {
        q: 'YKS’ye hazırlanırken ne sıklıkla deneme çözülmeli?',
        a: 'Yılın başında iki haftada bir TYT denemesi, ikinci dönemde haftada bir TYT ve iki haftada bir AYT denemesi, son iki ayda ise haftada iki ila üç deneme iyi bir ritimdir. Her denemeden sonra yanlış ve boşlar analiz edilmelidir.',
      },
      {
        q: 'Mezun olarak YKS’ye hazırlanmak için kursa gitmeli miyim?',
        a: 'Mezun yılında okul düzeni olmadığı için günü yapılandırmak en büyük zorluktur. Düzenli ders saati, çalışma alanı ve danışman takibi sunan bir mezun kursu bu boşluğu doldurmaya yardımcı olabilir.',
      },
      {
        q: 'YKS 2027 tarihi belli mi?',
        a: 'YKS her yıl Haziran ayında ÖSYM tarafından yapılır. Kesin oturum tarihleri ve başvuru takvimi için ÖSYM’nin resmî duyurularını takip edin.',
      },
    ],
  },
  {
    slug: 'lgs-yks-kursu-secimi',
    title: 'LGS ve YKS Kursu Seçerken Sorulması Gereken Sorular: İstanbul’da Bölge Bölge Rehber',
    seoTitle: 'LGS ve YKS Kursu Seçimi: Bölge Bölge İstanbul Rehberi',
    description:
      'LGS ve YKS kursu seçerken sorulacak sorular; Tarabya, Şirinevler, Sefaköy, Halkalı ve Büyükçekmece’deki kurs şubelerinin programları ve adresleri.',
    excerpt:
      'Doğru kursu seçmek için hangi soruları sormalısınız? Kurs seçim kontrol listesi ve Tarabya, Şirinevler, Sefaköy, Halkalı ile Mimaroba şubelerimiz hakkında bilgiler.',
    date: '2026-11-18',
    updated: '2026-12-02',
    image: '/img/kurs/etut-salonu.jpg',
    imageAlt: 'Tarabya Yıldız Kurs etüt salonunda ders çalışan öğrenciler',
    category: 'Rehber',
    readMin: 10,
    keywords: ['LGS kursu', 'YKS kursu', 'dershane seçimi', 'Şirinevler kurs', 'Sefaköy kurs', 'Halkalı LGS kursu', 'Büyükçekmece YKS kursu'],
    faq: [
      {
        q: 'Kurs seçerken en önemli kriter nedir?',
        a: 'Tek bir kriter yoktur; ancak ölçme ve deneme analizinin nasıl yapıldığı, sınıf mevcudu, öğrenciye atanan danışman ve veliyle iletişim sıklığı en çok fark yaratan başlıklardır. Ulaşım süresi de öğrencinin enerjisini doğrudan etkiler.',
      },
      {
        q: 'Dershane ile kurs arasında fark var mı?',
        a: 'Günlük dilde “dershane” olarak aranan kurumlar bugün çoğunlukla özel öğretim kursu olarak hizmet verir. Veli açısından önemli olan isim değil, programın içeriği, ölçme sistemi ve öğrenci takibidir.',
      },
      {
        q: 'Halkalı şubesinde hangi sınıflar için program var?',
        a: 'Tarabya Yıldız Kurs Halkalı, 5–8. sınıf öğrencilerine yönelik LGS odaklı bir şubedir. 5, 6, 7. sınıf ve 8. sınıf & LGS programlarının yanında Deneme Kulübü ve özel ders seçenekleri bulunur.',
      },
      {
        q: 'Mezun ve açık lise öğrencileri için hangi şubeler uygun?',
        a: 'Mezun programları Tarabya, Şirinevler, Sefaköy ve Mimaroba şubelerinde bulunur. Açık lise programı ise Şirinevler ve Mimaroba şubelerinde yer alır.',
      },
      {
        q: 'Kayıttan önce öğrencinin seviyesi ölçülüyor mu?',
        a: 'Evet. Ön görüşmenin ardından öğrenci Seviye Belirleme Sınavı’na girer; sınıfı ve kişisel programı bu sonuca göre belirlenir.',
      },
    ],
  },
  {
    slug: 'sariyer-ozel-okul-secimi',
    title: 'Sarıyer’de Özel Okul Seçerken Nelere Dikkat Edilmeli? Tarabya Özel Okul Rehberi ve TED AD',
    seoTitle: 'Sarıyer Özel Okul Seçimi: Tarabya ve TED AD Rehberi',
    description:
      'Sarıyer’de özel okul seçerken dikkat edilecekler: TED AD nedir, sınıf mevcudu, çift dilli eğitim, kampüs, burs ve okul ziyaretinde sorulacak sorular listesi.',
    excerpt:
      'Sarıyer ve Tarabya’da özel ilkokul veya ortaokul arayan aileler için kontrol listesi: TED AD’nin anlamı, sınıf mevcudu, İngilizce, kampüs ve ziyaret soruları.',
    date: '2026-11-10',
    updated: '2026-12-01',
    image: '/img/okul/bina.jpg',
    imageAlt: 'Sarıyer Tarabya’daki Tarabya Yıldız Schools okul binası',
    category: 'Okul',
    readMin: 9,
    keywords: ['Sarıyer özel okul', 'Tarabya özel okul', 'TED AD okul', 'özel ilkokul Sarıyer', 'özel ortaokul Sarıyer', 'çift dilli eğitim'],
    faq: [
      {
        q: 'TED AD ne demektir?',
        a: 'TED AD, Türk Eğitim Derneği’nin Akreditasyon ve Danışmanlık programıdır. Bu kapsamdaki okullarda müfredat, öğretmen seçimi ve ölçme-değerlendirme TED standartlarına göre yürütülür ve TED ekiplerince periyodik olarak denetlenir.',
      },
      {
        q: 'Tarabya Yıldız Schools’ta sınıflar kaç kişilik?',
        a: 'İlkokul kademesinde sınıf mevcudu en fazla 18 öğrencidir. Bu yapı, öğretmenin her öğrenciyi yakından takip etmesine imkân tanır.',
      },
      {
        q: 'Okulda hangi kademeler var?',
        a: 'Tarabya Yıldız Schools’ta okul öncesi, ilkokul ve ortaokul kademeleri bulunur. Ortaokulda LGS sürecine yönelik kişiye özel akademik yol haritası aileyle birlikte hazırlanır.',
      },
      {
        q: 'Burs imkânı var mı?',
        a: '5, 6 ve 7. sınıflar için Akademik Değerlendirme Sınavı ve mülakat sonucunda %100’e varan Akademik Başarı Bursu imkânı sunulur. Güncel başvuru bilgisi için okulla iletişime geçebilirsiniz.',
      },
      {
        q: 'Okul ziyareti için randevu nasıl alınır?',
        a: 'İletişim sayfasındaki formu doldurabilir veya okulu 0212 286 20 20 numarasından arayabilirsiniz. Ziyarette sınıfları, laboratuvarları ve kampüsü yerinde görmenizi öneririz.',
      },
    ],
  },
]
