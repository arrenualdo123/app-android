import React from 'react';
import { CartProvider } from '../context/CartContext';
import { RootNavigator } from '../navigation/RootNavigator';

export default function RootLayout() {
  return (
    <CartProvider>
      <RootNavigator />
    </CartProvider>
  );
}