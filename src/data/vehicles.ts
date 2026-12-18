import type {
  BodyCategory,
  CategoryFilter,
  ComputedRating,
  CurrencyCode,
  Review,
  Vehicle,
} from '../types';

export const MEDIA_ASSETS = {
  splashBlueBmw: '/src/assets/images/splash_blue_bmw_1797606004378.jpg',
  carWhiteFortuner: '/src/assets/images/car_white_fortuner_1797606003615.jpg',
  carBlackFortuner: '/src/assets/images/car_black_fortuner_1797606005282.jpg',
  carRedBmwX5: '/src/assets/images/car_red_bmw_x5_1797606006041.jpg',
  carYellowSedan: '/src/assets/images/car_yellow_sedan_1797606008046.jpg',
  carBlackHatchback: '/src/assets/images/car_black_hatchback_1797606007366.jpg',
  bannerRedSports: '/src/assets/images/banner_red_sports_1797604986505.jpg',
  carWhiteSedan: '/src/assets/images/car_white_sedan_1797604987203.jpg',
  carBlueElectric: '/src/assets/images/car_blue_electric_1797604987536.jpg',
  carBlackSuv: '/src/assets/images/car_black_suv_1797604986190.jpg',
  heroBlueCoupe: '/src/assets/images/hero_blue_coupe_1797604985352.jpg',
  carWhiteSuv: '/src/assets/images/car_white_suv_1797604987187.jpg',
} as const;

