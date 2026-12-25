// The local photo shown as the second hero slide.
//
// Only photos that really show the place, or the city it belongs to. Four
// pages have none, because the file saved for them shows somewhere else or is
// a bathroom: Wollongong (the file is Gladesville Bridge, Sydney), Mornington
// (the file is Ballarat), Tweed Heads and Ipswich.
export interface PlacePhoto {
  src: string;
  label: string;
  /** Left-to-right position of the subject on phones, in %. Default 76. */
  phoneX?: number;
}

const at = (file: string, label: string, phoneX?: number): PlacePhoto => ({
  src: `/images/suburbs/${file}`,
  label,
  phoneX,
});

export const geelongPhoto = at('house-cleaning-geelong.jpg', 'Geelong waterfront bollards');
export const portMacquariePhoto = at('cleaners-port-macquarie.jpg', 'Town Beach, Port Macquarie');
const sydney = at('cleaners-sydney.jpg', 'Sydney Harbour', 88);
const melbourne = at('cleaners-melbourne.jpg', 'Melbourne city', 64);
const sunshineCoast = at('cleaners-sunshine-coast.png', 'Sunshine Coast beach', 62);

const bySlug: Record<string, PlacePhoto | null> = {
  'cleaners-byron-bay': at('cleaners-byron-bay.jpg', 'Cape Byron Lighthouse, Byron Bay'),
  'cleaners-central-coast': at('cleaners-central-coast.jpg', 'Central Coast beach', 25),
  'cleaners-sunshine-coast': sunshineCoast,
  'house-cleaning-baringa': sunshineCoast,
  'cleaners-cairns': at('cleaners-cairns.png', 'Great Barrier Reef, Cairns', 92),
  'cleaners-ballarat': at('cleaners-ballarat.jpg', 'Sturt Street, Ballarat', 28),
  'cleaners-lismore': at('cleaners-lismore.png', 'Lismore city centre', 8),
  'cleaners-newcastle': at('cleaners-newcastle.jpg', 'Newcastle coast', 30),
  'cleaners-brisbane': at('cleaners-brisbane.png', 'Brisbane River', 62),
  'cleaners-gold-coast': at('cleaners-gold-coast.jpg', 'Gold Coast', 78),
  'cleaners-toowoomba': at('cleaners-toowoomba.jpg', 'Toowoomba City Hall', 50),
  'cleaners-townsville': at('cleaners-townsville.jpg', 'Townsville clock tower', 72),
  'cleaners-hunters-hill': at('cleaners-wollongong.jpg', 'Gladesville Bridge, Sydney', 28),
  'house-cleaning-in-eastern-beaches': at('house-cleaning-in-eastern-beaches.png', 'Eastern Beaches, Sydney', 25),
  'cleaners-sydney': sydney,
  'cleaners-bondi': sydney,
  'cleaners-manly': sydney,
  'cleaners-mosman': sydney,
  'cleaners-vaucluse': sydney,
  'house-cleaning-parramatta': sydney,
  'house-cleaning-sutherland': sydney,
  'house-cleaning-in-northern-beaches': sydney,
  'cleaners-mornington': null,
};

export function placePhotoFor(s: {
  slug: string;
  region: string;
  stateCode: string;
  heroImage: string;
}): PlacePhoto | undefined {
  if (s.slug in bySlug) return bySlug[s.slug] ?? undefined;
  // Every Geelong, Bellarine and Surf Coast page shares the Geelong photo, and
  // every page around Port Macquarie shares Town Beach.
  if (s.heroImage === geelongPhoto.src) return geelongPhoto;
  if (s.heroImage === portMacquariePhoto.src) return portMacquariePhoto;
  // The rest of Victoria on the site is suburban Melbourne.
  if (s.stateCode === 'VIC') return melbourne;
  return undefined;
}
