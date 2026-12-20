export interface PhoneItem {
  label: string;
  display: string;
  href: string;
}

export interface MediaAsset {
  /** Gerçek fotoğraf yüklendiğinde buradaki null değerini dosya yolu ile değiştirin. */
  src: string | null;
  alt: string;
  figureCode: string;
  title: string;
  caption: string;
  aspectNote: string;
  tone: 'obsidian' | 'carbon' | 'graphite' | 'white' | 'slate';
  motif: 'skewer' | 'plate' | 'wrap' | 'interior' | 'table' | 'prep' | 'mezze';
  objectPosition?: string;
}

export interface SignatureFlavor {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  media: MediaAsset;
}

export type GalleryCategory = 'Tümü' | 'Döner & İskender' | 'Sunum & Mezeler' | 'Mekân';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'Tümü'>;
  layout: 'wide' | 'tall' | 'square' | 'landscape';
  media: MediaAsset;
}

export interface VideoReelItem {
  id: string;
  index: string;
  title: string;
  caption: string;
  /** Video yüklendiğinde null değerini yerel /assets/... mp4 yolu ile değiştirin. */
  src: string | null;
  aspectNote: string;
}

export interface ExperiencePillar {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialEntry {
  id: string;
  /** Gerçek müşteri yorumu eklendiğinde doldurun; boş bırakıldığında düzenlenebilir alan olarak gösterilir. */
  quote: string | null;
  author: string | null;
  source: string | null;
  date: string | null;
  placeholderLabel: string;
  placeholderNote: string;
}

export interface OpeningHoursConfig {
  /** İşletme listesinde yalnızca kapanış saati doğrulanmıştır; açılış saati ve gün bazlı çizelge buradan düzenlenebilir. */
  summary: string;
  confirmedClosing: string;
  note: string;
  schedule: Array<{
    dayRange: string;
    hours: string;
  }>;
}

export const RESTAURANT = {
  brandName: 'Vadi Döner Kebap',
  brandUpper: 'VADİ DÖNER KEBAP',
  signageSubtitle: 'Et Döner · İskender',
  slogan: 'Açsan doğru yerdesin!',
  communicationLine: 'Lezzet, kalite, doyum!',
  city: 'Gaziantep',
  district: 'Şehitkamil',
  neighborhood: 'İbrahimli',
  addressLine1: 'İbrahimli, 35003 Nolu Cadde 16/A',
  addressLine2: '27560 Şehitkamil / Gaziantep / Türkiye',
  fullAddress: 'İbrahimli, 35003 Nolu Cadde 16/A, 27560 Şehitkamil / Gaziantep / Türkiye',

  phones: {
    primaryLine: {
      label: 'Çağrı Hattı',
      display: '444 0 275',
      href: 'tel:4440275',
    } as PhoneItem,
    mobile: [
      {
        label: 'Restoran Hattı',
        display: '0533 445 25 27',
        href: 'tel:+905334452527',
      },
      {
        label: 'Sipariş & Bilgi',
        display: '0552 736 36 37',
        href: 'tel:+905527363637',
      },
    ] as PhoneItem[],
  },

  links: {
    onlineMenu: 'https://barkod-alibasak.maydaybilisim.com',
    instagram: 'https://www.instagram.com/vadidonerkebap/',
    threads: 'https://www.threads.com/@vadidonerkebap',
    googleMapsDirections:
      'https://www.google.com/maps/dir/?api=1&destination=Vadi+D%C3%B6ner+Kebap,+%C4%B0brahimli+35003+Nolu+Cadde+16%2FA,+27560+%C5%9Eehitkamil+Gaziantep',
    googleMapsSearch:
      'https://www.google.com/maps/search/?api=1&query=%C4%B0brahimli+35003+Nolu+Cadde+16%2FA+27560+%C5%9Eehitkamil+Gaziantep',
    /** Yemeksepeti mağaza bağlantısı sağlandığında buraya ekleyin. Boşken sipariş modalı telefon numaralarını gösterir. */
    yemeksepetiUrl: '',
    /** İsterseniz Google Haritalar "Paylaş > Harita yerleştir" iframe URL'sini buraya ekleyebilirsiniz. */
    googleMapsEmbedUrl: '',
  },

  openingHours: {
    summary: 'Açılış saatleri güncellenmektedir · Kapanış: 22:30',
    confirmedClosing: '22:30',
    note: 'Mevcut işletme kaydında kapanış saati 22:30 olarak görünmektedir. Günlük açılış saatleri bu alandan kolayca güncellenebilir.',
    schedule: [
      { dayRange: 'Hafta İçi', hours: 'Açılış güncelleniyor — 22:30' },
      { dayRange: 'Hafta Sonu', hours: 'Açılış güncelleniyor — 22:30' },
    ],
  } as OpeningHoursConfig,

  brandLogo: {
    src: '/assets/aistudio/unnamed__86__d0724c2f.webp',
    alt: 'Vadi Et Döner İskender İbrahimli şubesi akşam dış cephe görünümü',
    figureCode: 'İbrahimli Şubesi',
    title: 'Vadi Et Döner İskender',
    caption: 'Gaziantep, 35003 Nolu Cadde üzerindeki akşam cephesi.',
    aspectNote: 'Dış Cephe',
    tone: 'obsidian',
    motif: 'interior',
    objectPosition: 'center 52%',
  } as MediaAsset,
};

export const HERO_VIDEO_SRC = '/assets/aistudio/1220__1__23b83495.mp4';

export const LOCATION_VIDEO_SRC =
  '/assets/aistudio/Vadi_Et_Nerede_____kcoajans___VadiD_ner___Etd_ner___Gaziantep__vadipark__d_ner_93220ef4.mp4';

export const HERO_MEDIA: MediaAsset = {
  src: null,
  alt: 'Vadi Döner Kebap ana sunum fotoğraf alanı — döner ocağı ve sıcak tabak servisi',
  figureCode: 'Görsel 01',
  title: 'Ana Lezzet Karesi',
  caption: 'Döner ocağından sıcak kesim veya imza tabak sunumu — yüksek çözünürlüklü dikey fotoğraf alanı.',
  aspectNote: '4:5',
  tone: 'obsidian',
  motif: 'skewer',
};

export const ABOUT_MEDIA_SECONDARY: MediaAsset = {
  src: '/assets/aistudio/unnamed__77__4620630d.webp',
  alt: 'Vadi Et Döner İskender açık hava terası, ahşap masalar ve salon içi görünümü',
  figureCode: 'Görsel 02',
  title: 'Salon & Teras Atmosferi',
  caption: 'Ahşap masalar, açık hava oturma alanı ve Vadi neon duvarıyla restoran atmosferi.',
  aspectNote: '3:4',
  tone: 'carbon',
  motif: 'interior',
  objectPosition: 'center 72%',
};

export const SIGNATURE_FLAVORS: SignatureFlavor[] = [
  {
    id: 'yaprak-doner',
    index: '01',
    name: 'Pilav Üstü & Yaprak Döner',
    subtitle: 'İnce kesim · Sıcak servis',
    description:
      'İnce dilimlenmiş sıcak yaprak döner; tane tane pilav, köz biber, köpüklü ayran ve günlük eşlikçilerle buluşuyor.',
    media: {
      src: '/assets/aistudio/unnamed__75__c8a3582c.webp',
      alt: 'Pilav üstü yaprak et döner, köpüklü ayran, köz biber ve mezeler',
      figureCode: 'Görsel 03',
      title: 'Pilav Üstü Et Döner',
      caption: 'Köpüklü ayran ve taze mezeler eşliğinde sıcak sunum.',
      aspectNote: '4:3',
      tone: 'obsidian',
      motif: 'skewer',
      objectPosition: 'center 58%',
    },
  },
  {
    id: 'iskender',
    index: '02',
    name: 'İskender',
    subtitle: 'Klasik tabak sunumu',
    description:
      'Özel domates sosu, közlenmiş kırmızı ve yeşil biberi, yanında yoğurduyla sofrada öne çıkan klasik İskender deneyimi.',
    media: {
      src: '/assets/aistudio/unnamed__78__887cc124.webp',
      alt: 'Soslu sıcak İskender tabağı, köz biber ve yanında yoğurt',
      figureCode: 'Görsel 04',
      title: 'İskender',
      caption: 'Soslu et döner, köz biber ve taze yoğurt eşliğinde.',
      aspectNote: '3:4',
      tone: 'graphite',
      motif: 'plate',
      objectPosition: 'center center',
    },
  },
  {
    id: 'et-doner',
    index: '03',
    name: 'Et Döner Porsiyon',
    subtitle: 'Restoran imzası',
    description:
      'Vadi mutfağının odağında yer alan et döner; sıcak lavaş, salata, turşu ve zengin sofra ikramlarıyla servis edilir.',
    media: {
      src: '/assets/aistudio/unnamed__84__18882fcf.webp',
      alt: 'Sıcak lavaşlı et döner porsiyonu, salata, mezeler ve ayran sofrası',
      figureCode: 'Görsel 05',
      title: 'Et Döner Sofrası',
      caption: 'Lavaş eşliğinde bol porsiyon et döner ve masa ikramları.',
      aspectNote: '4:3',
      tone: 'carbon',
      motif: 'table',
      objectPosition: 'center 82%',
    },
  },
  {
    id: 'durum-cesitleri',
    index: '04',
    name: 'Ekmek Arası & Dürüm',
    subtitle: 'Pratik · Doyurucu',
    description:
      'Fırından yeni çıkmış sıcacık pide veya lavaş arasında bol et döner; köz biber ve soğanla doyurucu bir tercih.',
    media: {
      src: '/assets/aistudio/unnamed__82__55877cb4.webp',
      alt: 'Taze pide arası et döner, közlenmiş biber ve arpacık soğan',
      figureCode: 'Görsel 06',
      title: 'Ekmek Arası Et Döner',
      caption: 'Sıcak pide içinde bol et döner ve köz biber sunumu.',
      aspectNote: '4:3',
      tone: 'slate',
      motif: 'wrap',
      objectPosition: 'center center',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'galeri-01',
    category: 'Döner & İskender',
    layout: 'wide',
    media: {
      src: null,
      alt: 'Döner yakın çekim fotoğraf alanı',
      figureCode: 'G-01',
      title: 'Döner Yakın Çekim',
      caption: 'Ocağın önünden doğal ışıkla alınmış doku ve kesim detayı.',
      aspectNote: '16:10',
      tone: 'obsidian',
      motif: 'skewer',
    },
  },
  {
    id: 'galeri-02',
    category: 'Döner & İskender',
    layout: 'tall',
    media: {
      src: null,
      alt: 'İskender sunumu fotoğraf alanı',
      figureCode: 'G-02',
      title: 'İskender Sunumu',
      caption: 'Tabak servisi, sos ve sıcak eşlikçi kompozisyonu.',
      aspectNote: '3:4',
      tone: 'carbon',
      motif: 'plate',
    },
  },
  {
    id: 'galeri-03',
    category: 'Sunum & Mezeler',
    layout: 'square',
    media: {
      src: null,
      alt: 'Hazırlık süreci fotoğraf alanı',
      figureCode: 'G-03',
      title: 'Mutfak Hazırlığı',
      caption: 'Servis öncesi mutfaktaki özenli kesim ve hazırlık anı.',
      aspectNote: '1:1',
      tone: 'graphite',
      motif: 'prep',
    },
  },
  {
    id: 'galeri-04',
    category: 'Mekân',
    layout: 'square',
    media: {
      src: null,
      alt: 'Restoran iç mekân fotoğraf alanı',
      figureCode: 'G-04',
      title: 'Salon & İç Mekân',
      caption: 'Ferah oturma düzeni, masa ve aydınlatma detayları.',
      aspectNote: '1:1',
      tone: 'white',
      motif: 'interior',
    },
  },
  {
    id: 'galeri-05',
    category: 'Sunum & Mezeler',
    layout: 'landscape',
    media: {
      src: null,
      alt: 'Masa sunumu fotoğraf alanı',
      figureCode: 'G-05',
      title: 'Masa Sunumu',
      caption: 'Ana yemek ve eşlikçilerin birlikte oluşturduğu sofra karesi.',
      aspectNote: '16:10',
      tone: 'slate',
      motif: 'table',
    },
  },
  {
    id: 'galeri-06',
    category: 'Sunum & Mezeler',
    layout: 'square',
    media: {
      src: null,
      alt: 'Meze ve yan lezzetler fotoğraf alanı',
      figureCode: 'G-06',
      title: 'Mezeler & Eşlikçiler',
      caption: 'Sofrayı tamamlayan taze garnitür, salata ve yan sunumlar.',
      aspectNote: '1:1',
      tone: 'obsidian',
      motif: 'mezze',
    },
  },
];

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'video-01',
    index: '01',
    title: 'Bir Sofrayı Güzel Yapan Şey Nedir?',
    caption: 'Et döner, eşlikçileri, tereyağı servisi ve Vadi atmosferi.',
    src: '/assets/aistudio/Bir_Sofray__G_zel_Yapan__ey_Nedir_____kcoajans___VadiD_ner___Etd_ner___Gaziantep__vadipark__d_ne_e331d8e6.mp4',
    aspectNote: '9:16',
  },
  {
    id: 'video-02',
    index: '02',
    title: 'Sizin Tercihiniz Hangisi?',
    caption: 'Bol tereyağlı sıcak İskender mi, yoksa taze ekmek arası et döner mi?',
    src: '/assets/aistudio/Sizin_Tercihiniz_Hangisi_____kcoajans___VadiD_ner___Etd_ner___Gaziantep__vadipark__d_ner_9d0df200.mp4',
    aspectNote: '9:16',
  },
  {
    id: 'video-03',
    index: '03',
    title: 'Bizde Misafir Bir Tabak İle Uğurlanmaz!',
    caption: 'Çorba, salata, çiğ köfte, mezeler ve çay ikramıyla Vadi misafirperverliği.',
    src: '/assets/aistudio/Bizde_Misafir_Bir_Tabak__le_U_urlanmaz______kcoajans___VadiD_ner___Etd_ner___Gaziantep__vadipark_ccc35fa8.mp4',
    aspectNote: '9:16',
  },
];

