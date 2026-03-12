import React from 'react';
import { CartProvider } from './src/state/CartContext';
import { RootNavigator } from './src/navigation';

export default function App() {
  return (
    <CartProvider>
      <RootNavigator />
    </CartProvider>
  );
}
