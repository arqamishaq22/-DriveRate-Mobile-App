export type BodyCategory =
  | 'SUV'
  | 'Sedan'
  | 'Hatchback'
  | 'Electric'
  | 'Luxury'
  | 'Sports';

export type CategoryFilter = BodyCategory | 'Hyundai' | 'Tata';

export type FuelType = 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';

export type CurrencyCode = 'PKR' | 'INR' | 'USD';

export type SortOption = 'rating' | 'reviews' | 'price-asc' | 'price-desc';

export type AppScreen =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'home'
  | 'categories'
  | 'catalog'
  | 'detail'
  | 'rate'
  | 'reviews'
  | 'analytics'
  | 'profile';

export type ProfileSubView =
  | 'main'
  | 'my-reviews'
  | 'favorites'
  | 'notifications'
  | 'settings'
  | 'edit-profile'
  | 'help'
  | 'about';

export interface VehicleSpecs {
  engine: string;
  engineShort: string;
  power: string;
  torque: string;
  mileage: string;
  mileageShort: string;
  transmission: string;
  transmissionShort: string;
  fuelType: FuelType;
  drivetrain: string;
  seating: string;
  groundClearance: string;
  bootSpace: string;
  safetyRating: string;
  warranty: string;
}

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  year: number;
  category: BodyCategory;
  subtitle: string;
  priceUsd: number;
  pricePkrLakhs: number;
  priceInrLakhs: number;
  baseRating: number;
  baseReviewCount: number;
  image: string;
  imageClassName?: string;
  detailImage?: string;
  detailImageClassName?: string;
  blendOnLight?: boolean;
  detailBlendOnLight?: boolean;
  variants?: { label: string; image: string; className?: string; swatchClass: string; blendOnLight?: boolean }[];
  studioAccent: string;
  studioBg: string;
  paintHex: string;
  paintHighlight: string;
  featured: boolean;
  about: string;
  highlights: string[];
  specs: VehicleSpecs;
}

export interface Review {
  id: string;
  vehicleId: string;
  authorId: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  helpfulBy: string[];
  baseHelpfulCount: number;
  photoDataUrl?: string;
  isUserCreated?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  avatarDataUrl?: string;
  isGuest: boolean;
  joinedAt: string;
}

export interface StoredAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  avatarColor: string;
  avatarDataUrl?: string;
  joinedAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  vehicleId?: string;
}

export interface AppSettings {
  currency: CurrencyCode;
  reviewReminders: boolean;
  compactCards: boolean;
}

export interface ComputedRating {
  average: number;
  count: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}