export const VEHICLES: Vehicle[] = [
  {
    id: 'toyota-fortuner',
    name: 'Toyota Fortuner',
    brand: 'Toyota',
    year: 2024,
    category: 'SUV',
    subtitle: 'Luxury SUV',
    priceUsd: 44500,
    pricePkrLakhs: 145,
    priceInrLakhs: 42.5,
    baseRating: 4.7,
    baseReviewCount: 10256,
    image: MEDIA_ASSETS.carWhiteFortuner,
    imageClassName: 'object-cover object-[50%_58%] scale-[1.12]',
    detailImage: MEDIA_ASSETS.carBlackFortuner,
    detailImageClassName: 'object-cover object-[50%_58%] scale-[1.06]',
    variants: [
      {
        label: 'Attitude Black',
        image: MEDIA_ASSETS.carBlackFortuner,
        className: 'object-cover object-[50%_58%] scale-[1.06]',
        swatchClass: 'bg-slate-950',
      },
      {
        label: 'Pearl White',
        image: MEDIA_ASSETS.carWhiteFortuner,
        className: 'object-cover object-[50%_58%] scale-[1.1]',
        swatchClass: 'bg-white border border-slate-300',
      },
    ],
    studioAccent: 'from-[#1E88FF] via-[#7CC0FF] to-[#FFFFFF]',
    studioBg: 'bg-white',
    paintHex: '#18181B',
    paintHighlight: '#3F3F46',
    featured: true,
    about:
      'The Toyota Fortuner is a full-size, 7-seater body-on-frame SUV known for its rugged build quality, off-road capability, and premium features. Its strong road presence, luxurious cabin and advanced safety features make it a top choice for SUV lovers.',
    highlights: [
      'Proven 2.8L turbo-diesel engine with 500 Nm pulling torque',
      'High 225 mm ground clearance with switchable 4x4 high/low range',
      'Ventilated front seats, 7 airbags, and power tailgate',
      'Strong long-term reliability and nationwide service network',
    ],
    specs: {
      engine: '2755 cc Turbo Diesel',
      engineShort: '2755 cc',
      power: '201 hp @ 3,400 rpm',
      torque: '500 Nm @ 1,600 rpm',
      mileage: '12.8 km/l combined',
      mileageShort: '12.8 km/l',
      transmission: '6-Speed Sequential Auto',
      transmissionShort: 'Automatic',
      fuelType: 'Diesel',
      drivetrain: '4WD Sigma 4',
      seating: '7 Passengers',
      groundClearance: '225 mm',
      bootSpace: '296 L (up to 1,080 L)',
      safetyRating: '5-Star ASEAN NCAP',
      warranty: '3 Years / 100,000 km',
    },
  },
  {
    id: 'bmw-x5',
    name: 'BMW X5',
    brand: 'BMW',
    year: 2024,
    category: 'Luxury',
    subtitle: 'Luxury SUV',
    priceUsd: 68600,
    pricePkrLakhs: 440,
    priceInrLakhs: 97,
    baseRating: 4.7,
    baseReviewCount: 11040,
    image: MEDIA_ASSETS.carRedBmwX5,
    imageClassName: 'object-cover object-[50%_58%] scale-[1.12]',
    blendOnLight: true,
    detailBlendOnLight: true,
    studioAccent: 'from-[#DCE8FF] via-[#F2F6FF] to-[#FFFFFF]',
    studioBg: 'bg-white',
    paintHex: '#B91C1C',
    paintHighlight: '#EF4444',
    featured: true,
    about:
      'Refined inline-six smoothness and a richly appointed split-tailgate cabin keep the BMW X5 at the top of the luxury SUV segment. Adaptive two-axle air suspension smooths rough pavement while preserving responsive cornering confidence.',
    highlights: [
      '3.0L turbocharged inline-six with 48V mild-hybrid boost',
      'Signature power split tailgate for effortless luggage loading',
      'Panoramic sky lounge roof and crystal-cut interior controls',
      'Highway Assistant adaptive cruise with lane-centering',
    ],
    specs: {
      engine: '2998 cc Turbo Inline-6',
      engineShort: '2998 cc',
      power: '375 hp @ 5,200 rpm',
      torque: '540 Nm @ 1,850 rpm',
      mileage: '11.2 km/l combined',
      mileageShort: '11.2 km/l',
      transmission: '8-Speed Sport Auto',
      transmissionShort: 'Automatic',
      fuelType: 'Hybrid',
      drivetrain: 'xDrive AWD',
      seating: '5 Passengers',
      groundClearance: '214 mm',
      bootSpace: '650 L (up to 1,870 L)',
      safetyRating: '5-Star Euro NCAP',
      warranty: '4 Years / 80,000 km',
    },
  },
  {
    id: 'bmw-m4',
    name: 'BMW M4 Competition',
    brand: 'BMW',
    year: 2025,
    category: 'Sports',
    subtitle: 'Sports Coupe',
    priceUsd: 86400,
    pricePkrLakhs: 485,
    priceInrLakhs: 153,
    baseRating: 4.9,
    baseReviewCount: 4820,
    image: MEDIA_ASSETS.splashBlueBmw,
    imageClassName: 'object-cover object-[50%_62%] scale-[1.08]',
    detailImageClassName: 'object-cover object-[50%_60%]',
    studioAccent: 'from-[#020A24] via-[#041D5E] to-[#02081A]',
    studioBg: 'bg-[#030E2C]',
    paintHex: '#0044E9',
    paintHighlight: '#3B82F6',
    featured: true,
    about:
      'Aggressive widebody stance meets a twin-turbocharged 3.0-liter inline-six tuned to deliver blistering straight-line pace and razor-sharp cornering poise. Carbon bucket seating and M xDrive traction make it equally thrilling on canyon roads and daily drives.',
    highlights: [
      '3.0L M TwinPower Turbo inline-six delivering 523 hp',
      '0–100 km/h sprint in 3.5 seconds with M xDrive',
      'Carbon-fiber roof and forged staggered M alloy wheels',
      'Adaptive M suspension with track-ready drift analyzer',
    ],
    specs: {
      engine: '2993 cc Twin-Turbo I6',
      engineShort: '2993 cc',
      power: '523 hp @ 6,250 rpm',
      torque: '650 Nm @ 2,750 rpm',
      mileage: '9.8 km/l combined',
      mileageShort: '9.8 km/l',
      transmission: '8-Speed M Steptronic',
      transmissionShort: 'Automatic',
      fuelType: 'Petrol',
      drivetrain: 'M xDrive AWD',
      seating: '4 Passengers',
      groundClearance: '121 mm',
      bootSpace: '440 L',
      safetyRating: '5-Star Rated Chassis',
      warranty: '4 Years / 80,000 km',
    },
  },
  {
    id: 'bmw-330i',
    name: 'BMW 330i M Sport',
    brand: 'BMW',
    year: 2025,
    category: 'Sedan',
    subtitle: 'Executive Sedan',
    priceUsd: 47900,
    pricePkrLakhs: 285,
    priceInrLakhs: 62,
    baseRating: 4.7,
    baseReviewCount: 8640,
    image: MEDIA_ASSETS.carWhiteSedan,
    imageClassName: 'object-cover object-[50%_58%] scale-[1.08]',
    studioAccent: 'from-[#E2ECFF] via-[#F4F8FF] to-[#FFFFFF]',
    studioBg: 'bg-[#F3F7FC]',
    paintHex: '#F8FAFC',
    paintHighlight: '#FFFFFF',
    featured: true,
    about:
      'The BMW 330i M Sport remains the everyday benchmark for balanced rear-wheel-drive poise. Sharp steering feedback, crisp turbo-four responsiveness, and a curved digital cockpit make both tight city commutes and fast expressways genuinely rewarding.',
    highlights: [
      'Near 50:50 weight distribution with M Sport suspension tuning',
      'Curved dual-display OS 8.5 with wireless Apple CarPlay',
      '0–100 km/h sprint in 5.8 seconds with 48V mild-hybrid assist',
      'Adaptive LED headlights and sculpted sport bolsters',
    ],
    specs: {
      engine: '1998 cc Turbo Inline-4',
      engineShort: '1998 cc',
      power: '255 hp @ 4,700 rpm',
      torque: '400 Nm @ 1,600 rpm',
      mileage: '13.6 km/l combined',
      mileageShort: '13.6 km/l',
      transmission: '8-Speed Steptronic',
      transmissionShort: 'Automatic',
      fuelType: 'Petrol',
      drivetrain: 'Rear-Wheel Drive',
      seating: '5 Passengers',
      groundClearance: '140 mm',
      bootSpace: '480 L',
      safetyRating: '5-Star Euro NCAP',
      warranty: '4 Years / 80,000 km',
    },
  },
  {
    id: 'hyundai-ioniq-5',
    name: 'Hyundai Ioniq 5',
    brand: 'Hyundai',
    year: 2025,
    category: 'Electric',
    subtitle: 'All-Electric SUV',
    priceUsd: 46100,
    pricePkrLakhs: 225,
    priceInrLakhs: 46,
    baseRating: 4.8,
    baseReviewCount: 5190,
    image: MEDIA_ASSETS.carBlueElectric,
    imageClassName: 'object-cover object-[50%_56%] scale-[1.1]',
    studioAccent: 'from-[#DCEBFF] via-[#F2F7FF] to-[#FFFFFF]',
    studioBg: 'bg-[#EEF4FA]',
    paintHex: '#4E82AD',
    paintHighlight: '#83B0D4',
    featured: true,
    about:
      'Distinctive parametric pixel lighting wraps an unexpectedly spacious lounge-like interior on a flat dedicated EV floor. With 800-volt ultra-fast charging that jumps from 10% to 80% in just 18 minutes, long highway journeys become effortless.',
    highlights: [
      '800V architecture supporting 10–80% DC fast charge in 18 mins',
      'Flat-floor cabin with sliding center console and reclining leg rests',
      'Vehicle-to-Load (V2L) outlet powering external devices up to 3.6 kW',
      'Up to 507 km WLTP range on a single full charge',
    ],
    specs: {
      engine: '77.4 kWh Dual-Motor EV',
      engineShort: '77.4 kWh',
      power: '320 hp combined',
      torque: '605 Nm instant',
      mileage: '507 km range (WLTP)',
      mileageShort: '507 km',
      transmission: 'Single-Speed Direct',
      transmissionShort: 'Single-Speed',
      fuelType: 'Electric',
      drivetrain: 'All-Wheel Drive',
      seating: '5 Passengers',
      groundClearance: '160 mm',
      bootSpace: '527 L + 24 L frunk',
      safetyRating: '5-Star Euro NCAP',
      warranty: '8 Years / 160,000 km Battery',
    },
  },
  {
    id: 'honda-civic-rs',
    name: 'Honda Civic RS',
    brand: 'Honda',
    year: 2024,
    category: 'Sedan',
    subtitle: 'Turbo Sport Sedan',
    priceUsd: 31200,
    pricePkrLakhs: 98.9,
    priceInrLakhs: 24.5,
    baseRating: 4.6,
    baseReviewCount: 7410,
    image: MEDIA_ASSETS.carYellowSedan,
    imageClassName: 'object-cover object-[50%_58%] scale-[1.12]',
    blendOnLight: true,
    detailBlendOnLight: true,
    studioAccent: 'from-[#DCE8FF] via-[#F2F6FF] to-[#FFFFFF]',
    studioBg: 'bg-white',
    paintHex: '#EAB308',
    paintHighlight: '#FACC15',
    featured: true,
    about:
      'Low beltlines, crisp honeycomb dash vents, and an eager 1.5-liter turbocharged engine make the Honda Civic RS an effortless all-rounder. Honda Sensing driver assists and agile steering give strong confidence in heavy traffic or on expressways.',
    highlights: [
      '1.5L VTEC Turbo engine with responsive Sport drive mode',
      'Honda Sensing suite with collision mitigation braking',
      'Clean full-width metal honeycomb air-vent interior trim',
      'Dual-zone climate control and remote engine start',
    ],
    specs: {
      engine: '1498 cc VTEC Turbo',
      engineShort: '1498 cc',
      power: '176 hp @ 6,000 rpm',
      torque: '220 Nm @ 1,700 rpm',
      mileage: '14.2 km/l combined',
      mileageShort: '14.2 km/l',
      transmission: 'CVT with Paddle Shifts',
      transmissionShort: 'Automatic',
      fuelType: 'Petrol',
      drivetrain: 'Front-Wheel Drive',
      seating: '5 Passengers',
      groundClearance: '150 mm',
      bootSpace: '497 L',
      safetyRating: '5-Star ASEAN NCAP',
      warranty: '3 Years / 100,000 km',
    },
  },
  {
    id: 'tata-altroz',
    name: 'Tata Altroz Dark',
    brand: 'Tata',
    year: 2024,
    category: 'Hatchback',
    subtitle: 'Premium Hatchback',
    priceUsd: 13200,
    pricePkrLakhs: 44,
    priceInrLakhs: 10.2,
    baseRating: 4.5,
    baseReviewCount: 5320,
    image: MEDIA_ASSETS.carBlackHatchback,
    imageClassName: 'object-cover object-[50%_58%] scale-[1.12]',
    blendOnLight: true,
    detailBlendOnLight: true,
    studioAccent: 'from-[#DCE8FF] via-[#F2F6FF] to-[#FFFFFF]',
    studioBg: 'bg-white',
    paintHex: '#111827',
    paintHighlight: '#374151',
    featured: false,
    about:
      'The Tata Altroz Dark Edition combines a five-star crash-rated platform with crisp turbocharged performance and an all-black athletic finish. Wide 90-degree opening doors and a flat rear floor make daily urban driving remarkably practical.',
    highlights: [
      '90-degree wide-opening doors and flat rear passenger floor',
      'Ventilated front seats and voice-assisted electric sunroof',
      'Six standard airbags with electronic stability program',
      '360-degree surround-view camera for tight city parking',
    ],
    specs: {
      engine: '1199 cc iTurbo Petrol',
      engineShort: '1199 cc',
      power: '118 hp @ 5,500 rpm',
      torque: '170 Nm @ 1,750 rpm',
      mileage: '17.2 km/l combined',
      mileageShort: '17.2 km/l',
      transmission: '6-Speed Manual',
      transmissionShort: 'Manual',
      fuelType: 'Petrol',
      drivetrain: 'Front-Wheel Drive',
      seating: '5 Passengers',
      groundClearance: '165 mm',
      bootSpace: '345 L',
      safetyRating: '5-Star Global NCAP',
      warranty: '3 Years / 100,000 km',
    },
  },
  {
    id: 'bmw-m8',
    name: 'BMW M8 Gran Coupe',
    brand: 'BMW',
    year: 2025,
    category: 'Sports',
    subtitle: 'Four-Door Grand Tourer',
    priceUsd: 138800,
    pricePkrLakhs: 690,
    priceInrLakhs: 244,
    baseRating: 4.9,
    baseReviewCount: 1920,
    image: MEDIA_ASSETS.bannerRedSports,
    imageClassName: 'object-cover object-[66%_58%] scale-[1.16]',
    studioAccent: 'from-[#0A2568] to-[#030E2C]',
    studioBg: 'bg-[#081A4B]',
    paintHex: '#A61124',
    paintHighlight: '#E03349',
    featured: false,
    about:
      'A twin-turbocharged V8 delivers supercar thrust inside a low-slung four-door silhouette upholstered in Merino leather and carbon fiber. Switch seamlessly from quiet continent-crossing comfort to rear-biased M xDrive precision on open roads.',
    highlights: [
      '4.4L M TwinPower Turbo V8 producing 617 hp',
      '0–100 km/h in 3.2 seconds with M xDrive launch control',
      'Carbon-fiber roof and M Carbon Ceramic brake option',
      'Configurable M1/M2 steering wheel driving presets',
    ],
    specs: {
      engine: '4395 cc Twin-Turbo V8',
      engineShort: '4395 cc',
      power: '617 hp @ 6,000 rpm',
      torque: '750 Nm @ 1,800 rpm',
      mileage: '9.1 km/l combined',
      mileageShort: '9.1 km/l',
      transmission: '8-Speed M Steptronic',
      transmissionShort: 'Automatic',
      fuelType: 'Petrol',
      drivetrain: 'M xDrive AWD',
      seating: '4 Passengers',
      groundClearance: '128 mm',
      bootSpace: '440 L',
      safetyRating: '5-Star Rated Chassis',
      warranty: '4 Years / 80,000 km',
    },
  },
  {
    id: 'acura-mdx',
    name: 'Acura MDX Type S',
    brand: 'Acura',
    year: 2025,
    category: 'SUV',
    subtitle: 'Performance 3-Row SUV',
    priceUsd: 74950,
    pricePkrLakhs: 390,
    priceInrLakhs: 95,
    baseRating: 4.6,
    baseReviewCount: 2840,
    image: MEDIA_ASSETS.carBlackSuv,
    imageClassName: 'object-cover object-[50%_58%] scale-[1.08]',
    studioAccent: 'from-[#A5CCF5] via-[#DCEBF9] to-[#FFFFFF]',
    studioBg: 'bg-[#DCE8F6]',
    paintHex: '#181E29',
    paintHighlight: '#3B4659',
    featured: false,
    about:
      'Sharp double-wishbone front suspension and torque-vectoring Super Handling AWD give this three-row SUV the composure of a far smaller sport wagon. A removable middle-row center seat adapts quickly between family errands and road-trip comfort.',
    highlights: [
      '3.0L turbocharged V6 with active exhaust and air suspension',
      'Brembo front brake calipers for confident downhill stopping',
      'Standard torque-vectoring SH-AWD across seven drive modes',
      '16-way massaging front seats with Milano leather trim',
    ],
    specs: {
      engine: '2997 cc Turbo V6',
      engineShort: '2997 cc',
      power: '355 hp @ 5,500 rpm',
      torque: '480 Nm @ 1,400 rpm',
      mileage: '8.9 km/l combined',
      mileageShort: '8.9 km/l',
      transmission: '10-Speed Automatic',
      transmissionShort: 'Automatic',
      fuelType: 'Petrol',
      drivetrain: 'SH-AWD',
      seating: '7 Passengers',
      groundClearance: '185 mm (240 mm lift)',
      bootSpace: '512 L (up to 2,690 L)',
      safetyRating: 'IIHS Top Safety Pick+',
      warranty: '4 Years / 80,000 km',
    },
  },
  {
    id: 'lexus-lx-600',
    name: 'Lexus LX 600',
    brand: 'Lexus',
    year: 2025,
    category: 'SUV',
    subtitle: 'Full-Size Luxury SUV',
    priceUsd: 106850,
    pricePkrLakhs: 920,
    priceInrLakhs: 282,
    baseRating: 4.8,
    baseReviewCount: 3420,
    image: MEDIA_ASSETS.carWhiteSuv,
    imageClassName: 'object-cover object-[50%_72%] scale-[1.28]',
    studioAccent: 'from-[#DCEBFF] to-[#FFFFFF]',
    studioBg: 'bg-[#EBF2FF]',
    paintHex: '#F4F6FA',
    paintHighlight: '#FFFFFF',
    featured: false,
    about:
      'Built on a rigid body-on-frame platform, the Lexus LX 600 pairs effortless twin-turbo V6 torque with a hushed, hand-finished seven-seat cabin. Multi-Terrain Select and adaptive variable suspension keep highway cruises serene and mountain passes composed.',
    highlights: [
      'Twin-turbo 3.4L V6 with 10-speed automatic transmission',
      'Full-time 4WD with Crawl Control and Multi-Terrain Select',
      'Dual-screen infotainment paired with 25-speaker Mark Levinson audio',
      'Four-zone climate concierge and semi-aniline leather seating',
    ],
    specs: {
      engine: '3445 cc Twin-Turbo V6',
      engineShort: '3445 cc',
      power: '409 hp @ 5,200 rpm',
      torque: '650 Nm @ 2,000 rpm',
      mileage: '8.4 km/l combined',
      mileageShort: '8.4 km/l',
      transmission: '10-Speed Automatic',
      transmissionShort: 'Automatic',
      fuelType: 'Petrol',
      drivetrain: 'Full-Time 4WD',
      seating: '7 Passengers',
      groundClearance: '205 mm',
      bootSpace: '311 L (up to 1,812 L)',
      safetyRating: '5-Star ANCAP',
      warranty: '4 Years / 80,000 km',
    },
  },
  {
    id: 'lexus-lc-500',
    name: 'Lexus LC 500',
    brand: 'Lexus',
    year: 2025,
    category: 'Luxury',
    subtitle: 'Flagship Luxury Coupe',
    priceUsd: 99800,
    pricePkrLakhs: 540,
    priceInrLakhs: 239,
    baseRating: 4.9,
    baseReviewCount: 1580,
    image: MEDIA_ASSETS.heroBlueCoupe,
    imageClassName: 'object-cover object-[66%_56%] scale-[1.12]',
    studioAccent: 'from-[#0B2D7A] to-[#030E2C]',
    studioBg: 'bg-[#071A46]',
    paintHex: '#0F45C9',
    paintHighlight: '#3B7BFF',
    featured: false,
    about:
      'Concept-car proportions meet one of the finest naturally aspirated V8 engines in modern motoring. Every stitch, magnesium paddle shifter, and acoustic exhaust note is tuned for pure grand-touring occasion rather than chasing sterile lap numbers.',
    highlights: [
      'Naturally aspirated 5.0L V8 revving cleanly to 7,300 rpm',
      'Takumi-crafted Alcantara and semi-aniline leather cockpit',
      'Active rear steering with Torsen limited-slip differential',
      'Flush door handles and tri-beam ultra-compact LED headlamps',
    ],
    specs: {
      engine: '4969 cc Naturally Aspirated V8',
      engineShort: '4969 cc',
      power: '471 hp @ 7,100 rpm',
      torque: '540 Nm @ 4,800 rpm',
      mileage: '8.8 km/l combined',
      mileageShort: '8.8 km/l',
      transmission: '10-Speed Direct-Shift',
      transmissionShort: 'Automatic',
      fuelType: 'Petrol',
      drivetrain: 'Rear-Wheel Drive',
      seating: '4 Passengers (2+2)',
      groundClearance: '133 mm',
      bootSpace: '197 L',
      safetyRating: '5-Star Structural Safety',
      warranty: '4 Years / 80,000 km',
    },
  },
];

