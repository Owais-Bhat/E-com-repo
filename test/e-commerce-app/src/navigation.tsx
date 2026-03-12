import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { ProductListingScreen } from './screens/ProductListingScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { ShoppingCartScreen } from './screens/ShoppingCartScreen';
import { useCart } from './state/CartContext';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Products" component={ProductListingScreen} options={{ title: 'Shop' }} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Details' }} />
  </Stack.Navigator>
);

export const RootNavigator = () => {
  const { cartItems } = useCart();
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen 
          name="HomeTab" 
          component={HomeStack} 
          options={{ 
            title: 'Home',
          }} 
        />
        <Tab.Screen 
          name="CartTab" 
          component={ShoppingCartScreen} 
          options={{
            title: 'Cart',
            headerShown: true,
            tabBarBadge: itemCount > 0 ? itemCount : undefined,
          }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
