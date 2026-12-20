import type { MediaAsset } from './restaurant';

export type MenuCategoryId = 'et-doner' | 'icecekler';

export interface MenuProductOption {
  label: string;
  size?: string;
  price: string | null;
}

export interface MenuProduct {
  id: string;
  category: MenuCategoryId;
  name: string;
  size?: string;
  price?: string | null;
  options: MenuProductOption[];
  media: MediaAsset;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  index: string;
  title: string;
  subtitle: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'et-doner',
    index: '01',
    title: 'Et Döner',
    subtitle: 'Tabak, lavaş, sandviç, kruvasan ve tombik seçenekleri',
  },
  {
    id: 'icecekler',
    index: '02',
    title: 'İçecekler',
    subtitle: 'Soğuk içecek çeşitleri',
  },
];

/**
 * Fiyatı henüz belirtilmeyen seçeneklerde `price: null` tutulur;
 * güncellendiğinde `₺ XXX,XX` biçiminde eklenebilir.
 */
export const MENU_PRODUCTS: MenuProduct[] = [
  // Et Döner
  {
    id: 'sade-doner',
    category: 'et-doner',
    name: 'Sade Döner',
    options: [
      { label: '0,5 Sade Döner', size: '70 gr', price: '₺ 350,00' },
      { label: 'Sade Döner', size: '120 gr', price: '₺ 570,00' },
      { label: '1,5 Sade Döner', size: '150 gr', price: '₺ 675,00' },
      { label: 'Duble Sade Döner', size: '200 gr', price: null },
    ],
    media: {
      src: '/assets/aistudio/img_6ab62f5ce2d9f5.83284012_e0a4ae18.jpg',
      alt: 'Sade Döner — lavaş ve köz biber eşliğinde tabak sunumu',
      figureCode: 'E-01',
      title: 'Sade Döner',
      caption: 'Lavaş ve köz biber eşliğinde sıcak sade et döner',
      aspectNote: '3:2',
      tone: 'obsidian',
      motif: 'skewer',
      objectPosition: 'center center',
    },
  },
  {
    id: 'iskender',
    category: 'et-doner',
    name: 'İskender',
    options: [
      { label: '0,5 İskender', size: '70 gr', price: '₺ 350,00' },
      { label: 'İskender', size: '120 gr', price: '₺ 620,00' },
      { label: '1,5 İskender', size: '150 gr', price: '₺ 750,00' },
      { label: 'Duble İskender', size: '200 gr', price: null },
    ],
    media: {
      src: '/assets/aistudio/img_6ab62faf20cf97.23201561_027f58c0.jpg',
      alt: 'İskender — özel soslu, köz biberli ve yoğurtlu tabak sunumu',
      figureCode: 'E-02',
      title: 'İskender',
      caption: 'Özel soslu, tereyağlı ve köz biberli klasik İskender',
      aspectNote: '3:2',
      tone: 'carbon',
      motif: 'plate',
      objectPosition: 'center center',
    },
  },
  {
    id: 'pilav-ustu-et-doner',
    category: 'et-doner',
    name: 'Pilav Üstü Et Döner',
    options: [
      { label: '0,5 Pilav Üstü Et Döner', size: '70 gr', price: '₺ 350,00' },
      { label: 'Pilav Üstü Et Döner', size: '120 gr', price: '₺ 590,00' },
      { label: '1,5 Pilav Üstü Et Döner', size: '150 gr', price: '₺ 720,00' },
      { label: 'Duble Pilav Üstü Et Döner', size: '200 gr', price: null },
    ],
    media: {
      src: '/assets/aistudio/img_6ab62ff60f0a27.13698678_d9f3af96.jpg',
      alt: 'Pilav Üstü Et Döner — bademli pilav, lavaş ve köz biberle sunum',
      figureCode: 'E-03',
      title: 'Pilav Üstü Et Döner',
      caption: 'Pilav, lavaş ve köz biber eşliğinde bol et döner',
      aspectNote: '3:2',
      tone: 'graphite',
      motif: 'plate',
      objectPosition: 'center center',
    },
  },
  {
    id: 'lavas-doner',
    category: 'et-doner',
    name: 'Lavaş Döner',
    options: [
      { label: 'Lavaş Döner', size: '80 gr', price: '₺ 350,00' },
      { label: 'Lavaş Döner', size: '110 gr', price: '₺ 430,00' },
      { label: 'Lavaş Döner', size: '130 gr', price: null },
    ],
    media: {
      src: '/assets/aistudio/img_6ab6303d871336.75477482_e13e25f8.jpg',
      alt: 'Lavaş Döner — köz biber eşliğinde ikiye bölünmüş dürüm sunumu',
      figureCode: 'E-04',
      title: 'Lavaş Döner',
      caption: 'İnce lavaşta sıcak et döner dürüm',
      aspectNote: '3:2',
      tone: 'obsidian',
      motif: 'wrap',
      objectPosition: 'center center',
    },
  },
  {
    id: 'sandvic-doner',
    category: 'et-doner',
    name: 'Sandviç Döner',
    options: [
      { label: 'Sandviç Döner', size: '80 gr', price: '₺ 350,00' },
      { label: 'Sandviç Döner', size: '110 gr', price: '₺ 460,00' },
      { label: 'Sandviç Döner', size: '130 gr', price: null },
    ],
    media: {
      src: '/assets/aistudio/img_6ab63073dff502.05491957_4b29271f.jpg',
      alt: 'Sandviç Döner — susamlı ekmek içinde et döner ve köz biber',
      figureCode: 'E-05',
      title: 'Sandviç Döner',
      caption: 'Susamlı sıcak ekmek arasında bol et döner',
      aspectNote: '3:2',
      tone: 'carbon',
      motif: 'wrap',
      objectPosition: 'center center',
    },
  },
  {
    id: 'kruvasan-doner',
    category: 'et-doner',
    name: 'Kruvasan Döner',
    size: '80 gr',
    price: '₺ 430,00',
    options: [],
    media: {
      src: '/assets/aistudio/img_6ab630a5012bf6.94998611_f0dedcb2.jpg',
      alt: 'Kruvasan Döner — eritilmiş peynirli özel kruvasan sunumu',
      figureCode: 'E-06',
      title: 'Kruvasan Döner',
      caption: 'Özel kruvasan ekmeği ve peynirli et döner sunumu',
      aspectNote: '3:2',
      tone: 'graphite',
      motif: 'table',
      objectPosition: 'center center',
    },
  },
  {
    id: 'tombik-doner',
    category: 'et-doner',
    name: 'Tombik Döner',
    options: [
      { label: 'Tombik Döner', size: '80 gr', price: '₺ 350,00' },
      { label: 'Tombik Döner', size: '110 gr', price: '₺ 460,00' },
      { label: 'Tombik Döner', size: '130 gr', price: null },
    ],
    media: {
      src: '/assets/aistudio/img_6ab630c282ad27.01662949_adaba8ac.jpg',
      alt: 'Tombik Döner — taze tombik ekmek içinde et döner ve köz biber',
      figureCode: 'E-07',
      title: 'Tombik Döner',
      caption: 'Sıcak tombik ekmek arasında bol et döner',
      aspectNote: '3:2',
      tone: 'obsidian',
      motif: 'wrap',
      objectPosition: 'center center',
    },
  },

  // İçecekler
  {
    id: 'cola-200ml',
    category: 'icecekler',
    name: 'Cola 200 ML',
    size: '200 ml',
    price: '₺ 40,00',
    options: [],
    media: {
      src: null,
      alt: 'Cola 200 ML',
      figureCode: 'İ-01',
      title: 'Cola 200 ML',
      caption: 'Soğuk kutu / şişe servis',
      aspectNote: '4:3',
      tone: 'white',
      motif: 'table',
    },
  },
  {
    id: 'soguk-cay',
    category: 'icecekler',
    name: 'Soğuk Çay',
    price: '₺ 50,00',
    options: [],
    media: {
      src: '/assets/aistudio/img_6ab6385a614326.95810876_9571cb2d.jpg',
      alt: 'Soğuk Çay — Çaykur Didi Şeftali aromalı soğuk çay',
      figureCode: 'İ-02',
      title: 'Soğuk Çay',
      caption: 'Şeftali aromalı soğuk çay',
      aspectNote: '4:3',
      tone: 'white',
      motif: 'table',
      objectPosition: 'center center',
    },
  },
  {
    id: 'ayran',
    category: 'icecekler',
    name: 'Ayran',
    price: '₺ 50,00',
    options: [],
    media: {
      src: '/assets/aistudio/img_6ab63866691743.45143345_bc6e83c5.jpg',
      alt: 'Ayran — Eker kapalı şişe ayran',
      figureCode: 'İ-03',
      title: 'Ayran',
      caption: 'Soğuk servis ayran',
      aspectNote: '4:3',
      tone: 'white',
      motif: 'table',
      objectPosition: 'center center',
    },
  },
  {
    id: 'salgam',
    category: 'icecekler',
    name: 'Şalgam',
    price: '₺ 50,00',
    options: [],
    media: {
      src: '/assets/aistudio/img_6ab63874271000.16260515_ceb6f502.jpg',
      alt: 'Şalgam — Turnib şalgam suyu 330 ml',
      figureCode: 'İ-04',
      title: 'Şalgam',
      caption: 'Geleneksel şalgam suyu',
      aspectNote: '4:3',
      tone: 'white',
      motif: 'table',
      objectPosition: 'center center',
    },
  },
  {
    id: 'su',
    category: 'icecekler',
    name: 'Su',
    price: '₺ 25,00',
    options: [],
    media: {
      src: '/assets/aistudio/img_6ab6387f783879.18257273_48ea420b.jpg',
      alt: 'Su — Marsu 0,5 L doğal kaynak suyu',
      figureCode: 'İ-05',
      title: 'Su',
      caption: 'Doğal kaynak suyu',
      aspectNote: '4:3',
      tone: 'white',
      motif: 'table',
      objectPosition: 'center center',
    },
  },
  {
    id: 'meyve-suyu',
    category: 'icecekler',
    name: 'Meyve Suyu',
    price: '₺ 50,00',
    options: [],
    media: {
      src: '/assets/aistudio/img_6ab6388b86c1e9.50479993_4261163a.jpg',
      alt: 'Meyve Suyu — Dimes karışık meyve nektarı',
      figureCode: 'İ-06',
      title: 'Meyve Suyu',
      caption: 'Karışık meyve nektarı',
      aspectNote: '4:3',
      tone: 'white',
      motif: 'table',
      objectPosition: 'center center',
    },
  },
  {
    id: 'gazoz',
    category: 'icecekler',
    name: 'Gazoz',
    price: '₺ 50,00',
    options: [],
    media: {
      src: '/assets/aistudio/img_6ab63897726362.58057094_637ccd76.jpg',
      alt: 'Gazoz — Niğde Gazozu cam şişe',
      figureCode: 'İ-07',
      title: 'Gazoz',
      caption: 'Klasik cam şişe gazoz',
      aspectNote: '4:3',
      tone: 'white',
      motif: 'table',
      objectPosition: 'center center',
    },
  },
];
