import heroDusk from '../assets/images/elqavere_hero_dusk_1798461396862.jpg';
import towerForm from '../assets/images/elqavere_tower_form_1798461398123.jpg';
import towerSeam from '../assets/images/elqavere_tower_seam_1798461399264.jpg';
import loggiaDusk from '../assets/images/elqavere_loggia_dusk_1798461398852.jpg';
import livingSilence from '../assets/images/elqavere_living_silence_1798461398972.jpg';
import penthouseTwilight from '../assets/images/elqavere_penthouse_twilight_1798461398759.jpg';

export const ASSETS = {
  heroDusk,
  towerForm,
  towerSeam,
  loggiaDusk,
  livingSilence,
  penthouseTwilight,
} as const;

export interface FlythroughScene {
  id: string;
  index: string;
  label: string;
  image: string;
  imageAlt: string;
  isBrandHero?: boolean;
  headlinePrimary?: string;
  headlineItalic?: string;
  caption?: string;
  showCta?: boolean;
  objectPosition?: string;
}

export const FLYTHROUGH_SCENES: FlythroughScene[] = [
  {
    id: 'arrival',
    index: '01',
    label: 'Arrival',
    image: ASSETS.heroDusk,
    imageAlt: 'Palm-lined residential boulevard leading toward the golden-hour skyline',
    isBrandHero: true,
    caption: 'Private residences rising above the quiet boulevard at dusk.',
    objectPosition: 'center 42%',
  },
  {
    id: 'form',
    index: '02',
    label: 'The Form',
    image: ASSETS.towerForm,
    imageAlt: 'ELQAVERE residential tower rising at golden hour with pale travertine facade',
    headlinePrimary: 'FROM NOTHING,',
    headlineItalic: 'a form.',
    caption: 'Pale travertine held taut against dark bronze glass, twenty-four floors above the canopy.',
    objectPosition: 'center 35%',
  },
  {
    id: 'seam',
    index: '03',
    label: 'The Seam',
    image: ASSETS.towerSeam,
    imageAlt: 'Close-up architectural view of the vertical pale stone seam dividing bronze-framed glass',
    headlinePrimary: 'A SEAM',
    headlineItalic: 'of stone.',
    caption: 'A continuous vertical fold of honed limestone anchors every facade elevation.',
    objectPosition: 'center 45%',
  },
  {
    id: 'loggia',
    index: '04',
    label: 'The Loggia',
    image: ASSETS.loggiaDusk,
    imageAlt: 'Deep sheltered outdoor loggia balcony framed in smoked oak opening to twilight city views',
    headlinePrimary: 'A ROOM',
    headlineItalic: 'outdoors.',
    caption: 'Every residence opens onto a deep, sheltered terrace calibrated for evening stillness.',
    objectPosition: 'center 52%',
  },
  {
    id: 'silence',
    index: '05',
    label: 'The Interior',
    image: ASSETS.livingSilence,
    imageAlt: 'Calm minimalist living room clad in vertical fluted oak overlooking twilight horizon',
    headlinePrimary: 'THE CITY,',
    headlineItalic: 'in silence.',
    caption: 'Warm fluted oak, soft indirect light, and acoustic triple glazing that quiet the horizon.',
    objectPosition: 'center 50%',
  },
  {
    id: 'viewing',
    index: '06',
    label: 'Private View',
    image: ASSETS.penthouseTwilight,
    imageAlt: 'Twilight penthouse living and kitchen suite with dark walnut millwork and travertine island',
    headlinePrimary: 'SEE IT',
    headlineItalic: 'in person.',
    caption: 'Private architectural appointments are available by reservation.',
    showCta: true,
    objectPosition: 'center 48%',
  },
];

