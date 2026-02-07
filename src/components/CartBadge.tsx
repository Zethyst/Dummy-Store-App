import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useCartStore } from '../store/cartStore';
import { CartDrawer } from './CartDrawer';

interface CartBadgeProps {
  onPress?: () => void;
}

export const CartBadge: React.FC<CartBadgeProps> = ({ onPress }) => {
  const totalItems = useCartStore(state => state.getTotalItems());
  const [drawerVisible, setDrawerVisible] = useState(false);

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      setDrawerVisible(true);
    }
  };

  return (
    <>
      <TouchableOpacity onPress={handlePress} style={styles.container}>
        <Text style={styles.icon}>🛒</Text>
        {totalItems > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {totalItems > 99 ? '99+' : totalItems}
            </Text>
          </View>
        )}
      </TouchableOpacity>
      <CartDrawer visible={drawerVisible} onClose={() => setDrawerVisible(false)} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    padding: 8,
    marginRight: 8,
  },
  icon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
});