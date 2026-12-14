import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';

import { Spacing } from '@/constants/theme';
import {
  CATEGORY_FILTERS,
  type ExploreCategoryFilter,
} from '@/features/places/types';
import { useTheme } from '@/hooks/use-theme';

export interface CategoryFilterBarProps {
  selectedCategory: ExploreCategoryFilter;
  onSelectCategory: (category: ExploreCategoryFilter) => void;
  counts?: Partial<Record<ExploreCategoryFilter, number>>;
}

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  counts,
}: CategoryFilterBarProps) {
  const theme = useTheme();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      accessibilityRole="tablist"
    >
      {CATEGORY_FILTERS.map((cat) => {
        const isSelected = selectedCategory === cat.key;
        const accent = isDark ? cat.accentDark : cat.accentLight;
        const activeBg = isDark ? accent : accent;
        const activeText = isDark ? '#0B0F10' : '#FFFFFF';
        const idleBg = isDark ? '#171B1F' : '#FFFFFF';
        const idleBorder = isDark ? '#262C33' : '#E5E1D8';
        const count = counts?.[cat.key];

        const iconName = {
          ios: cat.sfSymbol,
          android: cat.materialIcon,
          web: cat.materialIcon,
        } as SymbolViewProps['name'];

        return (
          <Pressable
            key={cat.key}
            onPress={() => onSelectCategory(cat.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${cat.label} category`}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: isSelected ? activeBg : idleBg,
                borderColor: isSelected ? activeBg : idleBorder,
              },
              !isSelected && !isDark && styles.chipShadow,
              pressed && styles.pressed,
            ]}
          >
            <SymbolView
              name={iconName}
              size={14}
              tintColor={isSelected ? activeText : accent}
            />
            <Text
              style={[
                styles.label,
                { color: isSelected ? activeText : theme.text },
              ]}
            >
              {cat.label}
            </Text>
            {typeof count === 'number' && (
              <View
                style={[
                  styles.countPill,
                  {
                    backgroundColor: isSelected
                      ? isDark
                        ? 'rgba(11, 15, 16, 0.22)'
                        : 'rgba(255, 255, 255, 0.22)'
                      : isDark
                        ? '#232930'
                        : '#F3F0EA',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    { color: isSelected ? activeText : theme.textSecondary },
                  ]}
                >
                  {count}
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    gap: 10,
    paddingVertical: 4,
    paddingRight: Spacing.four,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    minHeight: 42,
  },
  chipShadow: {
    shadowColor: '#1C1917',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  countPill: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 999,
    minWidth: 20,
    alignItems: 'center',
  },
  countText: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
});
