import type { ImageSource } from 'expo-image';

/**
 * Supported place categories aligned with TripMate's core Place model.
 */
export type PlaceCategory =
  | 'hotel'
  | 'restaurant'
  | 'cafe'
  | 'attraction'
  | 'park'
  | 'museum';

export type ExploreCategoryFilter = 'all' | PlaceCategory;

export type ExploreStatus = 'ready' | 'loading' | 'error';

/**
 * Local Explore place model.
 * Keeps strictly honest fields (no fabricated ratings, prices, or opening hours)
 * and stays compatible with future OpenStreetMap / Overpass API integration.
 */
export interface ExplorePlace {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
  summary: string;
  imageSource?: ImageSource;
  imageUrl?: string;
}

export interface CategoryMeta {
  key: ExploreCategoryFilter;
  label: string;
  singularLabel: string;
  sfSymbol: string;
  materialIcon: string;
  accentLight: string;
  accentDark: string;
  tintLight: string;
  tintDark: string;
}

export const CATEGORY_FILTERS: readonly CategoryMeta[] = [
  {
    key: 'all',
    label: 'All',
    singularLabel: 'Place',
    sfSymbol: 'sparkles',
    materialIcon: 'auto_awesome',
    accentLight: '#0F6B6E',
    accentDark: '#2DD4BF',
    tintLight: '#E6F4F4',
    tintDark: '#122B2D',
  },
  {
    key: 'hotel',
    label: 'Hotels',
    singularLabel: 'Hotel',
    sfSymbol: 'bed.double.fill',
    materialIcon: 'hotel',
    accentLight: '#C25934',
    accentDark: '#F28B66',
    tintLight: '#FCEEE8',
    tintDark: '#2E1B15',
  },
  {
    key: 'restaurant',
    label: 'Restaurants',
    singularLabel: 'Restaurant',
    sfSymbol: 'fork.knife',
    materialIcon: 'restaurant',
    accentLight: '#B45309',
    accentDark: '#FBBF24',
    tintLight: '#FEF3C7',
    tintDark: '#2C2111',
  },
  {
    key: 'cafe',
    label: 'Cafes',
    singularLabel: 'Cafe',
    sfSymbol: 'cup.and.saucer.fill',
    materialIcon: 'local_cafe',
    accentLight: '#7C4D2B',
    accentDark: '#D9A074',
    tintLight: '#F5ECE4',
    tintDark: '#271D16',
  },
  {
    key: 'attraction',
    label: 'Attractions',
    singularLabel: 'Attraction',
    sfSymbol: 'star.circle.fill',
    materialIcon: 'attractions',
    accentLight: '#3749B8',
    accentDark: '#818CF8',
    tintLight: '#EAEFFE',
    tintDark: '#1A1F38',
  },
  {
    key: 'park',
    label: 'Parks',
    singularLabel: 'Park',
    sfSymbol: 'leaf.fill',
    materialIcon: 'park',
    accentLight: '#1E7A4C',
    accentDark: '#4ADE80',
    tintLight: '#E6F6ED',
    tintDark: '#14291E',
  },
  {
    key: 'museum',
    label: 'Museums',
    singularLabel: 'Museum',
    sfSymbol: 'building.columns.fill',
    materialIcon: 'museum',
    accentLight: '#6B4696',
    accentDark: '#C084FC',
    tintLight: '#F2ECFA',
    tintDark: '#231A30',
  },
] as const;

export const CATEGORY_META_MAP: Record<ExploreCategoryFilter, CategoryMeta> =
  CATEGORY_FILTERS.reduce(
    (acc, item) => {
      acc[item.key] = item;
      return acc;
    },
    {} as Record<ExploreCategoryFilter, CategoryMeta>,
  );

/**
 * Planned Expo Router route contract for the upcoming Place Details screen.
 * Coordinated via stable place IDs without introducing a competing route file.
 */
export const PLACE_DETAILS_ROUTE_TEMPLATE = '/place/[id]' as const;

export function buildPlaceDetailsHref(placeId: string): string {
  return `/place/${encodeURIComponent(placeId)}`;
}
