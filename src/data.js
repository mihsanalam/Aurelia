const img = (id, w = 900) => `/images/jewellery-${id}.jpg`

export const PHOTOS = {
  bangle: '12',
  ring: '1',
  crescent: '2',
  pearl: '3',
  hoops: '4',
  hands: '5',
  modelLayers: '6',
  sapphire: '7',
  modelPendant: '8',
  bracelet: '9',
  goldSet: '10',
  bands: '11',
}

export const photo = (key, w) => img(PHOTOS[key], w)

export const heroSlides = [
  {
    id: 'ring',
    name: 'Céleste Halo Ring',
    meta: '18k recycled gold, 0.72ct diamond',
    price: '$1,450',
    image: photo('ring', 1100),
    alt: 'Céleste halo diamond ring on a dark jewellery box',
  },
  {
    id: 'necklace',
    name: 'Luna Crescent Necklace',
    meta: '18k gold, sapphire and diamond',
    price: '$680',
    image: photo('crescent', 1100),
    alt: 'Two gold necklaces with a sapphire pendant and crescent moon',
  },
  {
    id: 'earrings',
    name: 'Éclat Twist Hoops',
    meta: '18k gold, hand-polished',
    price: '$420',
    image: photo('hoops', 1100),
    alt: 'Pair of twisted gold hoop earrings on a stone plinth',
  },
]

export const collections = [
  {
    name: 'Rings',
    href: '#pieces',
    blurb: 'Engagement rings, wedding bands and signet rings, sized in our Paris atelier.',
    image: photo('bands', 1100),
    alt: 'Two gold wedding bands resting on white silk',
    feature: true,
  },
  {
    name: 'Necklaces',
    href: '#pieces',
    blurb: 'Pendants and fine chains for layering or wearing on their own.',
    image: photo('crescent', 900),
    alt: 'Gold necklaces with crescent and sapphire pendants',
  },
  {
    name: 'Earrings',
    href: '#pieces',
    blurb: 'Hoops, studs and drops, from everyday pairs to ceremony pieces.',
    image: photo('hoops', 900),
    alt: 'Twisted gold hoop earrings resting on a pale stone',
  },
]