export interface CategoryTileMeta {
  id: CategoryFilter;
  label: string;
  variant: 'blue' | 'white';
  desktopBlue: boolean;
  bodyShape: BodyCategory;
  previewImage: string;
  previewClassName: string;
  blendOnWhite?: boolean;
}

export const CATEGORY_TILES: CategoryTileMeta[] = [
  {
    id: 'SUV',
    label: 'SUV',
    variant: 'blue',
    desktopBlue: true,
    bodyShape: 'SUV',
    previewImage: MEDIA_ASSETS.carBlackFortuner,
    previewClassName: 'object-cover object-[50%_58%] scale-[1.08]',
  },
  {
    id: 'Sedan',
    label: 'Sedan',
    variant: 'white',
    desktopBlue: false,
    bodyShape: 'Sedan',
    previewImage: MEDIA_ASSETS.carYellowSedan,
    previewClassName: 'object-cover object-[50%_58%] scale-[1.15]',
    blendOnWhite: true,
  },
  {
    id: 'Hatchback',
    label: 'Hatchback',
    variant: 'white',
    desktopBlue: true,
    bodyShape: 'Hatchback',
    previewImage: MEDIA_ASSETS.carBlackHatchback,
    previewClassName: 'object-cover object-[50%_58%] scale-[1.15]',
    blendOnWhite: true,
  },
  {
    id: 'Electric',
    label: 'Electric',
    variant: 'blue',
    desktopBlue: false,
    bodyShape: 'Electric',
    previewImage: MEDIA_ASSETS.carBlueElectric,
    previewClassName: 'object-cover object-[50%_56%] scale-[1.12]',
  },
  {
    id: 'Luxury',
    label: 'Luxury',
    variant: 'blue',
    desktopBlue: false,
    bodyShape: 'Luxury',
    previewImage: MEDIA_ASSETS.carBlackSuv,
    previewClassName: 'object-cover object-[50%_58%] scale-[1.1]',
  },
  {
    id: 'Sports',
    label: 'Sports',
    variant: 'white',
    desktopBlue: true,
    bodyShape: 'Sports',
    previewImage: MEDIA_ASSETS.bannerRedSports,
    previewClassName: 'object-cover object-[64%_58%] scale-[1.18]',
  },
  {
    id: 'Hyundai',
    label: 'HYUNDAI',
    variant: 'white',
    desktopBlue: false,
    bodyShape: 'Electric',
    previewImage: MEDIA_ASSETS.carBlueElectric,
    previewClassName: 'object-cover object-[50%_56%] scale-[1.12]',
  },
  {
    id: 'Tata',
    label: 'Tata',
    variant: 'blue',
    desktopBlue: true,
    bodyShape: 'Hatchback',
    previewImage: MEDIA_ASSETS.carBlackHatchback,
    previewClassName: 'object-cover object-[50%_58%] scale-[1.12]',
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'seed-r4',
    vehicleId: 'toyota-fortuner',
    authorId: 'community-4',
    authorName: 'Bilal Mahmood',
    rating: 5,
    title: 'Built like a tank for northern trips',
    comment:
      'Owned the 2.8 Sigma 4 for nearly two years. Ground clearance and low-range 4WD handled broken gravel passes without a single rattle. Second-row ride is slightly stiff when driving solo, but loaded with luggage and passengers it settles nicely.',
    createdAt: '2026-12-14T16:10:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 64,
  },
  {
    id: 'seed-r5',
    vehicleId: 'toyota-fortuner',
    authorId: 'community-5',
    authorName: 'Priya Nair',
    rating: 4,
    title: 'Reliable and commanding, strong resale',
    comment:
      'Road presence and peace of mind on maintenance are second to none. Only knocking off one star because the infotainment screen and third-row space feel a step behind newer monocoque crossovers at this price point.',
    createdAt: '2026-12-11T11:05:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 37,
  },
  {
    id: 'seed-r11',
    vehicleId: 'bmw-x5',
    authorId: 'community-11',
    authorName: 'Kamran Sheikh',
    rating: 5,
    title: 'Effortless inline-six refinement',
    comment:
      'The BMW X5 strikes an ideal balance between plush highway comfort and sharp steering feedback. The split tailgate makes packing luggage simple, and the cabin remains hushed even at motorway speeds.',
    createdAt: '2026-12-10T10:30:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 41,
  },
  {
    id: 'seed-r12',
    vehicleId: 'bmw-m4',
    authorId: 'community-12',
    authorName: 'Usman Raza',
    rating: 5,
    title: 'Relentless acceleration and grip',
    comment:
      'M xDrive puts all 523 hp down cleanly even on slightly damp tarmac. It turns heads everywhere in electric blue, yet stays surprisingly livable in Comfort mode for weekend cruising.',
    createdAt: '2026-12-09T15:15:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 29,
  },
  {
    id: 'seed-r2',
    vehicleId: 'bmw-330i',
    authorId: 'community-2',
    authorName: 'Ayesha Siddiqui',
    rating: 5,
    title: 'Sharpest daily sedan I have owned',
    comment:
      'Balanced steering and punchy mid-range acceleration make commuting genuinely enjoyable. I average 13 km/l in mixed driving. The M Sport suspension is slightly firm over sharp speed bumps, but highway stability is rock solid.',
    createdAt: '2026-12-07T14:40:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 31,
  },
  {
    id: 'seed-r3',
    vehicleId: 'hyundai-ioniq-5',
    authorId: 'community-3',
    authorName: 'Daniel Park',
    rating: 5,
    title: 'Fast charging changes everything',
    comment:
      'The interior feels like a modern lounge—flat floor, huge rear legroom, and peaceful silence. On a fast DC station it genuinely climbs past 80% before I finish grabbing coffee. Real-world highway range sits comfortably around 430 km.',
    createdAt: '2026-12-05T09:20:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 28,
  },
  {
    id: 'seed-r9',
    vehicleId: 'honda-civic-rs',
    authorId: 'community-9',
    authorName: 'Sana Farooq',
    rating: 4,
    title: 'Clean cabin and crisp turbo response',
    comment:
      'Love the minimalist honeycomb dashboard and physical climate knobs. Adaptive cruise and lane keep make motorway trips much less tiring. Watch the front lip on steep driveway ramps since the stance is fairly low.',
    createdAt: '2026-12-02T13:25:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 33,
  },
  {
    id: 'seed-r8',
    vehicleId: 'tata-altroz',
    authorId: 'community-8',
    authorName: 'Rohan Deshmukh',
    rating: 5,
    title: 'Solid build quality and sharp Dark styling',
    comment:
      'The 90-degree opening doors and five-star safety rating sold me immediately. The turbo petrol pulls crisply in city traffic and the all-black cabin feels a class above its price bracket.',
    createdAt: '2026-11-29T07:45:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 44,
  },
  {
    id: 'seed-r1',
    vehicleId: 'lexus-lx-600',
    authorId: 'community-1',
    authorName: 'Hamza Tariq',
    rating: 5,
    title: 'Whisper-quiet on long motorway runs',
    comment:
      'Took the LX 600 with six adults aboard on a long mountain trip. The twin-turbo V6 pulls effortlessly up steep climbs and wind noise barely registers even at cruising speed.',
    createdAt: '2026-11-24T10:15:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 42,
  },
  {
    id: 'seed-r7',
    vehicleId: 'bmw-m8',
    authorId: 'community-7',
    authorName: 'Zainab Qureshi',
    rating: 5,
    title: 'Effortless grand touring power',
    comment:
      'In Comfort mode it glides like an executive coupe; tap M1 and the V8 wakes up instantly with astonishing grip from xDrive. Rear headroom slopes slightly due to the roofline, which is the only compromise for looking this sharp.',
    createdAt: '2026-11-20T12:30:00.000Z',
    helpfulBy: [],
    baseHelpfulCount: 25,
  },
];

