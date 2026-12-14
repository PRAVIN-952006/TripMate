import { SymbolView } from 'expo-symbols';
import { useEffect } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Spacing } from '@/constants/theme';
import {
  CATEGORY_META_MAP,
  type ExploreCategoryFilter,
} from '@/features/places/types';
import { useTheme } from '@/hooks/use-theme';

export function ExploreLoadingSkeleton({ count = 3 }: { count?: number }) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const pulse = useSharedValue(0.45);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(0.85, { duration: 750 }),
        withTiming(0.45, { duration: 750 }),
      ),
      -1,
      false,
    );
  }, [pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
  }));

  const cardBg = isDark ? '#171B1F' : '#FFFFFF';
  const borderColor = isDark ? '#252B32' : '#EAE6DF';
  const blockBg = isDark ? '#252B32' : '#ECE9E2';

  return (
    <View style={styles.skeletonList} accessibilityLabel="Loading places">
      {Array.from({ length: count }).map((_, index) => (
        <Animated.View
          key={index}
          style={[
            styles.skeletonCard,
            { backgroundColor: cardBg, borderColor },
            pulseStyle,
          ]}
        >
          <View style={[styles.skeletonMedia, { backgroundColor: blockBg }]} />
          <View style={styles.skeletonBody}>
            <View style={[styles.skeletonLineSm, { backgroundColor: blockBg }]} />
            <View style={[styles.skeletonLineLg, { backgroundColor: blockBg }]} />
            <View style={[styles.skeletonLineMd, { backgroundColor: blockBg }]} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

export interface ExploreEmptyStateProps {
  query: string;
  selectedCategory: ExploreCategoryFilter;
  onReset: () => void;
}

export function ExploreEmptyState({
  query,
  selectedCategory,
  onReset,
}: ExploreEmptyStateProps) {
  const theme = useTheme();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const accent = isDark ? '#2DD4BF' : '#0F6B6E';
  const catLabel = CATEGORY_META_MAP[selectedCategory].label;

  const trimmed = query.trim();
  let subtitle = 'Try switching categories or searching with a different place name.';
  if (trimmed && selectedCategory !== 'all') {
    subtitle = `No ${catLabel.toLowerCase()} matched "${trimmed}". Try clearing your search or viewing all categories.`;
  } else if (trimmed) {
    subtitle = `We couldn't find any places matching "${trimmed}".`;
  } else if (selectedCategory !== 'all') {
    subtitle = `There are no ${catLabel.toLowerCase()} in this list right now.`;
  }

  return (
    <View
      style={[
        styles.stateCard,
        {
          backgroundColor: isDark ? '#171B1F' : '#FFFFFF',
          borderColor: isDark ? '#252B32' : '#EAE6DF',
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: isDark ? '#122B2D' : '#E6F4F4' },
        ]}
      >
        <SymbolView
          name={{ ios: 'map', android: 'explore_off', web: 'explore_off' }}
          size={26}
          tintColor={accent}
        />
      </View>

      <Text style={[styles.stateTitle, { color: theme.text }]}>
        No matching places
      </Text>
      <Text style={[styles.stateBody, { color: theme.textSecondary }]}>
        {subtitle}
      </Text>

      <Pressable
        onPress={onReset}
        accessibilityRole="button"
        accessibilityLabel="Reset search and category filters"
        style={({ pressed }) => [
          styles.primaryButton,
          { backgroundColor: accent },
          pressed && styles.pressed,
        ]}
      >
        <Text
          style={[
            styles.primaryButtonText,
            { color: isDark ? '#0B0F10' : '#FFFFFF' },
          ]}
        >
          Reset filters
        </Text>
      </Pressable>
    </View>
  );
}

export interface ExploreErrorStateProps {
  message?: string | null;
  onRetry: () => void;
}

export function ExploreErrorState({
  message,
  onRetry,
}: ExploreErrorStateProps) {
  const theme = useTheme();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const danger = isDark ? '#F87171' : '#C2410C';

  return (
    <View
      style={[
        styles.stateCard,
        {
          backgroundColor: isDark ? '#171B1F' : '#FFFFFF',
          borderColor: isDark ? '#252B32' : '#EAE6DF',
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: isDark ? '#2E1818' : '#FEF2F2' },
        ]}
      >
        <SymbolView
          name={{
            ios: 'exclamationmark.triangle.fill',
            android: 'error_outline',
            web: 'error_outline',
          }}
          size={26}
          tintColor={danger}
        />
      </View>

      <Text style={[styles.stateTitle, { color: theme.text }]}>
        Unable to load places
      </Text>
      <Text style={[styles.stateBody, { color: theme.textSecondary }]}>
        {message ||
          'Something went wrong while fetching places. Please try again in a moment.'}
      </Text>

      <Pressable
        onPress={onRetry}
        accessibilityRole="button"
        accessibilityLabel="Try loading places again"
        style={({ pressed }) => [
          styles.primaryButton,
          { backgroundColor: isDark ? '#2DD4BF' : '#0F6B6E' },
          pressed && styles.pressed,
        ]}
      >
        <Text
          style={[
            styles.primaryButtonText,
            { color: isDark ? '#0B0F10' : '#FFFFFF' },
          ]}
        >
          Try again
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  skeletonList: {
    gap: Spacing.three,
  },
  skeletonCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  skeletonMedia: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  skeletonBody: {
    padding: Spacing.three,
    gap: 10,
  },
  skeletonLineSm: {
    width: '36%',
    height: 12,
    borderRadius: 6,
  },
  skeletonLineLg: {
    width: '74%',
    height: 18,
    borderRadius: 8,
  },
  skeletonLineMd: {
    width: '92%',
    height: 14,
    borderRadius: 6,
  },
  stateCard: {
    marginTop: Spacing.three,
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.five,
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  stateTitle: {
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  stateBody: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 320,
  },
  primaryButton: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 999,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
