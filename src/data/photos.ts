// Every photo from Marisol's own site. To show one, use its file name, e.g. photo('robes').
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,png}', { eager: true });
export const photo = (name: string): ImageMetadata => {
  const hit = Object.entries(files).find(([p]) => p.replace(/^.*\/|\.\w+$/g, '') === name);
  if (!hit) throw new Error(`No photo named "${name}" in src/assets/photos`);
  return hit[1].default;
};
export interface Photo { name: string; alt: string }

/** Home page, first slideshow: "Special moments deserve special attention" */
export const momentsSlides: Photo[] = [
  { name: 'grooms-stairs', alt: 'Three men walking down wooden stairs before a ceremony' },
  { name: 'cake-bite', alt: 'Newlyweds feeding each other wedding cake' },
  { name: 'cake-cutting', alt: 'Newlyweds cutting their wedding cake outdoors' },
  { name: 'lake-ceremony', alt: 'Wedding party standing for a lakeside ceremony' },
  { name: 'house-ceremony', alt: 'Guests seated for an outdoor ceremony' },
  { name: 'dock-lineup', alt: 'Wooden dock leading across the lake to the wedding party' },
  { name: 'love-is-patient', alt: 'Blue sign reading Love is Patient tied with tulle' },
  { name: 'welcome-entrance', alt: 'White tulle and a welcome sign at a wedding entrance' },
  { name: 'couple-path', alt: 'Bride and groom on a winding tree-lined path' },
  { name: 'robes', alt: 'Bridal party in matching satin robes' },
  { name: 'flower-basket', alt: 'Bride in lace carrying a flower basket' },
  { name: 'father-bride', alt: 'Bride walking down the aisle under a draped arch' },
  { name: 'stairwell', alt: 'Bride and her mother in a sunlit stairwell' },
  { name: 'table-setting', alt: 'Long reception table being set' },
  { name: 'pavilion-aisle', alt: 'Petal-lined aisle and white chairs facing a wooden pavilion' },
  { name: 'front-doors', alt: 'Arched front doors with wedding wreaths' },
  { name: 'house-lake', alt: 'Lake house and dock before a wedding' },
];

/** Home page, second slideshow: "Your amazing day planned from beginning to end!" */
export const daySlides: Photo[] = [
  { name: 'robes-laughing', alt: 'Bridal party laughing in matching robes' },
  { name: 'brick-ceremony', alt: 'Couple with their officiant beside a brick wall' },
  { name: 'shuffleboard', alt: 'Shuffleboard table at a wedding reception' },
  { name: 'groom-tie', alt: 'Groomsman straightening a tie before the ceremony' },
  { name: 'red-doors', alt: 'Couple standing outside red doors' },
  { name: 'bride-window', alt: 'Bride in a lace dress smiling by a window' },
  { name: 'champagne', alt: 'Opening a bottle of sparkling wine while getting ready' },
  { name: 'matching-outfits', alt: 'Bride and friends in matching outfits on the wedding morning' },
];

/** Gallery page */
export const galleryPhotos: Photo[] = [
  { name: 'first-look', alt: 'Groom seeing his bride for the first time' },
  { name: 'wedding-party', alt: 'Wedding party in navy and light blue' },
  { name: 'hair-prep', alt: 'Bride having her hair done' },
  { name: 'cake-kiss', alt: 'Newlyweds kissing behind their wedding cake' },
  { name: 'ribbon-bridge', alt: 'Wooden bridge decorated with ribbon and signs' },
  { name: 'bridesmaid', alt: 'Bridesmaid with a bouquet and fur wrap' },
  { name: 'bride-bouquet', alt: 'Bride in lace holding her bouquet' },
  { name: 'dock-couple', alt: 'Couple walking a tulle-lined dock' },
  { name: 'ceremony-chairs', alt: 'Ceremony chairs seen from above' },
  { name: 'field-tent', alt: 'White reception tents in an open field' },
  { name: 'photo-fence', alt: 'Family photos hung along a fence with ribbon' },
  { name: 'draped-cross', alt: 'Wooden cross with white draping and flowers' },
  { name: 'poolside-reception', alt: 'Evening reception beside a lit pool' },
  { name: 'fireworks', alt: 'Fireworks at the end of the night' },
  { name: 'string-light-reception', alt: 'Reception dinner under string lights' },
  { name: 'buffet', alt: 'Candlelit buffet table' },
];