export function matchesCategory(vehicle: Vehicle, filter: CategoryFilter | 'All'): boolean {
  if (filter === 'All') return true;
  if (filter === 'Hyundai' || filter === 'Tata') {
    return vehicle.brand === filter;
  }
  return vehicle.category === filter;
}

export function formatPrice(vehicle: Vehicle, currency: CurrencyCode): string {
  if (currency === 'USD') {
    return `$${vehicle.priceUsd.toLocaleString('en-US')}`;
  }
  if (currency === 'INR') {
    if (vehicle.priceInrLakhs >= 100) {
      return `₹${(vehicle.priceInrLakhs / 100).toFixed(2)} Cr`;
    }
    return `₹${vehicle.priceInrLakhs.toFixed(vehicle.priceInrLakhs % 1 === 0 ? 0 : 1)} L`;
  }
  if (vehicle.pricePkrLakhs >= 100) {
    return `PKR ${(vehicle.pricePkrLakhs / 100).toFixed(2)} Cr`;
  }
  return `PKR ${vehicle.pricePkrLakhs.toFixed(vehicle.pricePkrLakhs % 1 === 0 ? 0 : 1)} L`;
}

export function formatCompactCount(count: number): string {
  if (count >= 10000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return count.toLocaleString('en-US');
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function computeVehicleRating(vehicle: Vehicle, allReviews: Review[]): ComputedRating {
  const userReviews = allReviews.filter(
    (r) => r.vehicleId === vehicle.id && r.isUserCreated
  );

  const baseTotal = vehicle.baseReviewCount;
  const r = vehicle.baseRating;
  const fiveShare = Math.min(0.86, Math.max(0.42, (r - 3.6) * 0.62));
  const fourShare = Math.min(0.38, Math.max(0.08, 0.9 - fiveShare - (5 - r) * 0.1));
  const threeShare = Math.max(0.03, (5 - r) * 0.08);
  const twoShare = Math.max(0.01, (5 - r) * 0.035);

  const d5 = Math.round(baseTotal * fiveShare);
  const d4 = Math.round(baseTotal * fourShare);
  const d3 = Math.round(baseTotal * threeShare);
  const d2 = Math.round(baseTotal * twoShare);
  const d1 = Math.max(0, baseTotal - d5 - d4 - d3 - d2);

  const distribution: Record<1 | 2 | 3 | 4 | 5, number> = {
    1: d1,
    2: d2,
    3: d3,
    4: d4,
    5: d5,
  };

  let weightedSum = vehicle.baseRating * baseTotal;
  for (const rev of userReviews) {
    const clamped = Math.min(5, Math.max(1, Math.round(rev.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[clamped] += 1;
    weightedSum += clamped;
  }

  const totalCount = baseTotal + userReviews.length;
  const average = totalCount > 0 ? weightedSum / totalCount : 0;

  return {
    average: Math.round(average * 10) / 10,
    count: totalCount,
    distribution,
  };
}
