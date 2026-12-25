import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../theme/tokens';

interface TopBarProps {
  title: string;
  variant?: 'purple' | 'white';
  showBack?: boolean;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
}

export function TopBar({
  title,
  variant = 'purple',
  showBack = false,
  onBack,
  rightSlot,
}: TopBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isWhite = variant === 'white';
  const fgColor = isWhite ? COLORS.purple : COLORS.white;

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 8,
          backgroundColor: isWhite ? COLORS.white : COLORS.purple,
          borderBottomColor: isWhite ? 'rgba(40, 16, 57, 0.1)' : 'rgba(255, 255, 255, 0.12)',
        },
      ]}
    >
      <View style={styles.left}>
        {showBack ? (
          <TouchableOpacity
            onPress={onBack ?? (() => router.back())}
            style={styles.iconBtn}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={22} color={fgColor} />
          </TouchableOpacity>
        ) : null}
      </View>

      <Text style={[styles.title, { color: fgColor }]} numberOfLines={1}>
        {title}
      </Text>

      <View style={styles.right}>{rightSlot}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  left: {
    minWidth: 40,
    alignItems: 'flex-start',
  },
  right: {
    minWidth: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
