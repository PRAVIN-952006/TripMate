import { Image } from 'expo-image';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useState } from 'react';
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
  withSpring,
} from 'react-native-reanimated';

import { Spacing } from '@/constants/theme';
import {
  CATEGORY_META_MAP,
  type ExplorePlace,
} from '@/features/places/types';
import { useTheme } from '@/hooks/use-theme';

export interface PlaceCardProps {
  place: ExplorePlace;
  onPress: (place: ExplorePlace) => void;
}

export function PlaceCard({ place, onPress }: PlaceCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const scale = useSharedValue(1);
  const theme = useTheme();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const meta = CATEGORY_META_MAP[place.category];
  const accent = isDark ? meta.accentDark : meta.accentLight;
  const tint = isDark ? meta.tintDark : meta.tintLight;
  const cardBg = isDark ? '#171B1F' : '#FFFFFF';
  const borderColor = isDark ? '#252B32' : '#EAE6DF';

  const resolvedSource =
    !imageFailed && (place.imageSource ?? (place.imageUrl ? { uri: place.imageUrl } : undefined));

  const iconName = {
    ios: meta.sfSymbol,
    android: meta.materialIcon,
    web: meta.materialIcon,
  } as SymbolViewProps['name'];

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.outerWrap, animatedStyle]}>
      <Pressable
        onPress={() => onPress(place)}
        onPressIn={() => {
          scale.value = withSpring(0.985, { damping: 20, stiffness: 320 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 18, stiffness: 280 });
        }}
        accessibilityRole="button"
        accessibilityLabel={`${place.name}, ${meta.singularLabel} in ${place.location}`}
        accessibilityHint="Opens place details preview"
        style={[
          styles.card,
          {
            backgroundColor: cardBg,
            borderColor,
          },
          !isDark && styles.cardShadow,
        ]}
      >
        <View style={[styles.mediaContainer, { backgroundColor: tint }]}>
          {resolvedSource ? (
            <Image
              source={resolvedSource}
              style={styles.image}
              contentFit="cover"
              transition={220}
              onError={() => setImageFailed(true)}
            />
          ) : (
            <View style={styles.placeholder}>
              <View
                style={[
                  styles.placeholderMedallion,
                  {
                    backgroundColor: isDark
                      ? 'rgba(255,255,255,0.08)'
                      : 'rgba(255,255,255,0.85)',
                  },
                ]}
              >
                <SymbolView name={iconName} size={28} tintColor={accent} />
              </View>
              <Text style={[styles.placeholderLabel, { color: accent }]}>
                {meta.singularLabel}
              </Text>
            </View>
          )}

          {/* Subtle frosted category pill */}
          <View
            style={[
              styles.categoryBadge,
              {
                backgroundColor: isDark
                  ? 'rgba(18, 22, 26, 0.86)'
                  : 'rgba(255, 255, 255, 0.92)',
                borderColor: isDark
                  ? 'rgba(255, 255, 255, 0.12)'
                  : 'rgba(23, 25, 28, 0.08)',
              },
            ]}
          >
            <View style={[styles.categoryDot, { backgroundColor: accent }]} />
            <Text style={[styles.categoryBadgeText, { color: theme.text }]}>
              {meta.singularLabel}
            </Text>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.locationRow}>
            <SymbolView
              name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
              size={13}
              tintColor={accent}
            />
            <Text
              numberOfLines={1}
              style={[styles.locationText, { color: theme.textSecondary }]}
            >
              {place.location}
            </Text>
          </View>

          <Text
            numberOfLines={2}
            style={[styles.title, { color: theme.text }]}
          >
            {place.name}
          </Text>

          <Text
            numberOfLines={2}
            style={[styles.summary, { color: theme.textSecondary }]}
          >
            {place.summary}
          </Text>

          <View
            style={[
              styles.footer,
              { borderTopColor: isDark ? '#232930' : '#F1EEE8' },
            ]}
          >
            <Text style={[styles.footerAction, { color: accent }]}>
              View details
            </Text>
            <SymbolView
              name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
              size={13}
              tintColor={accent}
            />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outerWrap: {
    flex: 1,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardShadow: {
    shadowColor: '#1C1917',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 3,
  },
  mediaContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    position: 'relative',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  placeholderMedallion: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  categoryDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  categoryBadgeText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  body: {
    padding: Spacing.three,
    gap: 6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  locationText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  summary: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    marginTop: 2,
  },
  footer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerAction: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
});
