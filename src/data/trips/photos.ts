import { DayPhoto } from './types';

// Day-by-day photos keyed by the day's date. Files live in /public/trips.
// Our own photos have no credit; Wikimedia Commons photos show credit and license.

export const switzerlandPhotos: Record<string, DayPhoto> = {
  'Jun 19': {
    alt: 'The Jesuit Church and Lucerne Theatre across the Reuss at dusk',
    src: '/trips/switzerland/lucerne-jesuit-church.jpg',
  },
  'Jun 20': {
    alt: "Lucerne's old town, the Spreuer Bridge and the Alps from the Musegg Wall",
    src: '/trips/switzerland/lucerne-musegg-view.jpg',
  },
  'Jun 21': {
    alt: 'Buttercups on Pilatus above Lake Lucerne',
    src: '/trips/switzerland/pilatus-wildflowers.jpg',
  },
  'Jun 22': {
    alt: 'Turquoise Oeschinensee beneath the cliffs above Kandersteg',
    src: '/trips/switzerland/oeschinensee.jpg',
  },
  'Jun 23': {
    alt: 'The Eiger towering over Grindelwald from the hotel',
    src: '/trips/switzerland/grindelwald-eiger.jpg',
  },
  'Jun 24': {
    alt: 'Interlaken and the Jungfrau from Harder Kulm',
    src: '/trips/switzerland/interlaken-jungfrau.jpg',
  },
  'Jun 25': {
    alt: 'Bachalpsee below the Faulhorn ridge above Grindelwald',
    src: '/trips/switzerland/bachalpsee.jpg',
  },
  'Jun 26': {
    alt: 'The Limmat and Zürich old town from the Lindenhof',
    src: '/trips/switzerland/zurich-limmat.jpg',
  },
  'Jun 27': {
    alt: 'Swiss flags along a cobbled street in Zürich old town',
    src: '/trips/switzerland/zurich-flags.jpg',
  },
};

export const japanPhotos: Record<string, DayPhoto> = {
  'Nov 13': {
    alt: 'Tokyo Tower and the city at night',
    credit: 'David Kernan',
    license: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Tokyo_Tower,_Minato_City.jpg',
    src: '/trips/japan/day-1.jpg',
  },
  'Nov 14': {
    alt: 'Hōzōmon gate at Sensō-ji, packed with visitors',
    src: '/trips/japan/asakusa-hozomon.jpg',
  },
  'Nov 15': {
    alt: 'A tea master pouring at Sakurai Japanese Tea Experience',
    src: '/trips/japan/sakurai-tea.jpg',
  },
  'Nov 16': {
    alt: 'Yokohama Red Brick Warehouse under a blue sky',
    src: '/trips/japan/yokohama-red-brick.jpg',
  },
  'Nov 17': {
    alt: 'Neon signs and a cruise boat on the Dōtonbori canal at night',
    src: '/trips/japan/dotonbori-ebisu.jpg',
  },
  'Nov 18': {
    alt: 'Autumn trees and the moat below Osaka Castle, with the city beyond',
    src: '/trips/japan/osaka-castle-view.jpg',
  },
  'Nov 19': {
    alt: 'A deer resting by an autumn pond in Nara Park',
    src: '/trips/japan/nara-deer.jpg',
  },
  'Nov 20': {
    alt: 'Yasaka Pagoda rising over the rooftops of Higashiyama',
    src: '/trips/japan/yasaka-pagoda.jpg',
  },
  'Nov 21': {
    alt: 'The Kiyomizu-dera pagoda lit up among autumn maples',
    src: '/trips/japan/kiyomizu-pagoda-night.jpg',
  },
  'Nov 22': {
    alt: 'The great torii and Rōmon gate at Fushimi Inari Taisha',
    src: '/trips/japan/fushimi-inari.jpg',
  },
  'Nov 23': {
    alt: 'A macaque overlooking Kyoto from Monkey Park Iwatayama',
    src: '/trips/japan/arashiyama-monkey.jpg',
  },
  'Nov 24': {
    alt: 'The giant chef on a Kappabashi Kitchen Town corner',
    credit: 'Basile Morin',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Kappabashi-dori_streetcorner_(Kitchen_town_-_southern_end)_a_sunny_morning_in_Tokyo_Japan.jpg',
    src: '/trips/japan/day-12.jpg',
  },
  'Nov 25': {
    alt: 'Neon screens above the crowds at Shibuya Crossing',
    src: '/trips/japan/shibuya-crossing.jpg',
  },
  'Nov 26': {
    alt: 'Two weeks of souvenirs spread across the hotel bed',
    src: '/trips/japan/souvenir-haul.jpg',
  },
};
