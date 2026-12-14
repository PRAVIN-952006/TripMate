import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';

import { Fonts, Spacing } from '@/constants/theme';
import {
  CATEGORY_META_MAP,
  buildPlaceDetailsHref,
  type ExplorePlace,
} from '@/features/places/types';
import { useTheme } from '@/hooks/use-theme';

export interface PlacePreviewModalProps {
  place: ExplorePlace | null;
  onClose: () => void;
}

/**
 * Tactile quick-view modal triggered when tapping a PlaceCard.
 * Displays honest place info and the stable Expo Router target route
 * (`/place/[id]`) until the dedicated Place Details route is added.
 */
export function PlacePreviewModal({ place, onClose }: PlacePreviewModalProps) {
  const theme = useTheme();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  if (!place) {
    return null;
  }

  const meta = CATEGORY_META_MAP[place.category];
  const accent = isDark ? meta.accentDark : meta.accentLight;
  const tint = isDark ? meta.tintDark : meta.tintLight;
  const targetHref = buildPlaceDetailsHref(place.id);
  const resolvedSource =
    place.imageSource ?? (place.imageUrl ? { uri: place.imageUrl } : undefined);

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close place preview"
        />

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: isDark ? '#171B1F' : '#FFFFFF',
              borderColor: isDark ? '#262C33' : '#EAE6DF',
            },
          ]}
        >
          <View style={[styles.heroWrap, { backgroundColor: tint }]}>
            {resolvedSource && (
              <Image
                source={resolvedSource}
                style={styles.heroImage}
                contentFit="cover"
              />
            )}
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Close preview"
              style={({ pressed }) => [
                styles.closeButton,
                {
                  backgroundColor: isDark
                    ? 'rgba(18, 22, 26, 0.85)'
                    : 'rgba(255, 255, 255, 0.92)',
                },
                pressed && styles.pressed,
              ]}
            >
              <SymbolView
                name={{ ios: 'xmark', android: 'close', web: 'close' }}
                size={14}
                tintColor={theme.text}
              />
            </Pressable>
          </View>

          <View style={styles.content}>
            <View style={[styles.catPill, { backgroundColor: tint }]}>
              <View style={[styles.catDot, { backgroundColor: accent }]} />
              <Text style={[styles.catText, { color: accent }]}>
                {meta.singularLabel}
              </Text>
            </View>

            <Text style={[styles.title, { color: theme.text }]}>
              {place.name}
            </Text>

            <View style={styles.locationRow}>
              <SymbolView
                name={{
                  ios: 'mappin.and.ellipse',
                  android: 'location_on',
                  web: 'location_on',
                }}
                size={15}
                tintColor={accent}
              />
              <Text style={[styles.location, { color: theme.textSecondary }]}>
                {place.location}
              </Text>
            </View>

            <Text style={[styles.summary, { color: theme.textSecondary }]}>
              {place.summary}
            </Text>

            <View
              style={[
                styles.routeBox,
                {
                  backgroundColor: isDark ? '#101417' : '#F7F5F0',
                  borderColor: isDark ? '#252B32' : '#E7E3DA',
                },
              ]}
            >
              <Text style={[styles.routeLabel, { color: theme.textSecondary }]}>
                Place Details route contract (coming soon)
              </Text>
              <Text style={[styles.routeCode, { color: accent }]}>
                {targetHref}
              </Text>
            </View>

            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.doneButton,
                { backgroundColor: isDark ? '#2DD4BF' : '#0F6B6E' },
                pressed && styles.pressed,
              ]}
            >
              <Text
                style={[
                  styles.doneButtonText,
                  { color: isDark ? '#0B0F10' : '#FFFFFF' },
                ]}
              >
                Done
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(11, 14, 17, 0.56)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.three,
  },
  sheet: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
  },
  heroWrap: {
    width: '100%',
    aspectRatio: 16 / 9,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: Spacing.four,
    gap: 10,
  },
  catPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  catDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  catText: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  location: {
    fontSize: 14,
    fontWeight: '600',
  },
  summary: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 2,
  },
  routeBox: {
    marginTop: 4,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  routeLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  routeCode: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '600',
  },
  doneButton: {
    marginTop: 6,
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: 'center',
  },
  doneButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