export const EXPERIENCE_MEDIA: MediaAsset = {
  src: '/assets/aistudio/unnamed__83__2222543f.webp',
  alt: 'Tahinli, cevizli ve kaymaklı kabak tatlısı sunumu',
  figureCode: 'Görsel 07',
  title: 'Tatlı Kapanış',
  caption: 'Tahin, ceviz ve kaymak eşliğinde kabak tatlısı.',
  aspectNote: '4:3',
  tone: 'carbon',
  motif: 'table',
  objectPosition: 'center center',
};

export const SOFRA_PHOTOS: MediaAsset[] = [
  {
    src: '/assets/aistudio/unnamed__76__a275e4a4.webp',
    alt: 'Günlük mezeler, çorba, cacık, turşu ve salata ikramları',
    figureCode: 'S-01',
    title: 'Mezeler & İkramlar',
    caption: 'Çorba, salata, cacık, turşu ve patates kızartmasıyla zengin başlangıç.',
    aspectNote: '3:4',
    tone: 'obsidian',
    motif: 'mezze',
    objectPosition: 'center 55%',
  },
  {
    src: '/assets/aistudio/unnamed__80__d0562b1a.webp',
    alt: 'Antep fıstıklı mini pide ikramı',
    figureCode: 'S-02',
    title: 'Fıstıklı İkram',
    caption: 'Antep mutfağından ilham alan fıstıklı sıcak ikram sunumu.',
    aspectNote: '4:3',
    tone: 'carbon',
    motif: 'plate',
    objectPosition: 'center center',
  },
  {
    src: '/assets/aistudio/unnamed__85__9632fc2d.webp',
    alt: 'İnce belli bardakta sıcak Türk çayı',
    figureCode: 'S-03',
    title: 'Çay Keyfi',
    caption: 'Yemeğin sonunda ince belli bardakta taze demlenmiş çay.',
    aspectNote: '3:4',
    tone: 'graphite',
    motif: 'table',
    objectPosition: 'center 62%',
  },
  {
    src: '/assets/aistudio/unnamed__79__bd5b571e.webp',
    alt: 'Lokum eşliğinde köpüklü Türk kahvesi',
    figureCode: 'S-04',
    title: 'Türk Kahvesi',
    caption: 'Sofranın kapanışında lokum eşliğinde sıcak kahve ikramı.',
    aspectNote: '3:4',
    tone: 'obsidian',
    motif: 'table',
    objectPosition: 'center 68%',
  },
  {
    src: '/assets/aistudio/unnamed__81__b7e45186.webp',
    alt: 'Restoran iç salonu, tuğla kemerli duvar ve ahşap masa düzeni',
    figureCode: 'S-05',
    title: 'İç Mekân Detayı',
    caption: 'Tuğla kemerli duvar ve sıcak ahşap oturma düzeni.',
    aspectNote: '3:4',
    tone: 'carbon',
    motif: 'interior',
    objectPosition: 'center center',
  },
];

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    title: 'Özenli Hazırlık',
    description:
      'Her tabak, döner kültürünün gerektirdiği dikkat ve tutarlı sunum anlayışıyla servise hazırlanır.',
  },
  {
    number: '02',
    title: 'Sıcak Restoran Deneyimi',
    description:
      'Ailenizle veya dostlarınızla keyifle oturabileceğiniz, rahat ve özenli bir Gaziantep sofrası.',
  },
  {
    number: '03',
    title: 'Gel-Al ve Paket Servis',
    description:
      'Restoranda servisin yanı sıra telefon veya Yemeksepeti üzerinden kolay sipariş imkânı.',
  },
];

export const TESTIMONIALS: TestimonialEntry[] = [
  {
    id: 'note-1',
    quote: null,
    author: null,
    source: null,
    date: null,
    placeholderLabel: 'Misafir Notu 01',
    placeholderNote: 'Doğrulanmış bir Google veya Instagram misafir yorumu eklendiğinde bu alanda sergilenecektir.',
  },
  {
    id: 'note-2',
    quote: null,
    author: null,
    source: null,
    date: null,
    placeholderLabel: 'Misafir Notu 02',
    placeholderNote: 'Gerçek misafir adı, deneyim notu ve kaynak bilgisi src/data/restaurant.ts üzerinden düzenlenebilir.',
  },
  {
    id: 'note-3',
    quote: null,
    author: null,
    source: null,
    date: null,
    placeholderLabel: 'Misafir Notu 03',
    placeholderNote: 'Restoran deneyiminizi bizimle paylaşmak için Instagram ve Threads hesaplarımızı ziyaret edebilirsiniz.',
  },
];