export interface ArchitecturalGesture {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const ARCHITECTURAL_GESTURES: ArchitecturalGesture[] = [
  {
    id: 'seam',
    number: '01',
    title: 'THE SEAM',
    subtitle: 'Structural clarity in pale stone',
    description:
      'A slender vertical channel of honed travertine cuts straight down the full elevation, separating glass wings while creating deep shadow lines that shift from dawn to twilight.',
    detail: 'Honed Roman Travertine · 420 mm recessed depth',
    image: ASSETS.towerSeam,
    imageAlt: 'Close-up vertical seam of honed travertine and brushed dark bronze glass',
    objectPosition: 'center center',
  },
  {
    id: 'loggia',
    number: '02',
    title: 'THE LOGGIA',
    subtitle: 'Outdoor shelter as daily living space',
    description:
      'Rather than projecting balconies exposed to wind and glare, each residence carves inward. Smoked oak soffits overhead hold warm light long after blue hour settles over the boulevard.',
    detail: 'Minimum 11 ft depth · Acoustic glass balustrade',
    image: ASSETS.loggiaDusk,
    imageAlt: 'Recessed outdoor loggia terrace with wood soffit overlooking twilight city',
    objectPosition: 'center center',
  },
  {
    id: 'threshold',
    number: '03',
    title: 'THE THRESHOLD',
    subtitle: 'Transition from street to quiet',
    description:
      'Direct private elevator lobbies open into fluted oak galleries lined with concealed stone reveals. Materials absorb sound and daylight without ornamental excess.',
    detail: 'Fluted smoked oak · 11 ft 4 in ceiling height',
    image: ASSETS.livingSilence,
    imageAlt: 'Quiet fluted oak gallery and living room opening to twilight windows',
    objectPosition: 'left center',
  },
];

export interface ResidencePlan {
  id: string;
  number: string;
  name: string;
  shortName: string;
  floors: string;
  bedrooms: string;
  bathrooms: string;
  interiorSqFt: string;
  loggiaSqFt: string;
  exposure: string;
  availability: string;
  priceGuide: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  schematicType: 'loggia' | 'corner' | 'penthouse';
}

export const RESIDENCE_PLANS: ResidencePlan[] = [
  {
    id: 'loggia-residence',
    number: '01',
    name: 'LOGGIA RESIDENCE',
    shortName: 'Loggia Residence',
    floors: 'Floors 04 – 14',
    bedrooms: '2 Bedrooms',
    bathrooms: '2.5 Bathrooms',
    interiorSqFt: '1,680 sq ft',
    loggiaSqFt: '340 sq ft',
    exposure: 'West & Horizon',
    availability: '6 remaining',
    priceGuide: 'From $2.45M',
    summary:
      'Centered around an unbroken living-to-loggia axis, allowing floor-to-ceiling bronze doors to pocket away completely during mild twilight evenings.',
    highlights: [
      'Continuous pale limestone flooring inside and out',
      'Bespoke monolithic honed travertine kitchen island',
      'Primary suite with private morning terrace niche',
      'Acoustic triple-pane bronze window envelope',
    ],
    image: ASSETS.livingSilence,
    imageAlt: 'Loggia Residence living room with fluted oak paneling and sunset glass wall',
    schematicType: 'loggia',
  },
  {
    id: 'corner-residence',
    number: '02',
    name: 'CORNER RESIDENCE',
    shortName: 'Corner Residence',
    floors: 'Floors 08 – 21',
    bedrooms: '3 Bedrooms',
    bathrooms: '3.5 Bathrooms',
    interiorSqFt: '2,420 sq ft',
    loggiaSqFt: '510 sq ft',
    exposure: 'South-West Panoramic',
    availability: '4 remaining',
    priceGuide: 'From $3.85M',
    summary:
      'Occupying the prow of the tower with two unobstructed glass elevations, wrapping the main salon in golden afternoon light and deep cobalt dusk views.',
    highlights: [
      'Private keyed elevator vestibule with oak wardrobe',
      'Dual-aspect corner salon with 270-degree horizon sightlines',
      'Secondary lounge framed beside the sculptural stone seam',
      'Separate wine pantry and concealed scullery kitchen',
    ],
    image: ASSETS.loggiaDusk,
    imageAlt: 'Corner Residence recessed outdoor loggia terrace with evening skyline view',
    schematicType: 'corner',
  },
  {
    id: 'penthouse',
    number: '03',
    name: 'PENTHOUSE',
    shortName: 'Penthouse',
    floors: 'Floors 22 – 24',
    bedrooms: '4 Bedrooms',
    bathrooms: '4.5 Bathrooms',
    interiorSqFt: '4,850 sq ft',
    loggiaSqFt: '1,120 sq ft',
    exposure: 'Full-Floor 360°',
    availability: '2 remaining',
    priceGuide: 'Upon private inquiry',
    summary:
      'Full-floor sanctuaries crowned by dark walnut millwork, double-height sky loggias, and sweeping views across the entire skyline silhouette.',
    highlights: [
      'Dedicated private arrival floor with gallery foyer',
      'Dark American walnut paneling and monolithic stone island',
      'Wraparound sheltered sky loggia with outdoor hearth',
      'Library study, private spa bath, and 4-car enclosed garage',
    ],
    image: ASSETS.penthouseTwilight,
    imageAlt: 'Penthouse open living and walnut kitchen overlooking cobalt evening skyline',
    schematicType: 'penthouse',
  },
];

export interface MaterialSample {
  id: string;
  name: string;
  origin: string;
  finish: string;
  description: string;
  swatchStyle: string;
  accentHex: string;
}

export const MATERIAL_SAMPLES: MaterialSample[] = [
  {
    id: 'walnut',
    name: 'Dark Walnut',
    origin: 'North American Heartwood',
    finish: 'Matte hand-rubbed oil',
    description:
      'Book-matched vertical grain cabinetry anchors the twilight living spaces with quiet warmth and tactile depth.',
    swatchStyle:
      'linear-gradient(115deg, #2A1D15 0%, #3E2A1E 30%, #241710 55%, #4A3325 80%, #1F140E 100%)',
    accentHex: '#4A3325',
  },
  {
    id: 'travertine',
    name: 'Honed Travertine',
    origin: 'Tivoli, Italy',
    finish: 'Unfilled matte vein-cut',
    description:
      'Used seamlessly across the monumental exterior seam, monolithic kitchen islands, and deep loggia paving.',
    swatchStyle:
      'linear-gradient(135deg, #DFD7C8 0%, #CFC5B2 35%, #E7E0D3 65%, #BEB29D 100%)',
    accentHex: '#CFC5B2',
  },
  {
    id: 'bronze',
    name: 'Brushed Bronze',
    origin: 'Architectural Alloy',
    finish: 'Hand-patinated dark umber',
    description:
      'Slender mullion profiles and custom hardware engineered to develop a calm, velvety sheen over decades.',
    swatchStyle:
      'linear-gradient(125deg, #43392E 0%, #6A5A47 40%, #352D24 72%, #8A765C 100%)',
    accentHex: '#8A765C',
  },
  {
    id: 'glass',
    name: 'Low-Iron Glass',
    origin: 'Triple-Glazed Acoustic',
    finish: 'Ultra-clear solar control',
    description:
      'Removes the green cast of conventional curtain walls so interior tones and blue-hour skies meet without distortion.',
    swatchStyle:
      'linear-gradient(140deg, #1E2C3E 0%, #3F5670 42%, #15202E 75%, #58728F 100%)',
    accentHex: '#58728F',
  },
];

export const LOCATION_POINTS = [
  { minutes: '04', label: 'Botanical Conservatory', category: 'Landscape' },
  { minutes: '07', label: 'Modern Art Museum Row', category: 'Culture' },
  { minutes: '11', label: 'Old Quarter Dining & Galleries', category: 'Living' },
  { minutes: '14', label: 'Private Tennis & Bath Club', category: 'Wellness' },
  { minutes: '18', label: 'Coastal Promenade & Marina', category: 'Horizon' },
];
