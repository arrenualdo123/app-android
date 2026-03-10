import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text, Alert, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { ProductCard } from '../components/ProductCard';
import { CategoryBar } from '../components/CategoryBar';
import { PRODUCTS, Product } from '../data/products';
import { useCart } from '../context/CartContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { items, addToCart } = useCart();
  
  const { width } = Dimensions.get('window');
  const numColumns = width < 500 ? 1 : width < 900 ? 2 : 3;

  const filteredProducts = selectedCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    Alert.alert('✓ Agregado', `${product.name} se añadió al carrito`, [
      { text: 'Continuar comprando', onPress: () => {} },
      { text: 'Ver carrito', onPress: () => navigation.navigate('Cart') },
    ]);
  };

  return (
    <View style={styles.container}>
      <CategoryBar selected={selectedCategory} onSelect={setSelectedCategory} />
      
      <FlatList
        key={selectedCategory}
        data={filteredProducts}
        numColumns={numColumns}
        keyExtractor={p => p.id}
        columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={product => navigation.navigate('ProductDetail', { productId: product.id })}
            onAddCart={handleAddToCart}
          />
        )}
        contentContainerStyle={styles.grid}
        scrollsToTop={true}
        removeClippedSubviews={false}
      />

      {/* BOTÓN CARRITO FLOTANTE MEJORADO */}
      {items.length > 0 && (
        <TouchableOpacity
          style={styles.floatingCartBtn}
          onPress={() => navigation.navigate('Cart')}
          activeOpacity={0.85}
        >
          <View style={styles.cartBadge}>
            <Text style={styles.badgeText}>{items.length}</Text>
          </View>
          <Text style={styles.cartBtnText}>🛒 Carrito</Text>
          <Text style={styles.cartTotal}>
            ${items.reduce((sum, i) => sum + i.product.price * i.quantity, 0).toFixed(2)}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  columnWrapper: {
    justifyContent: 'space-evenly',
    gap: 12,
    paddingHorizontal: 8,
  },
  grid: {
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 100,
  },
  floatingCartBtn: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#e74c3c',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },
  cartBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e74c3c',
  },
  badgeText: {
    color: '#e74c3c',
    fontWeight: '800',
    fontSize: 12,
  },
  cartBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    marginLeft: 8,
  },
  cartTotal: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
    marginLeft: 6,
    paddingLeft: 6,
    borderLeftColor: 'rgba(255,255,255,0.3)',
    borderLeftWidth: 1,
  },
});