export const products = [
  {
    slug: 'celeste-halo-ring',
    name: 'Céleste Halo Ring',
    category: 'Rings',
    price: '$1,450',
    priceValue: 1450,
    note: 'Unavailable in store',
    description:
      'A 0.72ct brilliant-cut diamond in a fine halo setting, on a half-round 18k gold band. Made to order in sizes 46 to 60.',
    details: [
      '0.72ct brilliant-cut diamond, conflict-free',
      'Recycled 18k yellow gold, half-round band',
      'Made to order in sizes 46 to 60',
      'Complimentary resizing and lifetime repairs',
    ],
    gallery: [photo('ring', 1200), photo('hands', 1100), photo('modelLayers', 1100)],
    image: photo('ring', 1000),
    alt: 'Céleste halo diamond ring',
  },
  {
    slug: 'luna-crescent-necklace',
    name: 'Luna Crescent Necklace',
    category: 'Necklaces',
    price: '$680',
    priceValue: 680,
    note: 'New',
    description:
      'A crescent pendant set with pavé diamonds on a 42cm cable chain, with a 4cm extender. Also made with a blue sapphire drop.',
    details: [
      'Pavé-set diamonds on a crescent pendant',
      'Recycled 18k gold, 42cm cable chain with 4cm extender',
      'Also made with a blue sapphire drop',
      'Hand-finished in the Paris atelier',
    ],
    gallery: [photo('crescent', 1200), photo('modelPendant', 1100), photo('goldSet', 1100)],
    image: photo('crescent', 900),
    alt: 'Luna crescent necklace',
  },
  {
    slug: 'perle-de-lumiere',
    name: 'Perle de Lumière',
    category: 'Necklaces',
    price: '$920',
    priceValue: 920,
    note: 'One of one',
    description:
      'A single freshwater pearl on an 18k gold chain, hand-knotted in the atelier. Each pearl varies slightly in shape and lustre.',
    details: [
      'Single freshwater pearl, hand-knotted',
      'Recycled 18k gold chain, 45cm',
      'Each pearl varies slightly in shape and lustre',
      'One of one — no two are alike',
    ],
    gallery: [photo('pearl', 1200), photo('modelPendant', 1100), photo('goldSet', 1100)],
    image: photo('pearl', 900),
    alt: 'Pearl necklace in a jewellery box',
  },
  {
    slug: 'eclat-twist-hoops',
    name: 'Éclat Twist Hoops',
    category: 'Earrings',
    price: '$420',
    priceValue: 420,
    note: 'In stock',
    description:
      'A pair of 18k gold hoops with a twisted profile, 22mm across. Light enough for all-day wear, substantial enough to notice.',
    details: [
      '22mm twisted hoop profile',
      'Recycled 18k gold, hand-polished',
      'Butterfly backs with safety notches',
      'Light enough for all-day wear',
    ],
    gallery: [photo('hoops', 1200), photo('modelLayers', 1100), photo('hands', 1100)],
    image: photo('hoops', 900),
    alt: 'Éclat twist hoop earrings',
  },
  {
    slug: 'saphir-statement-drops',
    name: 'Saphir Statement Drops',
    category: 'Earrings',
    price: '$1,180',
    priceValue: 1180,
    note: 'Atelier piece',
    description:
      'Pear-shaped sapphires framed by baguette and round diamonds. Articulated so the stones move with you. Made as a single pair.',
    details: [
      'Pear-shaped blue sapphires',
      'Baguette and round diamond halo',
      'Articulated drops that move with you',
      'Made as a single pair in the atelier',
    ],
    gallery: [photo('sapphire', 1200), photo('goldSet', 1100), photo('modelLayers', 1100)],
    image: photo('sapphire', 900),
    alt: 'Sapphire and diamond drop earrings on a leaf',
  },
  {
    slug: 'eternite-diamond-bangle',
    name: 'Éternité Diamond Bangle',
    category: 'Bracelets',
    price: '$2,390',
    priceValue: 2390,
    note: 'Made to order',
    description:
      'A continuous line of pavé-set diamonds in white gold, 2.4mm wide. Closes with a concealed box clasp and safety catch.',
    details: [
      'Continuous line of pavé-set diamonds',
      '18k white gold, 2.4mm wide',
      'Concealed box clasp with safety catch',
      'Made to order to your wrist size',
    ],
    gallery: [photo('bracelet', 1200), photo('modelLayers', 1100), photo('hands', 1100)],
    image: photo('bracelet', 900),
    alt: 'Diamond bangle bracelet on a black surface',
  },
  {
    slug: 'aurore-diamond-bracelet',
    name: 'Aurore Diamond Bracelet',
    category: 'Bracelets',
    price: '$1,750',
    priceValue: 1750,
    note: 'New',
    description:
      'A single row of graduating brilliant-cut diamonds in 18k yellow gold, secured with a concealed clasp. Designed to be worn alone or stacked.',
    details: [
      'Graduating brilliant-cut diamonds',
      'Recycled 18k yellow gold',
      'Concealed box clasp',
      'Available in three lengths',
    ],
    gallery: [photo('bracelet', 1200), photo('modelLayers', 1100), photo('hands', 1100)],
    image: photo('bracelet', 900),
    alt: 'Aurore diamond bracelet on a wrist',
  },
]

export const findProduct = (slug) => products.find((product) => product.slug === slug)

export const formatPrice = (value) => `$${value.toLocaleString('en-US')}`

export const atelierFacts = [
  { label: 'Metal', value: 'Recycled 18k gold' },
  { label: 'Stones', value: 'Traceable and certified' },
  { label: 'Setting', value: 'Hand-set in Paris' },
  { label: 'Aftercare', value: 'Repairs and resizing for life' },
]

export const appointmentSteps = [
  {
    title: 'Tell us the occasion',
    text: 'A date, a budget and any stone or metal preferences. We will reply within one working day.',
  },
  {
    title: 'We prepare a shortlist',
    text: 'Rings and bands in your size, ready to try on at the atelier or shown over video.',
  },
  {
    title: 'Take your time',
    text: 'Forty-five minutes, no obligation. Pieces can be held for 48 hours after your visit.',
  },
]
