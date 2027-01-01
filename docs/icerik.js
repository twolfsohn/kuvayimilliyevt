/* Ana sayfanın tüm içeriği burada. Admin paneli kurulunca bu veriler veritabanından gelecek. */
/* İsim kuralı: takım adı "Kuvâ-yi Milliye Doğa Ata", kısa hâli "KVM Doğa Ata". Yalnızca "Doğa Ata" yazılmaz. */
const ICERIK = {
  kurulus: '28 Kasım 2023',
  magaza: 'https://qurella.com/kvm',
  instagram: 'https://instagram.com/kuvayimilliyevt',
  yayin: 'https://www.youtube.com/@avrasyaligi',
  eposta: '', /* boşken sitede görünmez. Adres açılınca: 'info@kuvayimilliyevt.org' */

  menu: [
    { ad: 'Kulüp', alt: [{ ad: 'Yönetim Kurulu', link: 'kulup.html#yonetim-kurulu' }, { ad: 'Kuvâ-yi Milliye değerleri', link: 'kulup.html#degerler' }, { ad: 'Kurumsal kimlik', link: 'kulup.html#kurumsal-kimlik' }] },
    { ad: 'Tarihçe', alt: [{ ad: 'Kilometre taşları', link: 'tarihce.html#kilometre-taslari' }, { ad: 'Başarılarımız', link: 'tarihce.html#basarilarimiz' }, { ad: 'Geçmiş sezonlarımız', link: 'tarihce.html#gecmis-sezonlar' }, { ad: 'Forma tarihimiz', link: 'tarihce.html#forma-tarihimiz' }] },
    { ad: 'Haberler', link: 'haberler.html#haberler' },
    { ad: 'Takımlar', alt: [{ ad: 'Kuvâ-yi Milliye A Takım', link: 'takimlar.html#a-takim' }, { ad: 'Kuvâ-yi Milliye Doğa Ata', link: 'takimlar.html#kvm-doga-ata' }] },
    { ad: 'Maç Merkezi', alt: [{ ad: 'Fikstür', link: 'mac-merkezi.html#fikstur' }, { ad: 'Puan durumu', link: 'mac-merkezi.html#puan-durumu' }, { ad: 'İstatistikler', link: 'mac-merkezi.html#istatistikler' }] },
    /* Maç fotoğrafları Drive'da durur, klasör değişirse yalnız bu adres güncellenir */
    { ad: 'Medya', alt: [{ ad: 'Maç fotoğrafları', link: 'https://drive.google.com/drive/folders/18fcuiA7ntYZfMYMjuP9SZxyqLDRXzCd3' }] },
    { ad: 'Taraftar', alt: [{ ad: 'KVM Taraftar Kulübü', link: 'taraftar.html#taraftar-kulubu' }, { ad: 'Tribün rehberi', link: 'taraftar.html#tribun-rehberi' }, { ad: 'KVM Quiz', link: 'taraftar.html#kvm-quiz' }, { ad: 'Tribün galerisi', link: 'taraftar.html#tribun-galerisi' }, { ad: 'Maç takvimi', link: 'taraftar.html#mac-takvimi' }, { ad: 'Wallpaper', link: 'taraftar.html#wallpaper' }] }
  ],

  /* Maçların oynandığı salon: Tribün rehberi ve Maç takvimi buradan okur. ad, maçlardaki "yer" ile aynı olmalı */
  salon: { ad: 'Bostancı Rumeli Üniversitesi Spor Salonu', konum: '40.959084,29.109949', kapasite: 150 },

  sezon: { ad: 'AVL Güz 2026', sira: '1.', mac: 7, galibiyet: 6, maglubiyet: 1, puan: 17 },

  /* durum: 'bitti' | 'siradaki' | 'gelecek'. Ev sahibi bilgisi lig sitesinden. Set skorlarında ilk sayı bizim; deplasmanda sayfa ev sahibini öne alır.
     istat: 'forma no, sayı, ace, blok' (ligin maç sayfalarından)
     kadro: maç kadrosundaki forma numaraları. kullanim: 'forma no, set set İ (ilk altı) ya da G (değişiklik) + dakika, toplam süre'
     degisiklik: 'dakika, set, çıkan, giren' */
  /* karsi: sıradaki rakibin bu sezonki toplamları (lig sitesinden), takım karşılaştırması için. maclar: oynadığı maçlar, skorda ilk sayı rakibin */
  maclar: [
    { durum: 'bitti', tarih: '15 Kasım 2026, 15:30', rakip: 'Plaseboo VT', evSahibi: true, logo: 'img/rakip/plaseboo.webp', biz: 3, onlar: 0, setler: '25-9 25-7 25-12', istat: '27 15 4 0|10 8 3 0|21 7 3 0|5 5 1 1|7 5 1 1|9 4 2 0|14 3 2 0|15 2 0 0|13 0 0 0', kadro: '1 5 7 9 10 11 13 14 15 21 27 39', kullanim: '5 İ14 İ14 İ15 44|7 İ14 - İ15 29|9 - İ14 - 14|10 İ14 - İ15 29|13 - İ14 İ15 30|14 İ14 İ14 İ15 44|15 - - İ15 15|21 İ14 İ14 - 29|27 İ14 İ14 - 29', degisiklik: '', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu' },
    { durum: 'bitti', tarih: '21 Kasım 2026, 17:00', rakip: 'Vagabond VT', evSahibi: true, logo: 'img/rakip/vagabond.webp', biz: 3, onlar: 1, setler: '25-21 21-25 29-27 25-19', istat: '27 15 0 0|99 12 1 0|21 7 2 0|9 7 0 2|5 6 0 3|10 4 0 0|7 1 1 0|13 1 1 0', kadro: '5 7 9 10 11 13 14 15 1 21 27 39 99', kullanim: '5 - G4 İ25 İ23 54|7 İ19 İ17 G3 - 39|9 İ19 İ21 İ25 İ23 90|10 - - İ25 - 25|13 - - İ25 İ23 49|14 İ19 İ21 - - 41|21 İ19 İ21 İ22 İ23 86|27 İ19 İ21 İ25 İ23 90|99 İ19 İ21 - İ23 64', degisiklik: '17 2 7 5|22 3 21 7', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu' },
    { durum: 'bitti', tarih: '29 Kasım 2026, 18:30', rakip: 'Tigers VT', evSahibi: true, logo: 'img/rakip/tigers.webp', biz: 3, onlar: 0, setler: '25-20 25-16 25-13', istat: '34 19 6 2|27 15 1 0|9 9 2 2|10 7 1 0|21 5 1 0|13 2 2 0', kadro: '9 10 11 13 14 15 1 21 27 34 39 99', kullanim: '9 İ18 İ20 İ25 64|10 İ18 İ20 G3 43|13 İ18 İ20 İ16 56|14 - - İ16 17|15 G5 - G4 11|21 İ13 İ20 İ16 51|27 İ18 İ20 İ16 56|34 İ18 İ20 İ16 56', degisiklik: '13 1 21 15|12 3 9 15|13 3 9 10', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu' },
    { durum: 'bitti', tarih: '5 Aralık 2026, 18:30', rakip: 'Don Kişotlar Voleybol', evSahibi: false, logo: 'img/rakip/don-kisotlar.webp', biz: 3, onlar: 0, setler: '25-17 25-16 25-19', istat: '99 17 0 1|27 16 3 1|9 6 0 0|15 5 3 0|13 2 2 0|21 1 1 0', kadro: '7 9 10 11 13 14 15 1 21 27 34 39 99', kullanim: '7 İ21 İ19 - 41|9 İ21 İ19 İ18 60|10 - - İ18 19|13 İ21 İ19 İ18 60|15 İ21 İ19 - 41|21 - - İ18 19|27 İ21 İ19 İ18 60|99 İ21 İ19 İ18 60', degisiklik: '', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu' },
    { durum: 'bitti', tarih: '13 Aralık 2026, 17:00', rakip: 'Voleybol Oyna Chimera', evSahibi: true, logo: 'img/rakip/chimera.webp', biz: 3, onlar: 1, setler: '25-19 24-26 25-16 25-21', istat: '27 24 3 0|9 17 2 4|10 8 2 0|21 7 1 0|99 7 1 0|7 4 0 2|14 2 2 0', kadro: '7 9 10 11 13 14 15 1 21 27 39 99', kullanim: '7 İ23 İ24 İ20 İ21 90|9 İ23 İ24 İ20 İ22 91|10 İ14 İ16 İ13 G1 45|11 G9 - - - 10|14 İ23 İ24 İ20 İ22 91|21 İ23 İ24 İ20 İ22 91|27 İ23 G8 İ20 İ22 75|99 - İ24 G7 İ22 55', degisiklik: '14 1 10 11|16 2 10 27|13 3 10 99|21 4 7 10', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu' },
    { durum: 'bitti', tarih: '18 Aralık 2026, 20:00', rakip: 'Aura Tornado', evSahibi: false, logo: 'img/rakip/aura-tornado.webp', biz: 3, onlar: 2, setler: '22-25 17-25 25-20 25-17 15-9', istat: '27 26 0 2|9 17 1 3|5 13 2 4|10 11 2 0|13 3 1 0|99 3 0 0|14 1 0 0', kadro: '5 7 9 10 11 13 14 15 1 21 27 34 39 99', kullanim: '5 İ20 İ23 İ24 İ20 İ11 101|7 İ20 İ23 İ24 İ20 İ11 101|9 İ20 İ23 İ24 İ20 İ11 101|10 İ20 - İ24 İ20 İ11 78|13 İ20 İ23 İ11 İ5 İ5 65|14 - - G13 G15 G6 36|27 İ20 İ23 İ24 İ20 İ11 101|99 - İ23 - - - 24', degisiklik: '11 3 13 14|5 4 13 14|5 5 13 14', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu' },
    { durum: 'bitti', tarih: '27 Aralık 2026, 18:30', rakip: 'Jetlag VT', evSahibi: false, logo: 'img/rakip/jetlag.webp', biz: 1, onlar: 3, setler: '27-25 27-29 23-25 27-29', istat: '27 23 0 0|99 17 2 1|9 14 2 3|10 7 1 0|5 7 0 3', kadro: '5 7 9 10 11 13 15 1 21 27 39 99', kullanim: '5 G15 İ38 İ27 İ37 119|7 İ13 İ21 İ27 İ37 99|9 İ28 İ38 İ27 İ37 132|10 İ28 İ38 G9 G12 89|11 İ24 - - - 24|13 G4 İ38 İ27 İ37 108|21 İ24 - - - 24|27 İ28 İ38 İ27 İ37 132|99 G4 G17 İ18 İ25 65', degisiklik: '13 1 7 5|24 1 11 13|24 1 21 99|21 2 7 99|18 3 99 10|25 4 99 10', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu' },
    { durum: 'siradaki', tarih: '10 Ocak 2027, 18:30', rakip: 'BTİ Akademi', evSahibi: false, logo: 'img/rakip/bti-akademi.webp', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu', karsi: { mac: 5, sayi: 311, ace: 60, blok: 23, maclar: 'Voleybol Oyna Chimera 3-0|Voleybol Oyna Lions 3-0|Plaseboo VT 3-0|Maverick VT 3-0|Tigers VT 3-1', lider: { sayi: ['Uras Özşay', 66], ace: ['Zeynep Yıldırım', 13], blok: ['Şaban Yusufoğlu', 8] } } },
    { durum: 'gelecek', tarih: '15 Ocak 2027, 21:30', rakip: 'Voleybol Oyna Lions', evSahibi: true, logo: 'img/rakip/vo-lions.webp', yer: 'Bostancı Rumeli Üniversitesi Spor Salonu', karsi: { mac: 6, sayi: 299, ace: 49, blok: 31, maclar: 'Maverick VT 3-2|Don Kişotlar Voleybol 3-1|BTİ Akademi 0-3|Voleybol Oyna Chimera 2-3|Jetlag VT 1-3|Aura Tornado 3-0', lider: { sayi: ['Sinan Abanoz', 53], ace: ['Ali Kurt, Cenk Yalçınkaya', 7], blok: ['Abdülhadi Aloo', 16] } } }
  ],

  /* gorev: 'Kaptan' yazılan oyuncunun forma numarasının altı çizilir */
  aTakim: {
    sezon: 'Bahar 2026', lig: 'Avrasya Premier Ligi', derece: 'Şampiyonluk', foto: 'img/a-takim.webp',
    oyuncular: [
      { no: '1', ad: 'Fırat', soyad: 'Çekerkeskin', mevki: 'Smaçör', gorev: 'Yardımcı kaptan' },
      { no: '2', ad: 'Müslüm', soyad: 'Kalkanoğlu', mevki: 'Smaçör' },
      { no: '3', ad: 'Sinem', soyad: 'Parçal', mevki: 'Pasör çaprazı' },
      { no: '4', ad: 'Gamze', soyad: 'Yılmaz', mevki: 'Pasör' },
      { no: '5', ad: 'Aykut', soyad: 'Tezel', mevki: 'Smaçör' },
      { no: '7', ad: 'Furkan', soyad: 'Gören', mevki: 'Smaçör' },
      { no: '8', ad: 'Alper', soyad: 'Turhanoğlu', mevki: 'Orta oyuncu' },
      { no: '9', ad: 'İlgi', soyad: 'Çelik', mevki: 'Pasör çaprazı' },
      { no: '10', ad: 'Mert', soyad: 'Yılmaz', mevki: 'Smaçör' },
      { no: '11', ad: 'Talha', soyad: 'Ergi', mevki: 'Orta oyuncu' },
      { no: '12', ad: 'Gökhan', soyad: 'Kavak', mevki: 'Smaçör' },
      { no: '13', ad: 'Elif', soyad: 'Kesikbaş', mevki: 'Libero', gorev: 'Kaptan' },
      { no: '17', ad: 'Büşra', soyad: 'Uluçay', mevki: 'Pasör çaprazı' },
      { no: '19', ad: 'Ufuk Boran', soyad: 'Kaçar', mevki: 'Orta oyuncu' },
      { no: '20', ad: 'Ulaş', soyad: 'Saydam', mevki: 'Smaçör' },
      { no: '24', ad: 'Ekrem', soyad: 'Bozlağan', mevki: 'Smaçör' },
      { no: '33', ad: 'Erhan', soyad: 'Kaçar', mevki: 'Smaçör' },
      { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör' }
    ],
    ekip: [{ gorev: 'Başantrenör', ad: 'Nağme Aksoy' }, { gorev: 'Yardımcı antrenör', ad: 'Mesut Yaşar' }, { gorev: 'İletişim ve Medya Sorumlusu', ad: 'Baran Arslan' }],
    maclar: [['1. hafta', 'Ters Köşe', null, null, 'Rakibimiz ligden çekildiği için bu maçın sonucu geçersiz sayıldı.'], ['2. hafta', 'Spartans', 3, 2], ['3. hafta', 'Targaryens VT', 3, 1], ['4. hafta', 'BKS VT', 3, 1, 'dep'], ['5. hafta', 'Volleystars VT', 1, 3], ['6. hafta', 'Gryffindor VT', 3, 0], ['7. hafta'], ['Çeyrek final', 'Volleybulls', 3, 1], ['Yarı final', 'Bir Takım İşler VT', 3, 1], ['Final', 'Gryffindor VT', 3, 0, 'dep']]
  },
  /* Tarihçe > geçmiş sezonlar, yeniden eskiye. maclar isteğe bağlı: [aşama, rakip, bizim set, rakibin seti]. Deplasmanda oynadıysak sonuna 'dep' eklenir; geçersiz maç [aşama, rakip, null, null, açıklama]; bay haftası [aşama]. Bahar 2026 A Takım kadrosu yukarıdaki aTakim alanından gelir. */
  gecmisKadrolar: [
    { takim: 'Kuvâ-yi Milliye Doğa Ata', sezon: 'Bahar 2026', lig: 'Avrasya Premier Ligi', derece: 'Play-off çeyrek finali', oyuncular: [
      { no: '1', ad: 'Bedirhan', soyad: 'Günaydın', mevki: 'Smaçör' },
      { no: '5', ad: 'Can', soyad: 'Sezerer', mevki: 'Orta oyuncu' },
      { no: '7', ad: 'Ezgi', soyad: 'Mediçeler', mevki: 'Orta oyuncu / Pasör çaprazı' },
      { no: '8', ad: 'Gizem', soyad: 'Okumuş', mevki: 'Libero / Pasör çaprazı' },
      { no: '9', ad: 'Ali Enes', soyad: 'Küçük', mevki: 'Orta oyuncu' },
      { no: '10', ad: 'Taha', soyad: 'Kösenk', mevki: 'Orta oyuncu / Smaçör', gorev: 'Yardımcı kaptan' },
      { no: '13', ad: 'Sevgim', soyad: 'Tuncinar', mevki: 'Pasör / Libero' },
      { no: '14', ad: 'Selçuk', soyad: 'Polat', mevki: 'Pasör' },
      { no: '21', ad: 'Ümmü', soyad: 'Benli', mevki: 'Smaçör' },
      { no: '23', ad: 'Ömer Faruk', soyad: 'Yazman', mevki: 'Smaçör / Pasör çaprazı' },
      { no: '27', ad: 'Can', soyad: 'Harputlu', mevki: 'Smaçör' },
      { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör', gorev: 'Kaptan' },
      { no: '37', ad: 'Ayşe Sıla', soyad: 'Karagöz', mevki: 'Libero' },
      { no: '41', ad: 'Kardelen', soyad: 'Güntürk', mevki: 'Pasör' },
      { no: '91', ad: 'Umut', soyad: 'Bayraktar', mevki: 'Smaçör' },
      { no: '99', ad: 'Ali', soyad: 'Can', mevki: 'Smaçör' }
    ], ekip: [{ gorev: 'Başantrenör', ad: 'Yavuz Kösenk' }, { gorev: 'Yardımcı antrenör', ad: 'Mesut Yaşar' }, { gorev: 'İletişim ve Medya Sorumlusu', ad: 'Baran Arslan' }],
    maclar: [['1. hafta', 'İllegal VT', 2, 3, 'dep'], ['2. hafta'], ['3. hafta', 'Supernova VT', 3, 0, 'dep'], ['4. hafta', 'Morpheus VT', 1, 3], ['5. hafta', 'Tornado', 3, 2], ['6. hafta', 'Bir Takım İşler VT', 2, 3], ['7. hafta', 'Volleybulls', 2, 3, 'dep'], ['Çeyrek final', 'Volleystars VT', 0, 3, 'dep']] },
    { takim: 'Kuvâ-yi Milliye A Takım', sezon: 'Güz 2025', lig: 'Avrasya Premier Ligi', derece: 'İkincilik', oyuncular: [
      { no: '1', ad: 'Mehmet Ali', soyad: 'Metin', mevki: 'Pasör' },
      { no: '2', ad: 'Müslüm', soyad: 'Kalkanoğlu', mevki: 'Smaçör' },
      { no: '3', ad: 'Sinem', soyad: 'Parçal', mevki: 'Smaçör' },
      { no: '4', ad: 'Can', soyad: 'Göksu', mevki: 'Orta oyuncu' },
      { no: '5', ad: 'Merve', soyad: 'Yantaç', mevki: 'Smaçör' },
      { no: '6', ad: 'Nağme', soyad: 'Aksoy', mevki: 'Pasör çaprazı' },
      { no: '7', ad: 'Tolga', soyad: 'Ayaz', mevki: 'Pasör çaprazı' },
      { no: '8', ad: 'Alper', soyad: 'Turhanoğlu', mevki: 'Orta oyuncu' },
      { no: '9', ad: 'İrfan', soyad: 'Türkeli', mevki: 'Smaçör' },
      { no: '11', ad: 'Ferhan', soyad: 'Özturhan', mevki: 'Smaçör', gorev: 'Yardımcı kaptan' },
      { no: '13', ad: 'Elif', soyad: 'Kesikbaş', mevki: 'Libero', gorev: 'Kaptan' },
      { no: '18', ad: 'Zeynep', soyad: 'Aydın', mevki: 'Pasör' },
      { no: '19', ad: 'Ufuk Boran', soyad: 'Kaçar', mevki: 'Orta oyuncu' },
      { no: '21', ad: 'Bedirhan', soyad: 'Günaydın', mevki: 'Smaçör' },
      { no: '23', ad: 'Ömer Faruk', soyad: 'Yazman', mevki: 'Pasör çaprazı' },
      { no: '41', ad: 'Yağmur', soyad: 'Tunç', mevki: 'Smaçör' },
      { no: '61', ad: 'Şaban', soyad: 'Yusufoğlu', mevki: 'Orta oyuncu' },
      { no: '90', ad: 'Selen', soyad: 'Özçam Niron', mevki: 'Orta oyuncu' }
    ], ekip: [{ gorev: 'Başantrenör', ad: 'Harun İskenderoğlu' }, { gorev: 'Yardımcı antrenör', ad: 'Mesut Yaşar' }, { gorev: 'Yardımcı antrenör', ad: 'Taha Kösenk' }, { gorev: 'Fizyoterapist', ad: 'İbrahim Küsdül' }, { gorev: 'İletişim ve Medya Sorumlusu', ad: 'Baran Arslan' }],
    maclar: [['1. hafta'], ['2. hafta', 'Tornado', 3, 2], ['3. hafta', 'Gryffindor VT', 0, 3], ['4. hafta', 'Dinozorlar VT', 0, 3], ['5. hafta', 'BKS VT', 3, 0, 'dep'], ['6. hafta', 'Volleybulls', 3, 1, 'dep'], ['7. hafta', 'Tornado', 3, 0, 'dep'], ['8. hafta', 'Gryffindor VT', 3, 0, 'dep'], ['9. hafta', 'Dinozorlar VT', 3, 0], ['10. hafta', 'BKS VT', 3, 2], ['11. hafta', 'Volleybulls', 3, 0], ['Çeyrek final', 'Voleybol Oyna Lions', 3, 0], ['Yarı final', 'Tornado', 3, 1], ['Final', 'Veteranlar VT', 2, 3]] },
    { takim: 'Kuvâ-yi Milliye Doğa Ata', sezon: 'Güz 2025', lig: 'Avrasya 1. Ligi', derece: 'İkincilik', oyuncular: [
      { no: '5', ad: 'Can', soyad: 'Sezerer', mevki: 'Orta oyuncu' },
      { no: '6', ad: 'Emir', soyad: 'Kösenk', mevki: 'Smaçör / Pasör çaprazı' },
      { no: '7', ad: 'Ezgi', soyad: 'Mediçeler', mevki: 'Orta oyuncu' },
      { no: '8', ad: 'Gizem', soyad: 'Okumuş', mevki: 'Smaçör / Pasör çaprazı' },
      { no: '9', ad: 'Ali Enes', soyad: 'Küçük', mevki: 'Orta oyuncu' },
      { no: '10', ad: 'Taha', soyad: 'Kösenk', mevki: 'Orta oyuncu / Smaçör', gorev: 'Yardımcı kaptan' },
      { no: '11', ad: 'Atilla', soyad: 'Okumuş', mevki: 'Smaçör / Pasör çaprazı' },
      { no: '13', ad: 'Sevgim', soyad: 'Tuncinar', mevki: 'Pasör / Libero / Smaçör' },
      { no: '14', ad: 'Selçuk', soyad: 'Polat', mevki: 'Pasör' },
      { no: '17', ad: 'Ramazan', soyad: 'Soylu', mevki: 'Smaçör' },
      { no: '21', ad: 'Ümmü', soyad: 'Benli', mevki: 'Smaçör' },
      { no: '27', ad: 'Can', soyad: 'Harputlu', mevki: 'Smaçör' },
      { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör', gorev: 'Kaptan' },
      { no: '37', ad: 'Ayşe Sıla', soyad: 'Karagöz', mevki: 'Libero' },
      { no: '39', ad: 'Alp Kutay', soyad: 'Günaltay', mevki: 'Libero' },
      { no: '99', ad: 'Ali', soyad: 'Can', mevki: 'Smaçör' }
    ], ekip: [{ gorev: 'Başantrenör', ad: 'Mesut Yaşar' }, { gorev: 'Yardımcı antrenör', ad: 'İsmail Güvenç' }, { gorev: 'Fizyoterapist', ad: 'İbrahim Küsdül' }, { gorev: 'İletişim ve Medya Sorumlusu', ad: 'Baran Arslan' }],
    maclar: [['1. hafta', 'Vagabond VT', 3, 1], ['2. hafta', 'Karayel VT', 3, 1, 'dep'], ['3. hafta', 'Unity VT', 3, 0, 'dep'], ['4. hafta', 'Voleybol Oyna Moonlight', 3, 1, 'dep'], ['5. hafta', 'Voleybol Oyna Echo', 3, 0], ['6. hafta', 'Vagabond VT', 3, 2, 'dep'], ['7. hafta', 'Karayel VT', 3, 1], ['8. hafta'], ['9. hafta', 'Voleybol Oyna Moonlight', 3, 0], ['10. hafta', 'Voleybol Oyna Echo', 3, 1, 'dep'], ['11. hafta'], ['Çeyrek final', 'Tigers VT', 3, 0], ['Yarı final', 'Voleybol Oyna Lions JR', 3, 0], ['Final', 'Bir Takım İşler VT', 2, 3]] },
    { takim: 'Kuvâ-yi Milliye A Takım', sezon: 'Bahar 2025', lig: 'Avrasya Premier Ligi', derece: 'Play-off çeyrek finali', oyuncular: [
      { no: '1', ad: 'Mehmet Ali', soyad: 'Metin', mevki: 'Pasör / Pasör çaprazı' },
      { no: '2', ad: 'Elif', soyad: 'Yurtseven', mevki: 'Libero' },
      { no: '4', ad: 'Dilek', soyad: 'Duman', mevki: 'Pasör' },
      { no: '5', ad: 'Aykan', soyad: 'Çetinkaya', mevki: 'Smaçör' },
      { no: '8', ad: 'Alper', soyad: 'Turhanoğlu', mevki: 'Orta oyuncu' },
      { no: '11', ad: 'Ferhan', soyad: 'Özturhan', mevki: 'Smaçör', gorev: 'Yardımcı kaptan' },
      { no: '13', ad: 'Elif', soyad: 'Kesikbaş', mevki: 'Libero' },
      { no: '14', ad: 'Büşra', soyad: 'Aktepe', mevki: 'Smaçör' },
      { no: '16', ad: 'Fulya', soyad: 'Boybeyi', mevki: 'Smaçör / Orta oyuncu' },
      { no: '17', ad: 'Yakup', soyad: 'Karakoç', mevki: 'Pasör' },
      { no: '19', ad: 'Ufuk Boran', soyad: 'Kaçar', mevki: 'Orta oyuncu' },
      { no: '21', ad: 'Bedirhan', soyad: 'Günaydın', mevki: 'Smaçör' },
      { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör / Orta oyuncu', gorev: 'Kaptan' },
      { no: '54', ad: 'Ömer Faruk', soyad: 'Yazman', mevki: 'Smaçör' },
      { no: '61', ad: 'Şaban', soyad: 'Yusufoğlu', mevki: 'Orta oyuncu' },
      { no: '77', ad: 'Arda', soyad: 'Foster', mevki: 'Smaçör' }
    ], ekip: [{ gorev: 'İdari menajer', ad: 'Gökhan Furkan Veziroğlu' }, { gorev: 'Antrenör', ad: 'Nağme Aksoy' }, { gorev: 'Antrenör', ad: 'Ali Aslan' }, { gorev: 'Fizyoterapist', ad: 'İbrahim Küsdül' }, { gorev: 'İletişim ve Medya Sorumlusu', ad: 'Baran Arslan' }],
    maclar: [['1. hafta', 'Kadıköy Bulls', 3, 0], ['2. hafta', 'Leylimley VT', 3, 0, 'dep'], ['3. hafta', 'Gryffindor VT', 3, 0], ['4. hafta', 'Nova Force VT', 3, 0], ['5. hafta', 'Morpheus VT', 1, 3, 'dep'], ['6. hafta', 'Voleybol Oyna Lions', 3, 0], ['7. hafta', 'Targaryens VT', 3, 1, 'dep'], ['8. hafta'], ['9. hafta', 'Voleybol Oyna Lions', 3, 2], ['10. hafta', 'Morpheus VT', 3, 0], ['11. hafta', 'Gryffindor VT', 3, 0, 'dep'], ['Çeyrek final', 'Volleystars VT', 2, 3]] },
    { takim: 'Kuvâ-yi Milliye Doğa Ata', sezon: 'Bahar 2025', lig: 'Avrasya 1. Ligi', derece: 'Üçüncülük', oyuncular: [
      { no: '1', ad: 'Mert', soyad: 'Güler', mevki: 'Smaçör / Pasör' },
      { no: '2', ad: 'Arda', soyad: 'Keskin', mevki: 'Smaçör' },
      { no: '3', ad: 'Uğur', soyad: 'Ertürk', mevki: 'Smaçör' },
      { no: '4', ad: 'Tuna', soyad: 'Karabiber', mevki: 'Smaçör' },
      { no: '5', ad: 'Biray', soyad: 'Balioğlu', mevki: 'Smaçör' },
      { no: '6', ad: 'Tuğçe', soyad: 'Erdoğan', mevki: 'Smaçör' },
      { no: '8', ad: 'Gizem', soyad: 'Okumuş', mevki: 'Smaçör' },
      { no: '10', ad: 'Taha', soyad: 'Kösenk', mevki: 'Orta oyuncu / Smaçör', gorev: 'Kaptan' },
      { no: '11', ad: 'Atilla', soyad: 'Okumuş', mevki: 'Pasör çaprazı' },
      { no: '13', ad: 'Sevgim', soyad: 'Tuncinar', mevki: 'Libero / Smaçör', gorev: 'Yardımcı kaptan' },
      { no: '14', ad: 'Selçuk', soyad: 'Polat', mevki: 'Pasör' },
      { no: '15', ad: 'Yavuz', soyad: 'Kösenk', mevki: 'Orta oyuncu' },
      { no: '21', ad: 'Ümmü', soyad: 'Benli', mevki: 'Smaçör' },
      { no: '39', ad: 'Alp Kutay', soyad: 'Günaltay', mevki: 'Smaçör' },
      { no: '60', ad: 'Halil', soyad: 'Bar', mevki: 'Smaçör / Pasör çaprazı' },
      { no: '99', ad: 'Ali', soyad: 'Can', mevki: 'Smaçör' }
    ], ekip: [{ gorev: 'İdari menajer', ad: 'Gökhan Furkan Veziroğlu' }, { gorev: 'Antrenör', ad: 'Harun İskenderoğlu' }, { gorev: 'Fizyoterapist', ad: 'İbrahim Küsdül' }, { gorev: 'İletişim ve Medya Sorumlusu', ad: 'Baran Arslan' }],
    maclar: [['1. hafta', 'Gambit Volley', 3, 0], ['2. hafta', 'Tigers VT', 1, 3], ['3. hafta', 'Titanium VT', 0, 3, 'dep'], ['4. hafta'], ['5. hafta', 'Voleybol Oyna Moonlight', 0, 3], ['6. hafta', 'Hypers VT (hükmen)', 3, 0], ['7. hafta', 'Bambam Volley', 3, 1], ['8. hafta', 'Tornado', 3, 2, 'dep'], ['9. hafta', 'Vortex VT', 3, 1], ['10. hafta', 'Voleybol Oyna Moonlight', 3, 1], ['11. hafta', 'Vortex VT', 3, 0], ['Elemeli çeyrek final', 'Karayel VT', 3, 0], ['Çeyrek final', 'Bambam Volley', 3, 2], ['Yarı final', 'Supernova VT', 2, 3], ['Üçüncülük maçı', 'Legends VT', 3, 2]] },
    { takim: 'Kuvâ-yi Milliye A Takım', sezon: 'Güz 2024', lig: 'Hobby Voleybol İstanbul Süper Ligi', derece: 'İkincilik', oyuncular: [
      { no: '1', ad: 'Gökay', soyad: 'Fırıncı', mevki: 'Pasör', gorev: 'Yardımcı kaptan' },
      { no: '2', ad: 'Elif', soyad: 'Yurtseven', mevki: 'Libero' },
      { no: '3', ad: 'Elif', soyad: 'Kesikbaş', mevki: 'Libero' },
      { no: '7', ad: 'Ersin', soyad: 'Bakır', mevki: 'Pasör çaprazı' },
      { no: '8', ad: 'Renas', soyad: 'Akbaş', mevki: 'Pasör çaprazı' },
      { no: '9', ad: 'Dete', soyad: 'Bosco', mevki: 'Smaçör' },
      { no: '10', ad: 'Efe', soyad: 'Özdemir', mevki: 'Pasör çaprazı' },
      { no: '11', ad: 'Ferhan', soyad: 'Özturhan', mevki: 'Smaçör' },
      { no: '12', ad: 'Atahan', soyad: 'Tap', mevki: 'Orta oyuncu' },
      { no: '14', ad: 'Zeynep', soyad: 'Hacıkamiloğlu', mevki: 'Pasör çaprazı' },
      { no: '15', ad: 'Batuhan Görsel', soyad: 'Yalçın', mevki: 'Orta oyuncu' },
      { no: '17', ad: 'Elif', soyad: 'Erginbaş', mevki: 'Smaçör' },
      { no: '18', ad: 'Emin', soyad: 'Hacıkamiloğlu', mevki: 'Pasör çaprazı' },
      { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör', gorev: 'Kaptan' },
      { no: '98', ad: 'Ömer Faruk', soyad: 'Yazman', mevki: 'Smaçör' },
      { no: '99', ad: 'Ali Enes', soyad: 'Küçük', mevki: 'Orta oyuncu' }
    ], ekip: [{ gorev: 'Başantrenör', ad: 'Gökhan Furkan Veziroğlu' }, { gorev: 'Yardımcı antrenör', ad: 'Ali Aslan' }],
    maclar: [['1. hafta', 'Otokoç Otomotiv VT', 3, 0], ['2. hafta', 'Kiss My Ace', 3, 0], ['3. hafta', 'Bambam Volley', 3, 1], ['4. hafta', 'İllegal VT', 3, 0], ['5. hafta', 'Fireball', 3, 1], ['6. hafta', 'Veteranlar VT', 2, 3], ['Çeyrek final', 'Kiss My Ace', 3, 0], ['Yarı final', 'Blackbulls', 3, 0], ['Final', 'Veteranlar VT', 1, 3]] },
    { takim: 'Kuvâ-yi Milliye A Takım', sezon: 'Bahar 2024', lig: 'Avrasya Anadolu Volley 1. Lig', derece: 'İkincilik', oyuncular: [
      { no: '0', ad: 'Melih', soyad: 'Çekingen', mevki: 'Orta oyuncu' },
      { no: '1', ad: 'Gökay', soyad: 'Fırıncı', mevki: 'Pasör', gorev: 'Yardımcı kaptan' },
      { no: '2', ad: 'Selvi', soyad: 'Tokat', mevki: 'Pasör çaprazı' },
      { no: '5', ad: 'Ersin', soyad: 'Bakır', mevki: 'Pasör çaprazı' },
      { no: '7', ad: 'Ecren', soyad: 'Parlak', mevki: 'Libero' },
      { no: '9', ad: 'Ali Enes', soyad: 'Küçük', mevki: 'Orta oyuncu' },
      { no: '11', ad: 'Ferhan', soyad: 'Özturhan', mevki: 'Smaçör' },
      { no: '12', ad: 'Tugay', soyad: 'Şenoğlu', mevki: 'Smaçör' },
      { no: '16', ad: 'Zeynep', soyad: 'Hacıkamiloğlu', mevki: 'Pasör çaprazı' },
      { no: '18', ad: 'Emin', soyad: 'Hacıkamiloğlu', mevki: 'Pasör çaprazı' },
      { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör', gorev: 'Kaptan' }
    ], ekip: [{ gorev: 'Başantrenör', ad: 'Gökhan Furkan Veziroğlu' }],
    maclar: [['25 Şubat', 'Voleybol Oyna Diamond', 3, 0], ['1 Mart', 'Eagle Academy VT', 3, 0], ['9 Mart', 'Block Aut VT', 3, 2], ['16 Mart', 'Fireball VT', 2, 3], ['18 Nisan', 'Leylimley VT', 3, 0], ['5 Mayıs', 'Voleybol Oyna Lions', 1, 3], ['12 Mayıs', 'Asya Volley VT', 3, 0], ['18 Mayıs', 'Dinozorlar VT (hükmen)', 3, 0], ['23 Mayıs', 'Volleystars VT', 3, 0], ['Çeyrek final', 'Block Aut VT', 3, 0], ['Yarı final', 'Fireball VT', 3, 1], ['Final', 'Voleybol Oyna Lions', 0, 3]] },
    { takim: 'Kuvâ-yi Milliye A Takım', sezon: 'Güz 2023', lig: 'Hobby Voleybol İstanbul Şampiyonlar Ligi', derece: 'Şampiyonluk', oyuncular: [
      { no: '0', ad: 'Melih', soyad: 'Çekingen', mevki: 'Orta oyuncu' },
      { no: '1', ad: 'Gökay', soyad: 'Fırıncı', mevki: 'Pasör', gorev: 'Yardımcı kaptan' },
      { no: '2', ad: 'Selvi', soyad: 'Tokat', mevki: 'Pasör çaprazı' },
      { no: '4', ad: 'Begüm', soyad: 'Kaptanoğlu', mevki: 'Pasör çaprazı' },
      { no: '5', ad: 'Ersin', soyad: 'Bakır', mevki: 'Pasör çaprazı' },
      { no: '7', ad: 'Ecren', soyad: 'Parlak', mevki: 'Libero' },
      { no: '8', ad: 'Ayda Bilge', soyad: 'Evecen', mevki: 'Libero' },
      { no: '9', ad: 'Ali Enes', soyad: 'Küçük', mevki: 'Orta oyuncu' },
      { no: '11', ad: 'Ferhan', soyad: 'Özturhan', mevki: 'Smaçör' },
      { no: '12', ad: 'Tugay', soyad: 'Şenoğlu', mevki: 'Smaçör' },
      { no: '14', ad: 'Serdar', soyad: 'Uzelli', mevki: 'Pasör' },
      { no: '15', ad: 'Batuhan Görsel', soyad: 'Yalçın', mevki: 'Orta oyuncu' },
      { no: '16', ad: 'Zeynep', soyad: 'Hacıkamiloğlu', mevki: 'Pasör çaprazı' },
      { no: '18', ad: 'Emin', soyad: 'Hacıkamiloğlu', mevki: 'Pasör çaprazı' },
      { no: '23', ad: 'Bilal', soyad: 'Demiröz', mevki: 'Smaçör' },
      { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör', gorev: 'Kaptan' },
      { no: '35', ad: 'Suat Can', soyad: 'Şimşek', mevki: 'Orta oyuncu' }
    ], ekip: [{ gorev: 'Başantrenör', ad: 'Gökhan Furkan Veziroğlu' }],
    maclar: [['1. hafta', 'Phenix VT', 3, 0], ['2. hafta', 'Veteranlar VT', 3, 0], ['3. hafta', 'Komodo Ejderleri', 3, 0], ['4. hafta', 'Happy Hour', 3, 2], ['5. hafta', 'Opet', 3, 0], ['Çeyrek final', 'Eşsiz VT', 3, 1], ['Yarı final', 'Volleybulls', 3, 0], ['Final', 'Veteranlar VT', 3, 0]] }
  ],
  /* ikon: tarihce.html içindeki IKON adları. kupa: true ise geniş ve renkli gösterilir; foto, oran (genişlik/yükseklik, varsayılan 3/2) ve oduller isteğe bağlı */
  /* Forma tarihimiz: eskiden yeniye. zemin: 'koyu' (lacivert sahne) ya da 'acik'. Görseller 5:6, şeffaf zeminli. İsteğe bağlı, sezonda tanitim: { proje (bağlantı), gorseller: [[dosya, açıklama]] }; formada tanitim: [görsel sırası, 0'dan] */
  formaTarihi: [
    { sezon: 'Güz 2023 - Bahar 2024', ligler: ['Hobby Voleybol İstanbul Şampiyonlar Ligi', 'Avrasya Anadolu Volley 1. Lig'], formalar: [
      { ad: 'Birinci forma', renk: 'Beyaz', zemin: 'koyu', on: 'img/formalar/2023-beyaz-on.webp', arka: 'img/formalar/2023-beyaz-arka.webp',
        metin: 'Kulübümüzün ilk forması. Göğsünde ilk amblemimizi ve Atatürk’ün imzasını, ön yüzünde Atatürk’ün portresini taşıyor. Kollarından lacivert şeritler iniyor.',
        kunye: [['Marka', 'ekolsport'], ['Destekçilerimiz', 'Naz Media, FUSKA, OceanusLighting']] },
      { ad: 'İkinci forma', renk: 'Kırmızı', zemin: 'acik', on: 'img/formalar/2023-kirmizi-on.webp', arka: 'img/formalar/2023-kirmizi-arka.webp',
        metin: 'Birinci formayla aynı tasarımın kırmızı hâli. Portre koyu kırmızıya döndü; kol şeritleri, isim ve numara beyaz oldu.',
        kunye: [['Marka', 'ekolsport'], ['Destekçilerimiz', 'Naz Media, FUSKA, OceanusLighting']] }
    ] },
    { sezon: 'Güz 2024', ligler: ['Hobby Voleybol İstanbul Süper Ligi'], formalar: [
      { ad: 'Birinci forma', renk: 'Bordo', zemin: 'koyu', on: 'img/formalar/2024-bordo-on.webp', arka: 'img/formalar/2024-bordo-arka.webp',
        metin: 'Bordo zemin üzerine altın detaylar, polo yaka ve göğüste altın amblemimiz. Millî Mücadele’nin iki simgesini, Samsun’u ve Ankara’yı bir araya getiriyor.',
        kunye: [['Ön yüzde', 'Atatürk’ün Samsun’daki heykelinin silueti'], ['Arka yüzde', 'Ankara’daki 1. TBMM binası'], ['Ensede', 'Harbiye Marşı’ndan, el yazısıyla iki dize'], ['Destekçilerimiz', 'GF Koçluk'], ['Tasarım', 'Baran Arslan']] },
      { ad: 'İkinci forma', renk: 'Mavi', zemin: 'acik', on: 'img/formalar/2024-mavi-on.webp', arka: 'img/formalar/2024-mavi-arka.webp',
        metin: 'Kolsuz kesimi ve altın biyeleriyle mavi formamız. Göğsünde ve ensesinde, Mustafa Kemal Atatürk’ün farklı imzalarını taşıyor.',
        kunye: [['Ön yüzde', 'Atatürk’ün Kocatepe’de yürüdüğü siluet'], ['Arka yüzde', 'Atatürk’ün portresi'], ['Destekçilerimiz', 'GF Koçluk'], ['Tasarım', 'Baran Arslan']] }
    ] },
    { sezon: 'Bahar 2025', ligler: ['A Takım: Avrasya Premier Ligi', 'KVM Doğa Ata: Avrasya 1. Ligi'], formalar: [
      { ad: 'Birinci forma', renk: 'Kırmızı', zemin: 'acik', on: 'img/formalar/2025-kirmizi-on.webp', arka: 'img/formalar/2025-kirmizi-arka.webp',
        metin: 'Kırmızı zemin, göğüste beyaz bant, lacivert yaka ve manşetler. #ORuhÖlmez sloganımızı ilk kez bu sezon kullandık.',
        kunye: [['Desende', 'Mustafa Kemal Paşa ve diğer paşaların, Millî Mücadele’de Kuvâ-yi Milliye direnişçileriyle görüntüsünün silueti'], ['Ensede', 'Harbiye Marşı’ndan iki dize ve #ORuhÖlmez sloganı'], ['A Takım destekçimiz', 'VZR Group'], ['KVM Doğa Ata destekçilerimiz', 'Tünelmak, Enda, Angelica Coffee ve Endalight'], ['Tasarım', 'Baran Arslan']] },
      { ad: 'İkinci forma', renk: 'Lacivert', zemin: 'acik', on: 'img/formalar/2025-mavi-on.webp', arka: 'img/formalar/2025-mavi-arka.webp',
        metin: 'Birinci formamızla aynı deseni taşıyan lacivert forma. Yakası ve manşetleri kırmızı, numarası kırmızı konturlu.',
        kunye: [['Desende', 'Mustafa Kemal Paşa ve diğer paşaların, Millî Mücadele’de Kuvâ-yi Milliye direnişçileriyle görüntüsünün silueti'], ['Ensede', 'Harbiye Marşı’ndan iki dize ve #ORuhÖlmez sloganı'], ['A Takım destekçimiz', 'VZR Group'], ['KVM Doğa Ata destekçilerimiz', 'Tünelmak, Enda, Angelica Coffee ve Endalight'], ['Tasarım', 'Baran Arslan']] }
    ] },
    { sezon: 'Güz 2025 - Bahar 2026', ligler: ['A Takım: Avrasya Premier Ligi', 'KVM Doğa Ata: Avrasya 1. Ligi (Güz 2025), Avrasya Premier Ligi (Bahar 2026)'], formalar: [
      { ad: 'Çubuklu', renk: 'Kırmızı-lacivert', zemin: 'acik', on: 'img/formalar/2026-cubuklu-on.webp', arka: 'img/formalar/2026-cubuklu-arka.webp',
        metin: 'Birinci formamız. Kırmızı ve lacivert çubukları altın çizgiler ayırıyor, yaka ve manşetler de altın.',
        kunye: [['Desende', 'Mustafa Kemal Paşa çizimi, Ay-Yıldız ve Anadolu’nun öğelerini içeren bir motif'], ['Kolda', 'Cumhuriyetimizin 102. yılı logosu'], ['Ensede', 'Harbiye Marşı’ndan iki dize ve #ORuhÖlmez sloganı'], ['Tasarım', 'Baran Arslan']] },
      { ad: 'Müdafaa', tanitim: [0, 1], renk: 'Bej', zemin: 'koyu', on: 'img/formalar/2026-mudafaa-on.webp', arka: 'img/formalar/2026-mudafaa-arka.webp',
        metin: 'İkinci formamız. Açık bej zemin üzerine kahverengi detaylar taşıyor.',
        kunye: [['Desende', 'Çelenklerin arasında Mustafa Kemal Paşa çizimi, Zeybek figürü ve Ay-Yıldız'], ['Kollarda', 'Cumhuriyetimizin 102. yılı logosu ve Atatürk’ün imzası'], ['Ensede', 'Harbiye Marşı’ndan iki dize ve #ORuhÖlmez sloganı'], ['Marka', 'Hummel'], ['Tasarım', 'Baran Arslan']] },
      { ad: 'Asalet', tanitim: [1, 2], renk: 'Lacivert', zemin: 'acik', on: 'img/formalar/2026-asalet-on.webp', arka: 'img/formalar/2026-asalet-arka.webp',
        metin: 'Üçüncü formamız. Lacivertin iki tonundan çubuklar ve altın detaylar taşıyor.',
        kunye: [['İlham', 'Fenerbahçe Spor Kulübü Futbol A Takımı’nın 2025-26 sezonundaki üçüncü forması'], ['Kollarda', 'Cumhuriyetimizin 102. yılı logosu ve Atatürk’ün imzası'], ['Ensede', 'Harbiye Marşı’ndan iki dize ve #ORuhÖlmez sloganı'], ['Marka', 'Hummel'], ['Tasarım', 'Baran Arslan']] }
    ], tanitim: { proje: 'https://www.behance.net/gallery/243001201/Kuva-yi-Milliye-VT-x-Hummel-Official-Kits-Design', gorseller: [
      ['img/formalar/2026-tanitim-1.webp', 'Müdafaa forması tanıtımı: “Gücümüzü mazimizden aldık.”'],
      ['img/formalar/2026-tanitim-2.webp', 'Müdafaa ve Asalet formaları tanıtımı: “Müdafaa ruhuyla tasarladık.”'],
      ['img/formalar/2026-tanitim-3.webp', 'Asalet forması tanıtımı: “Farkımızı gösterdik.”']
    ] } },
    { sezon: 'Güz 2026 - Bahar 2027', ligler: ['“Her çizgide bir miras”', 'KVM Doğa Ata: Avrasya 1. Ligi'], formalar: [
      { ad: 'Çubuklu', tanitim: [0, 1, 2, 3, 4], renk: 'Kırmızı-lacivert', zemin: 'acik', on: 'img/formalar/2027-cubuklu-on.webp', arka: 'img/formalar/2027-cubuklu-arka.webp',
        metin: 'KVM Doğa Ata’nın birinci forması. Kırmızı ve mavi çubuklarını beyaz yaka, manşet ve biyeler tamamlıyor.',
        kunye: [['Desende', 'Mavi çubuklarda, Atatürk’ün gözleriyle takımımızın simgesi kurdun yüzü iç içe'], ['Ensede', 'Atatürk’ün Kuvâ-yi Milliye teşkilatı hakkındaki sözü ve #ORuhÖlmez sloganı'], ['Marka', 'Hummel'], ['Destekçilerimiz', 'Klinik 119, Osmanoğulları Teknik Hırdavat, Asfalya Sigorta, Teron ve MindUp'], ['Tasarım', 'Baran Arslan']] },
      { ad: 'Alternatif', tanitim: [0, 5, 6, 7], renk: 'Yeşil', zemin: 'acik', on: 'img/formalar/2027-yesil-on.webp', arka: 'img/formalar/2027-yesil-arka.webp',
        metin: 'Doğa Ata’daki gençlerin, Kuvâ-yi Milliye ile birleşmeden önce giydiği formanın günümüze uyarlanmış hâli.',
        kunye: [['Renkte', 'Doğa Ata Konakları’nın yeşili'], ['Desende', 'Doğayı simgeleyen yapraklar'], ['Ensede', 'Doğa Ata Konakları’nın koordinatları ve #ORuhÖlmez sloganı'], ['Marka', 'Hummel'], ['Destekçilerimiz', 'Klinik 119, Osmanoğulları Teknik Hırdavat, Asfalya Sigorta, Teron ve MindUp'], ['Tasarım', 'Baran Arslan']] }
    ], tanitim: { gorseller: [
      ['img/formalar/2027-tanitim-1.webp', 'Çubuklu ve yeşil forma tanıtımı: “Her çizgide bir miras.”'],
      ['img/formalar/2027-tanitim-2.webp', 'Çubuklu forma tanıtımı: “Ruh, detaylarda saklı.”'],
      ['img/formalar/2027-tanitim-3.webp', 'Çubuklu formanın arkası'],
      ['img/formalar/2027-tanitim-4.webp', 'Çubuklu formanın ense detayı'],
      ['img/formalar/2027-tanitim-5.webp', 'Çubuklu formanın kumaşındaki göz deseni'],
      ['img/formalar/2027-tanitim-6.webp', 'Yeşil forma tanıtımı: “Aile olmanın gururu.”'],
      ['img/formalar/2027-tanitim-7.webp', 'Yeşil formanın arkası'],
      ['img/formalar/2027-tanitim-8.webp', 'Yeşil formanın ense detayı']
    ] } }
  ],
  /* Tribün galerisi: ad -> [dosya, açıklama (görme engelli ziyaretçiler ve büyütme için), tarih, fotoğrafı çeken (bilinmiyorsa boş)]. */
  tribun: {
    atki: ['img/tribun/atki.webp', 'Kuvâ-yi Milliye ve O Ruh Ölmez atkılarını havaya kaldıran taraftarlarımız', '21 Haziran 2026', 'İsmail Şahintürk'],
    pankart: ['img/tribun/pankart.webp', 'Tribüne asılmış üç dev pankart: Mustafa Kemal’in askerleriyiz, amblemimiz ve Kuvâ-yi Milliye Ruhu Ölmez', '23 Şubat 2026', 'İsmail Şahintürk'],
    bayrak: ['img/tribun/bayrak.webp', 'Sahanın kenarında dalgalanan dev Kuvâ-yi Milliye bayrağı, önde maçtaki oyuncularımız', '1 Mart 2026', 'İsmail Şahintürk'],
    top: ['img/tribun/top.webp', 'Boyunlarında atkılarıyla maçı izleyen taraftarlarımız, önde düşmekte olan top', '1 Mart 2026', 'İsmail Şahintürk'],
    yedek: ['img/tribun/yedek.webp', 'Yedek kulübemizin arkasında Kuvâ-yi Milliye atkısı açan taraftarlarımız', '17 Haziran 2026', 'Avrasya Voleybol Ligi'],
    yumruk: ['img/tribun/yumruk.webp', 'Yumruğunu ve atkısını havaya kaldırarak sevinen iki taraftarımız', '21 Haziran 2026', 'Avrasya Voleybol Ligi'],
    tesekkur: ['img/tribun/tesekkur.webp', 'Çubuklu formalarıyla tribünü alkışlayan oyuncularımız ve onları alkışlayan taraftarlarımız', '17 Haziran 2026', 'Avrasya Voleybol Ligi'],
    selam: ['img/tribun/selam.webp', 'Kollarını açarak tribünü selamlayan oyuncumuz ve ayaktaki taraftarlarımız', '21 Haziran 2026', 'İsmail Şahintürk']
  },
  /* duvar kâğıtları: gorsel sayfadaki küçük önizleme, dosya indirilen tam boy görsel, isim inen dosyanın adı */
  duvarKagitlari: {
    telefon: [
      { ad: 'Kırmızı', gorsel: 'img/duvar/telefon-kirmizi.webp', dosya: 'indir/kvm-duvar-kagidi-telefon-kirmizi.jpg', isim: 'kvm-duvar-kagidi-telefon-kirmizi.jpg', alt: 'Kırmızı zeminde Kuvâ-yi Milliye amblemi ve #ORuhÖlmez' },
      { ad: 'Lacivert', gorsel: 'img/duvar/telefon-lacivert.webp', dosya: 'indir/kvm-duvar-kagidi-telefon-lacivert.jpg', isim: 'kvm-duvar-kagidi-telefon-lacivert.jpg', alt: 'Lacivert zeminde Kuvâ-yi Milliye Doğa Ata amblemi ve #ORuhÖlmez' },
      { ad: 'Çubuklu', gorsel: 'img/duvar/telefon-cubuklu.webp', dosya: 'indir/kvm-duvar-kagidi-telefon-cubuklu.jpg', isim: 'kvm-duvar-kagidi-telefon-cubuklu.jpg', alt: 'Forma kumaşı üzerinde bir yanı kırmızı, bir yanı göz desenli lacivert zemin ve Kuvâ-yi Milliye Doğa Ata amblemi' },
      { ad: 'Yeşil', gorsel: 'img/duvar/telefon-yesil.webp', dosya: 'indir/kvm-duvar-kagidi-telefon-yesil.jpg', isim: 'kvm-duvar-kagidi-telefon-yesil.jpg', alt: 'Yeşil yaprak deseni üzerinde bozkurt ve Doğa Ata yazısı' },
      { ad: 'Tribün', gorsel: 'img/duvar/telefon-tribun.webp', dosya: 'indir/kvm-duvar-kagidi-telefon-tribun.jpg', isim: 'kvm-duvar-kagidi-telefon-tribun.jpg', alt: 'Karanlık salonda üç dev pankartımız, altında amblemimiz ve #ORuhÖlmez' }
    ],
    bilgisayar: [
      { ad: 'Kırmızı', gorsel: 'img/duvar/bilgisayar-kirmizi.webp', dosya: 'indir/kvm-duvar-kagidi-bilgisayar-kirmizi.jpg', isim: 'kvm-duvar-kagidi-bilgisayar-kirmizi.jpg', alt: 'Kırmızı zeminde Kuvâ-yi Milliye amblemi ve #ORuhÖlmez' },
      { ad: 'Lacivert', gorsel: 'img/duvar/bilgisayar-lacivert.webp', dosya: 'indir/kvm-duvar-kagidi-bilgisayar-lacivert.jpg', isim: 'kvm-duvar-kagidi-bilgisayar-lacivert.jpg', alt: 'Lacivert zeminde Kuvâ-yi Milliye Doğa Ata amblemi ve #ORuhÖlmez' },
      { ad: 'Yeşil', gorsel: 'img/duvar/bilgisayar-yesil.webp', dosya: 'indir/kvm-duvar-kagidi-bilgisayar-yesil.jpg', isim: 'kvm-duvar-kagidi-bilgisayar-yesil.jpg', alt: 'Yeşil yaprak deseni üzerinde bozkurt ve Doğa Ata yazısı' },
      { ad: 'Tribün', gorsel: 'img/duvar/bilgisayar-tribun.webp', dosya: 'indir/kvm-duvar-kagidi-bilgisayar-tribun.jpg', isim: 'kvm-duvar-kagidi-bilgisayar-tribun.jpg', alt: 'Karanlık salonda üç dev pankartımız, altında amblemimiz ve #ORuhÖlmez' }
    ]
  },
  kilometreTaslari: [
    { yil: 2023, tarih: '28 Kasım 2023', ikon: 'bayrak', baslik: 'Kuvâ-yi Milliye VT kuruldu', metin: 'Voleybol antrenörü ve beden eğitimi öğretmeni Harun İskenderoğlu, daha önce hakemlik yaptığı Hobby Voleybol Turnuvası’na bu sefer bir takımla girmeyi düşünüyordu. Bir şeyleri değiştirmek istiyordu ve takımına, devrimci ruhundan ilham aldığı Kuvâ-yi Milliye hareketinin adını verdi. Takımın ilk amblemini, oyunculardan Melih Çekingen tasarladı.', amblem: 'img/tarihce/amblem-2023.webp', alt: 'Kuvâ-yi Milliye’nin 2023’teki ilk amblemi' },
    { yil: 2023, tarih: '28 Kasım 2023', ikon: 'top', baslik: 'İlk idman', metin: 'Kuvâ-yi Milliye, ilk idmanını TEB Ataşehir Anadolu Lisesi’nde yaptı.', foto: 'img/tarihce/ilk-idman-atasehir.webp', oran: '460/337' },
    { yil: 2024, tarih: '24 Şubat 2024', ikon: 'kupa', kupa: true, baslik: 'İlk kupamız', metin: 'TVF Burhan Felek Voleybol Salonu’nda Veteranlar’ı yenerek Hobby Voleybol İstanbul Şampiyonlar Ligi şampiyonu olduk ve tarihimizin ilk kupasını kazandık.', foto: 'img/tarihce/ilk-kupamiz.webp' },
    { yil: 2024, tarih: '29 Haziran 2024', ikon: 'madalya', baslik: 'Avrasya Anadolu Volley 1. Lig’de ikincilik', metin: 'Kuvâ-yi Milliye A Takımımız, Avrasya Anadolu Volley 1. Lig’de final oynadı. Voleybol Oyna Lions maçı 3-0 kazandı, sezonu ikincilikle tamamladık.', foto: 'img/tarihce/volley-1-lig-ikincilik.webp' },
    { yil: 2024, tarih: '19 Ekim 2024', ikon: 'amblem', baslik: 'Yeni amblemimiz', metin: '28 Kasım 2023’teki kuruluşumuzdan beri kullanılan ilk amblemimiz, 19 Ekim 2024’te spor tasarımcısı Cihan Boztepe tarafından tasarlanan ve bugün de kullanılan amblemimiz ile değişti. Bu değişiklikle birlikte, takımımızın renkleri kırmızı-lacivert olarak standardize edildi.', amblem: 'img/tarihce/amblem-2024.webp', alt: 'Kuvâ-yi Milliye’nin bugün de kullanılan amblemi' },
    { yil: 2024, tarih: 'Kasım 2024', ikon: 'dunya', baslik: 'İlk yabancı oyuncumuz', metin: 'Benin pasaportlu Dete Bosco, Kuvâ-yi Milliye formasıyla sahaya çıktı. Kendisi bugüne kadar kulübümüzde oynayan ilk ve tek yabancı oyuncu.' },
    { yil: 2024, tarih: '25 Aralık 2024', ikon: 'madalya', baslik: 'Hobby Voleybol İstanbul Süper Ligi’nde ikincilik', metin: 'Hobby Voleybol İstanbul Süper Ligi’nde bir kez daha Veteranlar ile karşılaştık ve ligi ikinci sırada bitirdik.', foto: 'img/tarihce/super-lig-ikincilik.webp' },
    { yil: 2025, tarih: 'Şubat 2025', ikon: 'megafon', baslik: 'Ligde bir ilk: profesyonel ekip', metin: 'Kulübümüzün idari kadrosuna iletişim ve medya sorumlusu, teknik kadrosuna ise fizyoterapist katıldı. Avrasya Voleybol Ligi tarihinde bunu yapan ilk kulüp olduk.', foto: 'img/tarihce/profesyonel-ekip.webp', oran: '6/5' },
    { yil: 2025, tarih: '25 Şubat 2025', ikon: 'agac', baslik: 'KVM Doğa Ata kuruldu', metin: 'Doğa Ata Konakları’nda voleybol oynayan bir grup genç, Kuvâ-yi Milliye ile güçlerini birleştirdi. Kuvâ-yi Milliye Doğa Ata Takımımız böyle doğdu.', foto: 'img/tarihce/kvm-doga-ata-kuruldu.webp' },
    { yil: 2025, tarih: 'Haziran 2025', ikon: 'madalya', baslik: 'İki takım, iki ilk sezon', metin: 'Kuvâ-yi Milliye A Takımımız, Avrasya Premier Ligi’ndeki ilk sezonunu oynadı. Kuvâ-yi Milliye Doğa Ata ise Avrasya 1. Ligi’ndeki ilk sezonunu üçüncülük madalyasıyla bitirdi.' },
    { yil: 2025, tarih: 'Kasım 2025', ikon: 'forma', baslik: 'Hummel ve CRS Spor ile ilk formalar', metin: 'Hummel Türkiye ve CRS Spor iş birliğiyle hazırlanan ilk formalarımız tanıtıldı.', foto: 'img/tarihce/hummel-ilk-formalar.webp', oran: '1214/686' },
    { yil: 2026, tarih: 'Şubat - Mart 2026', ikon: 'madalya', baslik: 'Aynı anda iki finalde', metin: 'Avrasya Premier Ligi ve Avrasya 1. Ligi’nde aynı anda iki takımla final oynayan ilk ekip olduk. A Takımımız TVF Burhan Felek Voleybol Salonu’nda Veteranlar, Kuvâ-yi Milliye Doğa Ata Takımımız ise Bostancı Rumeli Üniversitesi Spor Salonu’nda Bir Takım İşler karşısında sezonu ikinci tamamladı.', foto: 'img/tarihce/ayni-anda-iki-finalde.webp', oran: '8/9',
      oduller: [['Harun İskenderoğlu', ['Sezonun en iyi oyuncusu', 'Sezonun en çok ace alan oyuncusu']], ['Sevgim Tuncinar', ['Sezonun en iyi pasörü']]] },
    { yil: 2026, tarih: '14 Nisan 2026', ikon: 'hediye', baslik: 'Formamız Yılmaz Büyükerşen’de', metin: 'Eskişehir Sanayi Odası Başkanı Sayın Celalettin Kesikbaş, önceki dönem Eskişehir Büyükşehir Belediye Başkanı Sayın Yılmaz Büyükerşen’e Kuvâ-yi Milliye VT forması hediye etti.', foto: 'img/tarihce/buyukersen.webp', oran: '9/8' },
    { yil: 2026, tarih: '22 Mayıs 2026', ikon: 'canta', baslik: 'Resmi ürünlerimiz satışta', metin: 'İş ortağımız ve tedarikçimiz Qurella’nın katkılarıyla resmi ürünlerimiz internetten satışa sunuldu. Böylece Avrasya Voleybol Ligi tarihinde bir ilke daha imza attık.', foto: 'img/tarihce/resmi-urunler.webp' },
    { yil: 2026, tarih: '21 Haziran 2026', ikon: 'kupa', kupa: true, baslik: 'İlk Avrasya Premier Ligi şampiyonluğumuz', metin: 'Şeytanın bacağını kırdık! TVF Burhan Felek Voleybol Salonu’nda oynadığımız üçüncü finalde, yaklaşık 200 taraftarımızın önünde Gryffindor VT’yi 3-0 yendik ve tarihimizin ilk Avrasya Premier Ligi şampiyonluğunu kazandık. Kuvâ-yi Milliye Doğa Ata da ligdeki ilk sezonunda play-off çeyrek finaline yükseldi.', foto: 'img/sampiyonluk.webp' },
    { yil: 2026, tarih: 'Haziran 2026', ikon: 'yildiz', baslik: 'Dört ödüllü rekor', metin: 'Kurucumuz ve oyuncumuz Harun İskenderoğlu, Avrasya Premier Ligi’nde dört ödülü birden alarak rekor kırdı. Oyuncumuz Gamze Yılmaz da sezonun en iyi pasörü seçildi.',
      oduller: [['Harun İskenderoğlu', ['Sezonun en iyi erkek oyuncusu', 'Sezonun en fazla ace alan oyuncusu', 'Sezonun en skorer erkek oyuncusu', 'Final maçının en değerli oyuncusu']], ['Gamze Yılmaz', ['Sezonun en iyi pasörü']]] },
    { yil: 2026, tarih: '27 Eylül 2026', ikon: 'kupa', kupa: true, baslik: 'Türkiye Şampiyonası kupası bizim', metin: 'Gaziantep’te oynanan Volleylig Türkiye Şampiyonası maçında Rumble VT’yi 3-2 yendik ve gazi şehrimizden İstanbul’a kupayla döndük.', foto: 'img/tarihce/gaziantep-kupa.webp' },
    { yil: 2026, tarih: '4 Ekim 2026', ikon: 'kupa', baslik: 'Volleyfest birinciliği', metin: 'Kuvâ-yi Milliye Doğa Ata, Avrasya Sportif Faaliyetler’in düzenlediği Volleyfest’te oynadığı bütün maçları kazandı ve organizasyonu birinci bitirdi.', foto: 'img/tarihce/volleyfest-birincilik.webp' },
    { yil: 2026, tarih: 'Kasım 2026', ikon: 'ev', baslik: 'Atatürk’ün doğduğu evde', metin: 'Kurucumuz Harun İskenderoğlu ve eski idari menajerimiz Gökhan Furkan Veziroğlu, takımımız adına Mustafa Kemal Atatürk’ün Selanik’te doğduğu evi ziyaret etti.', foto: 'img/haber/selanik.webp' },
    { yil: 2027, tarih: 'Ocak 2027', ikon: 'ekran', baslik: 'Resmi internet sitemiz yayında', metin: 'Kuvâ-yi Milliye, resmi internet sitesini yayına sundu ve Avrasya Voleybol Ligi tarihinde bir ilki daha gerçekleştirdi.' }
  ],
  yonetim: [
    { ad: 'Harun İskenderoğlu', gorev: 'Kurucu', foto: 'img/kadro/harun-iskenderoglu.webp' },
    { ad: 'Taha Kösenk', gorev: 'Kuvâ-yi Milliye Doğa Ata takım kaptanı', foto: 'img/kadro/taha-kosenk.webp' },
    { ad: 'Sevgim Tuncinar', gorev: 'Kuvâ-yi Milliye Doğa Ata yardımcı kaptanı', foto: 'img/kadro/sevgim-tuncinar.webp' },
    { ad: 'Baran Arslan', gorev: 'İletişim ve pazarlama sorumlusu', foto: '' }
  ],
  gecmisYonetim: [
    { ad: 'Elif Kesikbaş', gorev: 'Kuvâ-yi Milliye A Takım kaptanı' },
    { ad: 'Gökhan Furkan Veziroğlu', gorev: 'Kuvâ-yi Milliye A Takım idari menajeri' },
    { ad: 'Fırat Çekerkeskin', gorev: 'Kuvâ-yi Milliye A Takım yardımcı kaptanı' },
    { ad: 'Ali Enes Küçük', gorev: 'Kuvâ-yi Milliye A Takım yardımcı kaptanı' },
    { ad: 'Gökay Fırıncı', gorev: 'Kuvâ-yi Milliye A Takım yardımcı kaptanı' }
  ],
  /* foto boşsa hazır çizim görünür. Fotoğraf: 720x900, şeffaf arka plan, örn. 'img/kadro/ad-soyad.webp' */
  dogaAtaEkip: [
    { gorev: 'Antrenör', ad: 'Yavuz Kösenk', foto: '' },
    { gorev: 'Antrenör', ad: 'Mesut Yaşar', foto: '' },
    { gorev: 'Fizyoterapist', ad: 'İbrahim Küsdül', foto: '' },
    { gorev: 'Fizyoterapist', ad: 'Mirsad Alkan', foto: '' },
    { gorev: 'İletişim ve Pazarlama Sorumlusu', ad: 'Baran Arslan', foto: '' }
  ],

  /* KVM Quiz soru havuzu: [soru, doğru cevap, yanlış, yanlış, yanlış, cevaptan sonra çıkan bilgi]. Her yarışmada 15 soru rastgele seçilir. */
  quiz: [
    ['Kuvâ-yi Milliye ilk idmanını hangi tarihte yaptı?', '28 Kasım 2023', '24 Şubat 2024', '25 Şubat 2025', '29 Ekim 2023', 'Kuruluş tarihimiz de aynı gün.'],
    ['Kuvâ-yi Milliye’nin kurucusu kim?', 'Harun İskenderoğlu', 'Taha Kösenk', 'Gökay Fırıncı', 'Elif Kesikbaş', 'Kulübümüzü 2023’te Harun İskenderoğlu kurdu.'],
    ['İlk idmanımızı nerede yaptık?', 'TEB Ataşehir Anadolu Lisesi', 'TVF Burhan Felek Voleybol Salonu', 'Bostancı Rumeli Üniversitesi Spor Salonu', 'Caferağa Spor Salonu', 'Her şey TEB Ataşehir Anadolu Lisesi’nde başladı.'],
    ['Tarihimizin ilk kupasını hangi organizasyonda kazandık?', 'Hobby Voleybol İstanbul Şampiyonlar Ligi', 'Volleyfest', 'Avrasya 1. Ligi', 'Avrasya Premier Ligi', '24 Şubat 2024’te Hobby Voleybol İstanbul Şampiyonlar Ligi şampiyonu olduk.'],
    ['İlk kupamızı hangi takımı yenerek kazandık?', 'Veteranlar', 'Gryffindor VT', 'Rumble VT', 'Bir Takım İşler', 'Finali TVF Burhan Felek Voleybol Salonu’nda oynadık.'],
    ['İlk yabancı oyuncumuz Dete Bosco hangi ülkenin pasaportunu taşıyor?', 'Benin', 'Togo', 'Gana', 'Senegal', 'Dete Bosco, Güz 2024 sezonunda formamızı giydi.'],
    ['Kuvâ-yi Milliye Doğa Ata ne zaman kuruldu?', '25 Şubat 2025', '28 Kasım 2023', '29 Haziran 2024', '4 Ekim 2026', 'İkinci takımımız 25 Şubat 2025’te doğdu.'],
    ['Kuvâ-yi Milliye Doğa Ata’ya adını veren “Doğa Ata” nedir?', 'Konut sitesi', 'Spor salonu', 'Lise', 'Doğa parkı', 'Sitenin adı Doğa Ata Konakları. Takımımızın kuruluşu burada voleybol oynayan gençlere dayanıyor.'],
    ['Bahar 2024 kadromuzun liberosu kimdi?', 'Ecren Parlak', 'Selvi Tokat', 'Ayda Bilge Evecen', 'Elif Yurtseven', 'Ecren Parlak iki sezon üst üste 7 numarayı giydi.'],
    ['Nisan 2026’da formamız hangi şehrin önceki dönem büyükşehir belediye başkanına hediye edildi?', 'Eskişehir', 'İzmir', 'Ankara', 'Bursa', 'Formamız Sayın Yılmaz Büyükerşen’e hediye edildi.'],
    ['Resmi ürünlerimiz hangi markanın katkılarıyla satışa çıktı?', 'Qurella', 'Teron', 'MindUp', 'Klinik 119', 'Ürünlerimiz 22 Mayıs 2026’dan beri Qurella’da.'],
    ['İlk Avrasya Premier Ligi şampiyonluğumuzda finaldeki rakibimiz kimdi?', 'Gryffindor VT', 'Veteranlar', 'Spartans', 'Volleystars', 'Finali 3-0 kazandık.'],
    ['İlk Avrasya Premier Ligi şampiyonluğumuzu hangi tarihte kazandık?', '21 Haziran 2026', '22 Mayıs 2026', '14 Nisan 2026', '27 Eylül 2026', 'Şeytanın bacağını Avrasya Voleybol Ligi’ndeki üçüncü finalimizde kırdık.'],
    ['Eylül 2026’daki Türkiye Şampiyonası maçında kimi yendik?', 'Rumble VT', 'Gryffindor VT', 'Veteranlar', 'Jetlag VT', 'Rumble VT’yi 3-2 yenip kupayı İstanbul’a getirdik.'],
    ['Türkiye Şampiyonası kupasını hangi şehirde kazandık?', 'Gaziantep', 'Ankara', 'Adana', 'Eskişehir', '27 Eylül 2026’da Gaziantep’teydik.'],
    ['Harun İskenderoğlu, Haziran 2026’da Avrasya Premier Ligi’nde kaç ödül birden alarak rekor kırdı?', '4', '2', '3', '5', 'En iyi erkek oyuncu, en skorer erkek oyuncu, en fazla ace ve final maçının en değerlisi.'],
    ['Haziran 2026’da Avrasya Premier Ligi’nde sezonun en iyi pasörü seçilen oyuncumuz kim?', 'Gamze Yılmaz', 'Elif Kesikbaş', 'Büşra Uluçay', 'Sinem Parçal', 'Gamze Yılmaz şampiyon kadromuzda 4 numarayı giydi.'],
    ['Kulübümüzün sloganı hangisi?', 'O Ruh Ölmez', 'Ruhunu Göster', 'Hep Birlikte Zafere', 'Tek Yürek Tek Takım', 'Hashtag’imiz de aynı: #ORuhÖlmez'],
    ['Bahar 2026’da şampiyon olan A Takımımızın başantrenörü kimdi?', 'Nağme Aksoy', 'Mesut Yaşar', 'Yavuz Kösenk', 'İbrahim Küsdül', 'Yardımcı antrenörümüz ise Mesut Yaşar’dı.'],
    ['Bahar 2026’da şampiyon olan A Takımımızın kaptanı kimdi?', 'Elif Kesikbaş', 'Müslüm Kalkanoğlu', 'Fırat Çekerkeskin', 'Harun İskenderoğlu', 'Elif Kesikbaş takımımızın liberosuydu.'],
    ['Güz 2026 sezonunda Kuvâ-yi Milliye Doğa Ata’nın kaptanı kim?', 'Taha Kösenk', 'Sevgim Tuncinar', 'Can Harputlu', 'Yavuz Kösenk', 'Yardımcı kaptanımız ise Sevgim Tuncinar.'],
    ['Harun İskenderoğlu’nun forma numarası kaç?', '34', '10', '27', '99', 'Hem A Takım hem Kuvâ-yi Milliye Doğa Ata kadrosunda 34 numarayı giydi.'],
    ['Güz 2026’da Kuvâ-yi Milliye Doğa Ata’da 99 numaralı formayı kim giyiyor?', 'Ali Can', 'Can Sezerer', 'Hamza Akbalık', 'Selçuk Polat', 'Ali Can, takımımızda smaçör oynuyor.'],
    ['AVL Güz 2026 sezonunun ilk maçında kimi yendik?', 'Plaseboo VT', 'Vagabond VT', 'Tigers VT', 'Jetlag VT', '15 Kasım 2026’da sahadan 3-0 galip ayrıldık.'],
    ['Aralık 2026’da hangi takıma karşı 2-0 geriden gelip 3-2 kazandık?', 'Aura Tornado', 'Tigers VT', 'Don Kişotlar Voleybol', 'Voleybol Oyna Chimera', 'Karar setini 15-9 aldık.'],
    ['AVL Güz 2026’da ilk mağlubiyetimizi hangi takıma karşı aldık?', 'Jetlag VT', 'Aura Tornado', 'Vagabond VT', 'Tigers VT', 'Altı galibiyetlik serimiz 27 Aralık 2026’da sona erdi.'],
    ['Aralık 2026’daki Aura Tornado maçında 26 sayı atan oyuncumuz kim?', 'Can Harputlu', 'Ali Enes Küçük', 'Can Sezerer', 'Ali Can', 'Can Harputlu bu maçta 2 de blok yaptı.'],
    ['Kasım 2026’da atkımız, Atatürk’ün doğduğu evde açıldı. Bu ev hangi şehirde?', 'Selanik', 'Manastır', 'Şam', 'Sofya', 'Ziyareti Harun İskenderoğlu ve Gökhan Furkan Veziroğlu yaptı.'],
    ['29 Haziran 2024’te hangi ligin finalinde oynadık?', 'Avrasya 1. Ligi', 'Avrasya Premier Ligi', 'Hobby Voleybol İstanbul Şampiyonlar Ligi', 'Volleylig', 'A Takımımız o sezonu ikinci tamamladı.'],
    ['29 Haziran 2024’teki lig finalinde rakibimiz kimdi?', 'Voleybol Oyna Lions', 'Veteranlar', 'Fireball VT', 'Bir Takım İşler', 'Voleybol Oyna Lions maçı 3-0 kazandı, sezonu ikinci bitirdik.'],
    ['Aralık 2024’te Hobby Voleybol İstanbul Süper Ligi’ni kaçıncı sırada bitirdik?', 'İkinci', 'Birinci', 'Üçüncü', 'Dördüncü', 'Rakibimiz bir kez daha Veteranlar’dı.'],
    ['Şubat 2025’te teknik kadromuza hangi uzman katıldı?', 'Fizyoterapist', 'Diyetisyen', 'Kondisyoner', 'Spor psikoloğu', 'Avrasya Voleybol Ligi’nde bunu yapan ilk kulüp olduk.'],
    ['Kuvâ-yi Milliye Doğa Ata, Avrasya 1. Ligi’ndeki ilk sezonunu kaçıncı bitirdi?', 'Üçüncü', 'Birinci', 'İkinci', 'Dördüncü', 'Bahar 2025 sezonunu üçüncülük madalyasıyla kapattık.'],
    ['A Takımımız, Avrasya Premier Ligi’nde ilk kez hangi sezonda oynadı?', 'Bahar 2025', 'Güz 2025', 'Bahar 2026', 'Bahar 2024', 'Üç sezon sonra aynı ligde şampiyon olduk.'],
    ['A Takımımız, Avrasya Premier Ligi’ndeki ilk sezonunda hangi aşamada elendi?', 'Play-off çeyrek finali', 'Play-off yarı finali', 'Final', 'Grup aşaması', 'Bahar 2025’te çeyrek finalde veda ettik, bir sonraki sezon final oynadık.'],
    ['Bahar 2025’te A Takımımızın kaptanı kimdi?', 'Harun İskenderoğlu', 'Elif Kesikbaş', 'Ferhan Özturhan', 'Şaban Yusufoğlu', 'Yardımcı kaptanımız Ferhan Özturhan’dı.'],
    ['Bahar 2025’te Kuvâ-yi Milliye Doğa Ata’nın ilk kaptanı kim oldu?', 'Taha Kösenk', 'Sevgim Tuncinar', 'Yavuz Kösenk', 'Selçuk Polat', 'Yardımcı kaptanımız Sevgim Tuncinar’dı.'],
    ['Bahar 2025’te Kuvâ-yi Milliye Doğa Ata’nın antrenörü kimdi?', 'Harun İskenderoğlu', 'Mesut Yaşar', 'Nağme Aksoy', 'Ali Aslan', 'Harun İskenderoğlu aynı sezon A Takımımızda oynuyordu.'],
    ['Bahar 2025’te takımlarımızın idari menajeri kimdi?', 'Gökhan Furkan Veziroğlu', 'İbrahim Küsdül', 'Ali Aslan', 'Mesut Yaşar', 'Gökhan Furkan Veziroğlu iki takımımızda da görev aldı.'],
    ['Güz 2025’te Kuvâ-yi Milliye Doğa Ata’nın kaptanıyken A Takımımızı da çalıştıran isim kimdi?', 'Harun İskenderoğlu', 'Taha Kösenk', 'Mesut Yaşar', 'Nağme Aksoy', 'O sezon iki takımımız da final oynadı.'],
    ['Güz 2025’te Kuvâ-yi Milliye Doğa Ata’nın başantrenörü kimdi?', 'Mesut Yaşar', 'İsmail Güvenç', 'Harun İskenderoğlu', 'Yavuz Kösenk', 'Yardımcı antrenörümüz İsmail Güvenç’ti.'],
    ['Bahar 2026’da Kuvâ-yi Milliye Doğa Ata’nın başantrenörü kimdi?', 'Yavuz Kösenk', 'Mesut Yaşar', 'Nağme Aksoy', 'İsmail Güvenç', 'Takımımız o sezon play-off çeyrek finaline yükseldi.'],
    ['Avrasya Voleybol Ligi’ndeki ilk maçımızda kimi yendik?', 'Voleybol Oyna Diamond', 'Eagle Academy VT', 'Volleystars VT', 'Dinozorlar VT', '25 Şubat 2024’teki maçı 3-0 kazandık, bir gün önce de ilk kupamızı almıştık.'],
    ['Bahar 2025’te A Takımımızda 77 numaralı formayı kim giydi?', 'Arda Foster', 'Aykan Çetinkaya', 'Yakup Karakoç', 'Bedirhan Günaydın', 'Arda Foster o sezon smaçör oynadı.'],
    ['Ömer Faruk Yazman, Güz 2024’ten Bahar 2026’ya kadar bu numaralardan hangisini giymedi?', '14', '23', '54', '98', 'Güz 2024’te 98, Bahar 2025’te 54, sonraki sezonlarda 23 numarayı giydi.'],
    ['Güz 2025’te iki takımımızda da 13 numarayı giyen oyuncular kimlerdi?', 'Elif Kesikbaş ve Sevgim Tuncinar', 'Merve Yantaç ve Ümmü Benli', 'Sinem Parçal ve Ezgi Mediçeler', 'Zeynep Aydın ve Gizem Okumuş', 'Elif Kesikbaş A Takımımızda, Sevgim Tuncinar Kuvâ-yi Milliye Doğa Ata’da oynadı.'],
    ['Bahar 2025’ten Bahar 2026’ya üç sezon üst üste A Takımımızın 19 numarası kimdi?', 'Ufuk Boran Kaçar', 'Alper Turhanoğlu', 'Talha Ergi', 'Can Göksu', 'Ufuk Boran Kaçar orta oyuncumuzdu.'],
    ['Bahar 2024’teki Fireball VT yarı finalinde maçın en değerli oyuncusu kim seçildi?', 'Tugay Şenoğlu', 'Harun İskenderoğlu', 'Ferhan Özturhan', 'Melih Çekingen', 'Tugay Şenoğlu 12 numaralı smaçörümüzdü.'],
    ['Ali Enes Küçük, Kuvâ-yi Milliye Doğa Ata’da hangi numarayı giyiyor?', '9', '5', '14', '21', 'Ali Enes Küçük, Güz 2025’ten beri 9 numara.'],
    ['Kuvâ-yi Milliye Doğa Ata’nın Güz 2026 kadrosundaki en uzun boylu oyuncu kim?', 'Can Sezerer', 'Ali Enes Küçük', 'Ezgi Mediçeler', 'Ali Can', 'Orta oyuncumuz Can Sezerer 190 cm boyunda.'],
    ['Güz 2026’da Kuvâ-yi Milliye Doğa Ata’nın 1 numaralı liberosu kim?', 'Melis Gümrükçü', 'Ayşe Sıla Karagöz', 'Zeynep Ece Kağnıcı', 'Gizem Okumuş', 'Kadromuzdaki diğer libero Alp Kutay Günaltay.'],
    ['Güz 2025 sezonunda Kuvâ-yi Milliye Doğa Ata’nın finaldeki rakibi kimdi?', 'Bir Takım İşler', 'Veteranlar', 'Rumble VT', 'Gryffindor VT', 'Avrasya 1. Ligi finalini Bostancı Rumeli Üniversitesi Spor Salonu’nda oynadık.'],
    ['Güz 2025 sezonunda A Takımımızın Avrasya Premier Ligi finalindeki rakibi kimdi?', 'Veteranlar', 'Gryffindor VT', 'Bir Takım İşler', 'Rumble VT', 'Aynı dönemde iki takımla final oynayan ilk ekip olduk.'],
    ['Güz 2025’te Avrasya 1. Ligi’nde sezonun en iyi pasörü seçilen oyuncumuz kim?', 'Sevgim Tuncinar', 'Selçuk Polat', 'Gizem Okumuş', 'Ümmü Benli', 'Harun İskenderoğlu da sezonun en iyi oyuncusu seçildi.'],
    ['Kuvâ-yi Milliye Doğa Ata, Ekim 2026’da hangi organizasyonu birinci bitirdi?', 'Volleyfest', 'Hobby Voleybol İstanbul Şampiyonlar Ligi', 'Türkiye Şampiyonası', 'Avrasya 1. Ligi', 'Takımımız oynadığı bütün maçları kazandı.'],
    ['Güz 2026 formalarımız hangi sloganla tanıtıldı?', 'Her Çizgide Bir Miras', 'Her Formada Bir Zafer', 'Kurdun İzinde Yürü', 'Çubuklunun Gücü Adına', 'Formalarımız 4 Aralık 2026’da tanıtıldı.'],
    ['Kuvâ-yi Milliye Doğa Ata’nın Güz 2026 alternatif forması hangi renkte?', 'Yeşil', 'Siyah', 'Beyaz', 'Sarı', 'Formada kök, hikâye ve yaprak teması var.'],
    ['Kasım 2026’daki 3-0’lık Tigers VT galibiyetinde maçın en değerli oyuncusu kimdi?', 'Harun İskenderoğlu', 'Can Harputlu', 'Ali Enes Küçük', 'Taha Kösenk', 'Harun İskenderoğlu 6 ace ve 2 blokla 19 sayı üretti.'],
    ['2-0’dan döndüğümüz Aura Tornado maçının en değerli oyuncusu kimdi?', 'Selçuk Polat', 'Can Harputlu', 'Ali Enes Küçük', 'Sevgim Tuncinar', 'Pasörümüz Selçuk Polat, üçüncü setten itibaren dönüşte büyük pay sahibiydi.'],
    ['Aralık 2026’daki Voleybol Oyna Chimera maçının en değerli oyuncusu kimdi?', 'Ezgi Mediçeler', 'Can Harputlu', 'Ali Enes Küçük', 'Ümmü Benli', 'Maçı 3-1 kazanıp beşte beş yaptık.'],
    ['2026 yılında kulüp olarak kaç kez kürsüye çıktık?', '5', '3', '4', '6', 'Üç birincilik ve iki ikincilik kazandık.'],
    ['Destekçilerimizden hangisi protein kahvesi üretiyor?', 'MindUp', 'Teron', 'Asfalya Sigorta', 'Klinik 119', 'MindUp, Aralık 2026’da ailemize katıldı.'],
    ['Bahar 2026’da şampiyon olan A Takımımızın yardımcı kaptanı kimdi?', 'Fırat Çekerkeskin', 'Müslüm Kalkanoğlu', 'Alper Turhanoğlu', 'Mert Yılmaz', 'Fırat Çekerkeskin 1 numaralı formayı giydi.'],
    ['Kuvâ-yi Milliye’nin ilk sezonu hangisiydi?', 'Güz 2023', 'Bahar 2024', 'Güz 2024', 'Bahar 2025', 'İlk sezonumuzu şampiyonlukla tamamladık.'],
    ['Güz 2023’teki ilk sezonumuzda takım kaptanı kimdi?', 'Harun İskenderoğlu', 'Gökay Fırıncı', 'Ferhan Özturhan', 'Ali Enes Küçük', 'Harun İskenderoğlu o sezon da 34 numarayı giydi.'],
    ['İlk üç sezonumuzda takımımızın yardımcı kaptanı kimdi?', 'Gökay Fırıncı', 'Ferhan Özturhan', 'Serdar Uzelli', 'Emin Hacıkamiloğlu', 'Gökay Fırıncı, Güz 2023’ten Güz 2024’e kadar 1 numaralı pasörümüzdü.'],
    ['İlk üç sezonumuzda takımımızın başantrenörü kimdi?', 'Gökhan Furkan Veziroğlu', 'Harun İskenderoğlu', 'Nağme Aksoy', 'Mesut Yaşar', 'İlk şampiyonluğumuzda da takımın başında o vardı.'],
    ['İlk sezonumuzu hangi karneyle tamamladık?', '8 maçta 8 galibiyet', '8 maçta 7 galibiyet', '10 maçta 8 galibiyet', '6 maçta 6 galibiyet', 'Güz 2023’te namağlup şampiyon olduk.'],
    ['Güz 2023’teki ilk lig maçımızda kimi yendik?', 'Phenix VT', 'Opet', 'Happy Hour', 'Komodo Ejderleri', 'Tarihimizin ilk lig maçını 3-0 kazandık.'],
    ['İlk sezonumuzda bizi beş sete zorlayan tek takım hangisiydi?', 'Happy Hour', 'Eşsiz VT', 'Phenix VT', 'Opet', 'Ligin 4. haftasındaki maçı 3-2 kazandık.'],
    ['Güz 2023 play-off çeyrek finalinde kimi eledik?', 'Eşsiz VT', 'Volleybulls', 'Happy Hour', 'Phenix VT', 'Eşsiz VT’yi 3-1 yenip yarı finale çıktık.'],
    ['Güz 2023 play-off yarı finalinde kimi eledik?', 'Volleybulls', 'Eşsiz VT', 'Komodo Ejderleri', 'Opet', 'Volleybulls’u 3-0 yenip finale yükseldik.'],
    ['İlk sezonumuzda Veteranlar’ı kaç kez yendik?', '2', '1', '3', '4', 'Hem ligin 2. haftasında hem finalde 3-0 kazandık.'],
    ['Güz 2023’te takımımızda 0 numaralı formayı kim giydi?', 'Melih Çekingen', 'Suat Can Şimşek', 'Bilal Demiröz', 'Ersin Bakır', 'Melih Çekingen orta oyuncumuzdu.'],
    ['İlk sezonumuzdaki kadromuzun liberoları kimlerdi?', 'Ecren Parlak ve Ayda Bilge Evecen', 'Selvi Tokat ve Begüm Kaptanoğlu', 'Zeynep Hacıkamiloğlu ve Selvi Tokat', 'Begüm Kaptanoğlu ve Ecren Parlak', 'Ecren Parlak 7, Ayda Bilge Evecen 8 numarayı giydi.'],
    ['Güz 2024 sezonunda bizi yenebilen tek takım hangisiydi?', 'Veteranlar VT', 'Fireball', 'Bambam Volley', 'Blackbulls', 'Hem ligin 6. haftasında hem finalde Veteranlar’a kaybettik.'],
    ['Güz 2024’te hem ligde hem play-off çeyrek finalinde yendiğimiz takım hangisiydi?', 'Kiss My Ace', 'Blackbulls', 'İllegal VT', 'Fireball', 'İki maçı da 3-0 kazandık.'],
    ['Güz 2024 play-off yarı finalinde kimi eleyip finale çıktık?', 'Blackbulls', 'Volleybulls', 'Kiss My Ace', 'Eşsiz VT', 'Volleybulls ise bir yıl önceki yarı final rakibimizdi.'],
    ['Güz 2024 sezonunu hangi karneyle tamamladık?', '9 maçta 7 galibiyet', '9 maçta 8 galibiyet', '8 maçta 6 galibiyet', '10 maçta 7 galibiyet', 'Sezonu Hobby Voleybol İstanbul Süper Ligi ikincisi olarak bitirdik.'],
    ['Güz 2024 sezonunu hangi takımı yenerek açtık?', 'Otokoç Otomotiv VT', 'Fireball', 'Bambam Volley', 'İllegal VT', 'İlk haftadan 3-0’lık galibiyetle ayrıldık.'],
    ['İlk yabancı oyuncumuz Dete Bosco, Güz 2024’te hangi numarayı giydi?', '9', '10', '8', '17', 'Dete Bosco o sezon smaçör oynadı.'],
    ['Bugün 9 numara olan Ali Enes Küçük, Güz 2024’te hangi numarayı giydi?', '99', '98', '19', '90', 'O sezon 9 numara Dete Bosco’daydı.'],
    ['Güz 2024’te Gökhan Furkan Veziroğlu’nun yardımcı antrenörü kimdi?', 'Ali Aslan', 'Mesut Yaşar', 'İsmail Güvenç', 'Yavuz Kösenk', 'Ali Aslan, Bahar 2025’te de A Takımımızın antrenörlerindendi.'],
    ['Güz 2024 kadromuzda aynı adı taşıyan üç oyuncu vardı. Bu ad hangisiydi?', 'Elif', 'Zeynep', 'Can', 'Büşra', 'Elif Yurtseven ve Elif Kesikbaş libero, Elif Erginbaş smaçör oynadı.'],
    ['Güz 2023 ve Güz 2024’te 18 numaralı formayı kim giydi?', 'Emin Hacıkamiloğlu', 'Batuhan Görsel Yalçın', 'Zeynep Hacıkamiloğlu', 'Ersin Bakır', 'Emin Hacıkamiloğlu pasör çaprazımızdı.'],
    ['Bahar 2024 play-off çeyrek finalinde kimi eledik?', 'Block Aut VT', 'Fireball VT', 'Asya Volley VT', 'Eagle Academy VT', 'Ligde beş sette yendiğimiz rakibimizi bu kez 3-0 geçtik.'],
    ['Ferhan Özturhan’ın Güz 2023, Güz 2024 ve 2025’in iki sezonunda değişmeyen forma numarası kaçtı?', '11', '12', '15', '21', 'Smaçörümüz 2025’in iki sezonunda yardımcı kaptandı.'],
    ['Şubat 2024 ile Mart 2026 arasında Veteranlar ile kaç kez final oynadık?', '3', '2', '4', '5', 'İlkini biz, sonraki ikisini onlar kazandı.'],
    ['Şampiyon antrenörümüz Nağme Aksoy, bir sezon önce A Takımımızda hangi görevdeydi?', 'Oyuncu', 'Yardımcı antrenör', 'İdari menajer', 'Fizyoterapist', 'Güz 2025’te 6 numaralı pasör çaprazımızdı.'],
    ['Antrenörümüz Yavuz Kösenk, Bahar 2025’te Kuvâ-yi Milliye Doğa Ata’da hangi mevkide oynadı?', 'Orta oyuncu', 'Pasör', 'Libero', 'Smaçör', 'Yavuz Kösenk 15 numarayı giydi.'],
    ['Kulübümüzde üç farklı oyuncunun taşıdığı soyadı hangisi?', 'Kösenk', 'Okumuş', 'Hacıkamiloğlu', 'Kaçar', 'Taha, Yavuz ve Emir Kösenk, Kuvâ-yi Milliye Doğa Ata’da oynadı.'],
    ['Bahar 2024’te ligde kaybettiğimiz hangi takımı yarı finalde yenip finale çıktık?', 'Fireball VT', 'Block Aut VT', 'Leylimley VT', 'Volleystars VT', 'Ligde 3-2 kaybettik, yarı finalde 3-1 kazandık.'],
    ['Kuvâ-yi Milliye Doğa Ata, Güz 2026 sezonuna kaç maçlık galibiyet serisiyle başladı?', '6', '4', '5', '7', 'Seri, 27 Aralık 2026’daki Jetlag VT maçında sona erdi.'],
    ['A Takımımızda kaptanlığı Harun İskenderoğlu’ndan kim devraldı?', 'Elif Kesikbaş', 'Ferhan Özturhan', 'Fırat Çekerkeskin', 'Alper Turhanoğlu', 'Elif Kesikbaş, Güz 2025’ten itibaren kaptanımızdı.'],
    ['Gökhan Furkan Veziroğlu kulübümüzde hangi iki görevi üstlendi?', 'Başantrenör ve idari menajer', 'Kaptan ve başantrenör', 'Fizyoterapist ve idari menajer', 'Yardımcı antrenör ve kaptan', 'İlk üç sezonumuzda başantrenör, Bahar 2025’te idari menajerdi.'],
    ['Bahar 2026’da iki takımımızın da yardımcı antrenörü kimdi?', 'Mesut Yaşar', 'İsmail Güvenç', 'Ali Aslan', 'Taha Kösenk', 'Mesut Yaşar, Güz 2026’da da antrenörlerimizden biri.'],
    ['Güz 2023’teki ilk kadromuzdan hangi iki oyuncu Güz 2026 kadromuzda da yer alıyor?', 'Harun İskenderoğlu ve Ali Enes Küçük', 'Ferhan Özturhan ve Gökay Fırıncı', 'Harun İskenderoğlu ve Ferhan Özturhan', 'Ali Enes Küçük ve Gökay Fırıncı', 'İkisi de bugün Kuvâ-yi Milliye Doğa Ata’da oynuyor.'],
    ['Hangisi Güz 2023’teki ilk sezonumuzda rakibimiz değildi?', 'Kiss My Ace', 'Happy Hour', 'Phenix VT', 'Komodo Ejderleri', 'Kiss My Ace ile Güz 2024’te karşılaştık.'],
    ['Kuvâ-yi Milliye Doğa Ata ilk lig finalini hangi sezonda oynadı?', 'Güz 2025', 'Bahar 2025', 'Bahar 2026', 'Güz 2026', 'Avrasya 1. Ligi’ni ikinci sırada tamamladık.'],
    ['Kulübümüzün iletişim ve pazarlama sorumlusu kim?', 'Baran Arslan', 'Gökhan Furkan Veziroğlu', 'İbrahim Küsdül', 'Mirsad Alkan', 'Baran Arslan aynı zamanda yönetim kurulu üyemiz.']
  ],

  veriTarihi: '29 Aralık 2026',
  ceyrekFinal: 8,
  puanDurumu: [
    { ad: 'Kuvâ-yi Milliye Doğa Ata', o: 7, g: 6, m: 1, a: 19, v: 7, p: 17, logo: 'img/doga-ata.webp', biz: true },
    { ad: 'BTİ Akademi', o: 5, g: 5, m: 0, a: 15, v: 1, p: 15, logo: 'img/rakip/bti-akademi.webp' },
    { ad: 'Jetlag VT', o: 7, g: 4, m: 3, a: 16, v: 12, p: 13, logo: 'img/rakip/jetlag.webp' },
    { ad: 'Maverick VT', o: 6, g: 4, m: 2, a: 14, v: 12, p: 10, logo: 'img/rakip/maverick.webp' },
    { ad: 'Aura Tornado', o: 6, g: 3, m: 3, a: 13, v: 11, p: 10, logo: 'img/rakip/aura-tornado.webp' },
    { ad: 'Tigers VT', o: 7, g: 3, m: 4, a: 12, v: 14, p: 10, logo: 'img/rakip/tigers.webp' },
    { ad: 'Voleybol Oyna Lions', o: 6, g: 3, m: 3, a: 12, v: 12, p: 9, logo: 'img/rakip/vo-lions.webp' },
    { ad: 'Vagabond VT', o: 5, g: 2, m: 3, a: 10, v: 10, p: 7, logo: 'img/rakip/vagabond.webp' },
    { ad: 'Voleybol Oyna Chimera', o: 6, g: 2, m: 4, a: 9, v: 15, p: 6, logo: 'img/rakip/chimera.webp' },
    { ad: 'Don Kişotlar Voleybol', o: 6, g: 2, m: 4, a: 9, v: 14, p: 5, logo: 'img/rakip/don-kisotlar.webp' },
    { ad: 'Plaseboo VT', o: 7, g: 0, m: 7, a: 0, v: 21, p: 0, logo: 'img/rakip/plaseboo.webp' }
  ],

  /* foto: 1080x1350 px, şeffaf arka planlı PNG. Örnek: 'img/kadro/taha-kosenk.png' */
  oyuncular: [
    { no: '1', ad: 'Melis', soyad: 'Gümrükçü', mevki: 'Libero', boy: '169 cm', gorev: '', foto: 'img/kadro/melis-gumrukcu.webp' },
    { no: '3', ad: 'Zeynep Ece', soyad: 'Kağnıcı', mevki: 'Smaçör / Pasör çaprazı', boy: '172 cm', gorev: '', foto: '', ikon: 'kadin' },
    { no: '5', ad: 'Can', soyad: 'Sezerer', mevki: 'Orta oyuncu', boy: '190 cm', gorev: '', foto: 'img/kadro/can-sezerer.webp' },
    { no: '7', ad: 'Ezgi', soyad: 'Mediçeler', mevki: 'Orta oyuncu', boy: '185 cm', gorev: '', foto: 'img/kadro/ezgi-mediceler.webp' },
    { no: '8', ad: 'Gizem', soyad: 'Okumuş', mevki: 'Smaçör / Pasör çaprazı', boy: '170 cm', gorev: '', foto: '', ikon: 'kadin' },
    { no: '9', ad: 'Ali Enes', soyad: 'Küçük', mevki: 'Orta oyuncu / Pasör', boy: '187 cm', gorev: '', foto: 'img/kadro/ali-enes-kucuk.webp' },
    { no: '10', ad: 'Taha', soyad: 'Kösenk', mevki: 'Smaçör / Libero', boy: '175 cm', gorev: 'Kaptan', foto: 'img/kadro/taha-kosenk.webp' },
    { no: '11', ad: 'Hamza', soyad: 'Akbalık', mevki: 'Pasör', boy: '165 cm', gorev: '', foto: 'img/kadro/hamza-akbalik.webp' },
    { no: '13', ad: 'Sevgim', soyad: 'Tuncinar', mevki: 'Pasör / Libero / Smaçör', boy: '160 cm', gorev: 'Yardımcı kaptan', foto: 'img/kadro/sevgim-tuncinar.webp' },
    { no: '14', ad: 'Selçuk', soyad: 'Polat', mevki: 'Pasör', boy: '165 cm', gorev: '', foto: 'img/kadro/selcuk-polat.webp' },
    { no: '15', ad: 'Yavuz', soyad: 'Kösenk', mevki: 'Orta oyuncu / Pasör çaprazı', boy: '175 cm', gorev: '', foto: 'img/kadro/yavuz-kosenk.webp' },
    { no: '21', ad: 'Ümmü', soyad: 'Benli', mevki: 'Smaçör / Pasör çaprazı', boy: '172 cm', gorev: '', foto: 'img/kadro/ummu-benli.webp' },
    { no: '27', ad: 'Can', soyad: 'Harputlu', mevki: 'Smaçör', boy: '176 cm', gorev: '', foto: 'img/kadro/can-harputlu.webp' },
    { no: '34', ad: 'Harun', soyad: 'İskenderoğlu', mevki: 'Smaçör', boy: '183 cm', gorev: '', foto: 'img/kadro/harun-iskenderoglu.webp' },
    { no: '39', ad: 'Alp Kutay', soyad: 'Günaltay', mevki: 'Libero', boy: '175 cm', gorev: '', foto: 'img/kadro/alp-kutay-gunaltay.webp' },
    { no: '99', ad: 'Ali', soyad: 'Can', mevki: 'Smaçör', boy: '185 cm', gorev: '', foto: 'img/kadro/ali-can.webp' }
  ],

  /* yillar: derecenin alındığı her yıl bir kez yazılır, sayı ve çizgi buradan hesaplanır. derece: 1, 2 veya 3 */
  basarilar: {
    foto: 'img/sampiyonluk.webp',
    liste: [
      { ad: 'Avrasya Premier Ligi şampiyonluğu', derece: 1, yillar: [2026] },
      { ad: 'Hobby Voleybol İstanbul Şampiyonlar Ligi şampiyonluğu', derece: 1, yillar: [2024] },
      { ad: 'AVL Türkiye şampiyonluğu', derece: 1, yillar: [2026] },
      { ad: 'Avrasya Premier Ligi ikinciliği', derece: 2, yillar: [2026] },
      { ad: 'Avrasya 1. Ligi ikinciliği', derece: 2, yillar: [2024, 2026] },
      { ad: 'Hobby Voleybol İstanbul Süper Ligi ikinciliği', derece: 2, yillar: [2024] },
      { ad: 'Avrasya 1. Ligi üçüncülüğü', derece: 3, yillar: [2025] }
    ]
  },

  /* { ad, logo: 'img/x.png', link }. Şeffaf PNG: 720x320 px */
  /* link boşsa logo tıklanmaz */
  destekciler: [
    { ad: 'Klinik 119', logo: 'img/destekci/klinik-119.webp', link: '' },
    { ad: 'Osmanoğulları Teknik Hırdavat', logo: 'img/destekci/osmanogullari.webp', link: 'https://www.instagram.com/osmanogullari_hirdavat/' },
    { ad: 'Asfalya Sigorta', logo: 'img/destekci/asfalya-sigorta.webp', link: 'https://asfalyasigorta.com.tr/' },
    { ad: 'Teron', logo: 'img/destekci/teron.webp', link: 'https://teron.com.tr/' },
    { ad: 'MindUp Protein Coffee', logo: 'img/destekci/mind-up.webp', link: 'https://www.mindupcoffee.com/' }
  ],
  tedarikciler: [
    { ad: 'Qurella', logo: 'img/tedarikci/qurella.webp', link: 'https://qurella.com/kvm' },
    { ad: 'Hummel', logo: 'img/tedarikci/hummel.webp', link: 'https://hummel.net/' },
    { ad: 'CRS Spor', logo: 'img/tedarikci/crs-spor.webp', link: 'https://crsspor.com' }
  ]
};
