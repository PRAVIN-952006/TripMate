import type { ExplorePlace } from '@/features/places/types';

const PLACE_ARTWORK = {
  hotel: require('@/assets/images/places/hotel.jpg'),
  restaurant: require('@/assets/images/places/restaurant.jpg'),
  cafe: require('@/assets/images/places/cafe.jpg'),
  attraction: require('@/assets/images/places/attraction.jpg'),
  park: require('@/assets/images/places/park.jpg'),
  museum: require('@/assets/images/places/museum.jpg'),
} as const;

/**
 * Curated local mock places across all six TripMate categories.
 * Contains strictly honest descriptive fields—no fabricated ratings, prices,
 * or opening hours—so the UI stays truthful before live API integration.
 */
export const MOCK_PLACES: readonly ExplorePlace[] = [
  {
    id: 'place-goa-fontainhas-courtyard',
    name: 'Fontainhas Heritage Courtyard Inn',
    category: 'hotel',
    location: 'Panaji, Goa',
    summary: 'Restored Indo-Portuguese courtyard stay tucked along the quiet lanes of Old Panaji.',
    imageSource: PLACE_ARTWORK.hotel,
  },
  {
    id: 'place-udaipur-pichola-haveli',
    name: 'Lake Pichola Sandstone Haveli & Residency',
    category: 'hotel',
    location: 'Old City, Udaipur',
    summary: 'Traditional lakeside haveli featuring carved sandstone balconies and breezy inner terraces.',
    imageSource: PLACE_ARTWORK.hotel,
  },
  {
    id: 'place-kochi-malabar-veranda',
    name: 'Malabar Veranda Coastal Kitchen',
    category: 'restaurant',
    location: 'Fort Kochi, Kerala',
    summary: 'Open-air waterfront dining room celebrating regional coastal recipes and spice-trade heritage.',
    imageSource: PLACE_ARTWORK.restaurant,
  },
  {
    id: 'place-jaipur-johari-thali-house',
    name: 'Johari Bazaar Heritage Courtyard Dining Hall',
    category: 'restaurant',
    location: 'Pink City, Jaipur',
    summary: 'Lantern-lit courtyard restaurant serving classic Rajasthani plates in the historic market quarter.',
    imageSource: PLACE_ARTWORK.restaurant,
  },
  {
    id: 'place-pondicherry-white-town-roastery',
    name: 'Rue Suffren Courtyard Coffee Roastery',
    category: 'cafe',
    location: 'White Town, Puducherry',
    summary: 'Sunlit colonial-era garden cafe known for single-estate South Indian filter pours and quiet reading nooks.',
    imageSource: PLACE_ARTWORK.cafe,
  },
  {
    id: 'place-darjeeling-himalayan-tea-room',
    name: 'Glenary Hilltop Conservatory Tea & Espresso Bar',
    category: 'cafe',
    location: 'Mall Road, Darjeeling',
    summary: 'Glass-walled hill-station cafe overlooking the valley with small-batch tea and baked goods.',
    imageSource: PLACE_ARTWORK.cafe,
  },
  {
    id: 'place-jaipur-amer-hill-fort',
    name: 'Amer Sandstone Hill Fort & Palace Complex',
    category: 'attraction',
    location: 'Amer, Jaipur',
    summary: 'Hilltop Rajput fortress complex famed for its sweeping ramparts, mirrored halls, and sunrise views.',
    imageSource: PLACE_ARTWORK.attraction,
  },
  {
    id: 'place-hampi-virupaksha-bazaar',
    name: 'Hampi Vijayanagara Stone Chariot & Bazaar',
    category: 'attraction',
    location: 'Hampi, Karnataka',
    summary: 'Granite boulder landscape studded with centuries-old temple pavilions and riverside ruins.',
    imageSource: PLACE_ARTWORK.attraction,
  },
  {
    id: 'place-prayagraj-chandrashekhar-azad-park',
    name: 'Chandrashekhar Azad Park & Botanical Gardens',
    category: 'park',
    location: 'Civil Lines, Prayagraj',
    summary: 'Expansive heritage city park shaded by century-old trees with quiet morning walking loops.',
    imageSource: PLACE_ARTWORK.park,
  },
  {
    id: 'place-bengaluru-lalbagh-glasshouse',
    name: 'Lalbagh Botanical Garden & Lotus Conservatory',
    category: 'park',
    location: 'Mavalli, Bengaluru',
    summary: 'Historic botanical reserve anchored by its glass conservatory, ancient rock outcrop, and lotus lake.',
    imageSource: PLACE_ARTWORK.park,
  },
  {
    id: 'place-mumbai-csmvs-museum',
    name: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya',
    category: 'museum',
    location: 'Kala Ghoda, Mumbai',
    summary: 'Grand Indo-Saracenic cultural museum housing sculpture galleries, decorative arts, and natural history wings.',
    imageSource: PLACE_ARTWORK.museum,
  },
  {
    id: 'place-prayagraj-allahabad-museum',
    name: 'Allahabad Museum & Heritage Sculpture Gallery',
    category: 'museum',
    location: 'Kamla Nehru Road, Prayagraj',
    summary: 'National-level museum inside Azad Park showcasing ancient terracotta, manuscripts, and modern Indian art.',
    imageSource: PLACE_ARTWORK.museum,
  },
];
