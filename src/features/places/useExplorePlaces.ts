import { useCallback, useMemo, useState } from 'react';

import { MOCK_PLACES } from '@/features/places/mockPlaces';
import type {
  ExploreCategoryFilter,
  ExplorePlace,
  ExploreStatus,
} from '@/features/places/types';

/**
 * Pure, single-source filtering helper for Explore places.
 * Combines category filtering and case-insensitive place-name search.
 */
export function filterExplorePlaces(
  places: readonly ExplorePlace[],
  query: string,
  selectedCategory: ExploreCategoryFilter,
): ExplorePlace[] {
  const normalizedQuery = query.trim().toLowerCase();

  return places.filter((place) => {
    const matchesCategory =
      selectedCategory === 'all' || place.category === selectedCategory;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return place.name.toLowerCase().includes(normalizedQuery);
  });
}

export interface UseExplorePlacesResult {
  places: readonly ExplorePlace[];
  filteredPlaces: ExplorePlace[];
  categoryCounts: Record<ExploreCategoryFilter, number>;
  query: string;
  selectedCategory: ExploreCategoryFilter;
  status: ExploreStatus;
  errorMessage: string | null;
  hasActiveFilters: boolean;
  setQuery: (nextQuery: string) => void;
  setSelectedCategory: (category: ExploreCategoryFilter) => void;
  clearSearch: () => void;
  resetFilters: () => void;
  retry: () => void;
}

/**
 * Screen-level hook for Explore filtering and API-ready view state.
 * Keeps all search, category, loading, empty, and error state in one place.
 */
export function useExplorePlaces(
  sourcePlaces: readonly ExplorePlace[] = MOCK_PLACES,
): UseExplorePlacesResult {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ExploreCategoryFilter>('all');
  const [status, setStatus] = useState<ExploreStatus>('ready');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const filteredPlaces = useMemo(
    () => filterExplorePlaces(sourcePlaces, query, selectedCategory),
    [sourcePlaces, query, selectedCategory],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<ExploreCategoryFilter, number> = {
      all: sourcePlaces.length,
      hotel: 0,
      restaurant: 0,
      cafe: 0,
      attraction: 0,
      park: 0,
      museum: 0,
    };

    for (const place of sourcePlaces) {
      counts[place.category] += 1;
    }

    return counts;
  }, [sourcePlaces]);

  const clearSearch = useCallback(() => {
    setQuery('');
  }, []);

  const resetFilters = useCallback(() => {
    setQuery('');
    setSelectedCategory('all');
  }, []);

  const retry = useCallback(() => {
    setErrorMessage(null);
    setStatus('ready');
  }, []);

  const hasActiveFilters =
    query.trim().length > 0 || selectedCategory !== 'all';

  return {
    places: sourcePlaces,
    filteredPlaces,
    categoryCounts,
    query,
    selectedCategory,
    status,
    errorMessage,
    hasActiveFilters,
    setQuery,
    setSelectedCategory,
    clearSearch,
    resetFilters,
    retry,
  };
}
