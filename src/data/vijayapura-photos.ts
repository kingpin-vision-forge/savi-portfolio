export type HeritagePhoto = { path: string } & (
  | { source: string; author: string; license: string }
  | { source?: never; author?: never; license?: never }
);

export const heritagePhotos: Partial<Record<number, {
  collection?: HeritagePhoto;
  detail?: HeritagePhoto;
}>> = {
  11: {
    collection: { path: '/images/vijayapura/11-0.png' },
    detail: { path: '/images/vijayapura/11-1.png' },
  },
  13: {
    collection: { path: '/images/vijayapura/13-0.png' },
    detail: { path: '/images/vijayapura/13-1.png' },
  },
  21: {
    collection: { path: '/images/vijayapura/21-0.png' },
    detail: { path: '/images/vijayapura/21-1.png' },
  },
  23: {
    collection: { path: '/images/vijayapura/23-0.png' },
    detail: { path: '/images/vijayapura/23-1.png' },
  },
  1: {
    collection: { path: '/images/vijayapura/1-0.png' },
    detail: { path: '/images/vijayapura/1-1.png' },
  },
  3: {
    collection: { path: '/images/vijayapura/3-0.png' },
    detail: { path: '/images/vijayapura/3-1.png' },
  },
  7: {
    collection: { path: '/images/vijayapura/7-0.png' },
    detail: { path: '/images/vijayapura/7-1.png' },
  },
  8: {
    collection: { path: '/images/vijayapura/8-0.webp' },
    detail: { path: '/images/vijayapura/8-1.webp' },
  },
  9: {
    collection: { path: '/images/vijayapura/9-0.webp' },
    detail: { path: '/images/vijayapura/9-1.webp' },
  },
  12: {
    collection: { path: '/images/vijayapura/12-0.webp' },
    detail: { path: '/images/vijayapura/12-1.webp' },
  },
  14: {
    collection: { path: '/images/vijayapura/14-0.webp' },
    detail: { path: '/images/vijayapura/14-1.webp' },
  },
  15: {
    collection: { path: '/images/vijayapura/15-0.png' },
    detail: { path: '/images/vijayapura/15-1.png' },
  },
  16: {
    collection: { path: '/images/vijayapura/16-0.webp' },
    detail: { path: '/images/vijayapura/16-1.webp' },
  },
  17: {
    collection: { path: '/images/vijayapura/17-0.webp' },
    detail: { path: '/images/vijayapura/17-1.webp' },
  },
  18: {
    collection: { path: '/images/vijayapura/18-0.webp' },
    detail: { path: '/images/vijayapura/18-1.webp' },
  },
  19: {
    collection: { path: '/images/vijayapura/19-0.webp' },
    detail: { path: '/images/vijayapura/19-1.webp' },
  },
  20: {
    collection: { path: '/images/vijayapura/20-0.webp' },
    detail: { path: '/images/vijayapura/20-1.webp' },
  },
  22: {
    collection: { path: '/images/vijayapura/22-0.webp' },
    detail: { path: '/images/vijayapura/22-1.webp' },
  },
  24: {
    collection: { path: '/images/vijayapura/24-0.webp' },
    detail: { path: '/images/vijayapura/24-1.webp' },
  },
  25: {
    collection: { path: '/images/vijayapura/25-0.webp' },
    detail: { path: '/images/vijayapura/25-1.webp' },
  },
  26: {
    collection: { path: '/images/vijayapura/26-0.png' },
    detail: { path: '/images/vijayapura/26-1.png' },
  },
  27: {
    collection: { path: '/images/vijayapura/27-0.webp' },
    detail: { path: '/images/vijayapura/27-1.webp' },
  },
  28: {
    collection: { path: '/images/vijayapura/28-0.webp' },
    detail: { path: '/images/vijayapura/28-1.webp' },
  },
  29: {
    collection: { path: '/images/vijayapura/29-0.webp' },
    detail: { path: '/images/vijayapura/29-1.webp' },
  },
  30: {
    collection: { path: '/images/vijayapura/30-0.webp' },
    detail: { path: '/images/vijayapura/30-1.webp' },
  },
  31: {
    collection: { path: '/images/vijayapura/31-0.webp' },
    detail: { path: '/images/vijayapura/31-1.webp' },
  },
  32: {
    collection: { path: '/images/vijayapura/32-0.webp' },
    detail: { path: '/images/vijayapura/32-1.webp' },
  },
  33: {
    collection: { path: '/images/vijayapura/33-0.webp' },
    detail: { path: '/images/vijayapura/33-1.webp' },
  },
  34: {
    collection: { path: '/images/vijayapura/34-0.webp' },
    detail: { path: '/images/vijayapura/34-1.webp' },
  },
  35: {
    collection: { path: '/images/vijayapura/35-0.webp' },
    detail: { path: '/images/vijayapura/35-1.webp' },
  },
  "2": {
    detail: { path: '/images/vijayapura/2-1.webp' },
    "collection": {
      "path": "/images/vijayapura/2-0.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Gol_Gumbaz%2C_Bijapur_1.jpg",
      "author": "Rangan Datta Wiki",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  "4": {
    "collection": {
      "path": "/images/vijayapura/4-0.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Ibrahim_Rauza%2C_Bijapur%2C_Karnataka.jpg",
      "author": "Mukul Banerjee",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    "detail": {
      "path": "/images/vijayapura/4-1.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Bijapur_Ibrahim_Rauza_mosque.jpg",
      "author": "albert from The Netherlands",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  "5": {
    "collection": {
      "path": "/images/vijayapura/5-0.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Shiva_Bijapur.jpg",
      "author": "Sissssou2",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    "detail": {
      "path": "/images/vijayapura/5-1.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:BijapurShivaMonument.jpg",
      "author": "Sanyam Bahga",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  "6": {
    "detail": {
      "path": "/images/vijayapura/6-1.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Bara_Kaman%2C_a_heritage_monument_in_Bijapur%2C_Karnataka_14.jpg",
      "author": "Pinakpani",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    "collection": {
      "path": "/images/vijayapura/6-0.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Bara_Kaman%2C_a_heritage_monument_in_Bijapur%2C_Karnataka_27.jpg",
      "author": "Pinakpani",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  "10": {
    "detail": {
      "path": "/images/vijayapura/10-1.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Gagan_Mahal%2C_a_national_heritage_in_Bijapur_11.jpg",
      "author": "Pinakpani",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    "collection": {
      "path": "/images/vijayapura/10-0.jpg",
      "source": "https://commons.wikimedia.org/wiki/File:Gagan_Mahal%2C_a_national_heritage_in_Bijapur_02.jpg",
      "author": "Pinakpani",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  }
};
