import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export interface ExploreSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  placeholder?: string;
}

export function ExploreSearchBar({
  value,
  onChangeText,
  onClear,
  placeholder = 'Search places...',
}: ExploreSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const theme = useTheme();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const surfaceBg = isDark ? '#171B1F' : '#FFFFFF';
  const borderColor = isFocused
    ? isDark
      ? '#2DD4BF'
      : '#0F6B6E'
    : isDark
      ? '#262C33'
      : '#E5E1D8';
  const iconColor = isFocused
    ? isDark
      ? '#2DD4BF'
      : '#0F6B6E'
    : theme.textSecondary;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: surfaceBg,
          borderColor,
        },
        !isDark && styles.lightShadow,
      ]}
    >
      <View style={styles.iconSlot} pointerEvents="none">
        <SymbolView
          name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
          size={18}
          tintColor={iconColor}
        />
      </View>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search places"
        accessibilityHint="Filter displayed places by name"
        style={[
          styles.input,
          { color: theme.text },
          Platform.OS === 'web' && styles.webInputReset,
        ]}
      />

      {value.length > 0 && (
        <Pressable
          onPress={onClear}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          style={({ pressed }) => [
            styles.clearButton,
            {
              backgroundColor: isDark ? '#262C33' : '#EFECE6',
            },
            pressed && styles.pressed,
          ]}
        >
          <SymbolView
            name={{ ios: 'xmark', android: 'close', web: 'close' }}
            size={12}
            tintColor={theme.textSecondary}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 16,
    paddingHorizontal: Spacing.three,
    minHeight: 52,
    gap: Spacing.two,
  },
  lightShadow: {
    shadowColor: '#1C1917',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  iconSlot: {
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
  },
  webInputReset: {
    // Prevent default browser outline inside the custom focus ring
    outlineStyle: 'none' as never,
  },
  clearButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
