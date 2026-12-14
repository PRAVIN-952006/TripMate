import { useCallback, useState } from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CategoryFilterBar } from '@/components/places/CategoryFilterBar';
import { ExploreSearchBar } from '@/components/places/ExploreSearchBar';
import {
  ExploreEmptyState,
  ExploreErrorState,
  ExploreLoadingSkeleton,
} from '@/components/places/ExploreStateView';
import { PlaceCard } from '@/components/places/PlaceCard';
import { PlacePreviewModal } from '@/components/places/PlacePreviewModal';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  CATEGORY_META_MAP,
  type ExplorePlace,
} from '@/features/places/types';
import { useExplorePlaces } from '@/features/places/useExplorePlaces';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const {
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
  } = useExplorePlaces();

  const [selectedPlace, setSelectedPlace] = useState<ExplorePlace | null>(null);

  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const theme = useTheme();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const isWide = width >= 680;
  const numColumns = isWide ? 2 : 1;

  const canvasBg = isDark ? '#0E1113' : '#FAF9F6';
  const accent = isDark ? '#2DD4BF' : '#0F6B6E';
  const dividerColor = isDark ? '#1E2329' : '#ECE8E1';

  const handlePressPlace = useCallback((place: ExplorePlace) => {
    // Route contract ready for upcoming Place Details screen:
    // router.push(buildPlaceDetailsHref(place.id))
    setSelectedPlace(place);
  }, []);

  const activeCategoryLabel = CATEGORY_META_MAP[selectedCategory].label;
  const resultSummary = (() => {
    const count = filteredPlaces.length;
    const noun =
      selectedCategory === 'all'
        ? count === 1
          ? 'place'
          : 'places'
        : count === 1
          ? CATEGORY_META_MAP[selectedCategory].singularLabel.toLowerCase()
          : activeCategoryLabel.toLowerCase();

    if (query.trim().length > 0) {
      return `${count} ${noun} for "${query.trim()}"`;
    }
    return `${count} ${noun} to discover`;
  })();

  const topPadding = Platform.select({
    ios: Math.max(insets.top, 20) + 8,
    android: insets.top + 14,
    web: 24,
    default: 18,
  });

  const bottomPadding =
    Platform.OS === 'web' ? 116 : insets.bottom + BottomTabInset + 32;

  const renderStateBody = () => {
    if (status === 'loading') {
      return <ExploreLoadingSkeleton count={3} />;
    }
    if (status === 'error') {
      return <ExploreErrorState message={errorMessage} onRetry={retry} />;
    }
    return (
      <ExploreEmptyState
        query={query}
        selectedCategory={selectedCategory}
        onReset={resetFilters}
      />
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: canvasBg }]}>
      <View style={styles.shell}>
        {/* Persistent top header & controls (keeps TextInput focus stable) */}
        <View
          style={[
            styles.headerBlock,
            {
              paddingTop: topPadding,
              borderBottomColor: dividerColor,
            },
          ]}
        >
          <View style={styles.titleBlock}>
            <Text style={[styles.eyebrow, { color: accent }]}>
              TRIPMATE DISCOVERY
            </Text>
            <Text style={[styles.title, { color: theme.text }]}>
              Explore Places
            </Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              Discover stays, local kitchens, quiet cafes, parks, landmarks, and
              museums for your next journey.
            </Text>
          </View>

          <ExploreSearchBar
            value={query}
            onChangeText={setQuery}
            onClear={clearSearch}
          />

          <CategoryFilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            counts={categoryCounts}
          />

          {status === 'ready' && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryText, { color: theme.textSecondary }]}>
                {resultSummary}
              </Text>
              {hasActiveFilters && (
                <Pressable
                  onPress={resetFilters}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Clear all filters"
                  style={({ pressed }) => pressed && styles.pressed}
                >
                  <Text style={[styles.resetLink, { color: accent }]}>
                    Reset
                  </Text>
                </Pressable>
              )}
            </View>
          )}
        </View>

        <FlatList
          key={`explore-grid-${numColumns}`}
          data={status === 'ready' ? filteredPlaces : []}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          style={styles.list}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: bottomPadding },
          ]}
          columnWrapperStyle={numColumns > 1 ? styles.columnRow : undefined}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={renderStateBody()}
          renderItem={({ item }) => (
            <View style={numColumns > 1 ? styles.gridCell : styles.singleCell}>
              <PlaceCard place={item} onPress={handlePressPlace} />
            </View>
          )}
        />
      </View>

      <PlacePreviewModal
        place={selectedPlace}
        onClose={() => setSelectedPlace(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  headerBlock: {
    paddingHorizontal: Spacing.three,
    paddingBottom: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  titleBlock: {
    gap: 4,
    paddingHorizontal: 2,
  },
  eyebrow: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  summaryText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
  resetLink: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    flexGrow: 1,
  },
  columnRow: {
    gap: Spacing.three,
  },
  gridCell: {
    flex: 1,
    maxWidth: '50%',
  },
  singleCell: {
    width: '100%',
  },
  separator: {
    height: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
});
