import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { Product } from '../data/products';

const { width } = Dimensions.get('window');
// Adaptativo: 1 columna si ancho < 500, 2 si >= 500
const NUM_COLUMNS = width < 500 ? 1 : 2;
const CARD_WIDTH = (width - 32) / NUM_COLUMNS - 6;

interface Props {
  product: Product;
  onPress: (product: Product) => void;
  onAddCart?: (product: Product) => void;
}

export const ProductCard: React.FC<Props> = ({ product, onPress, onAddCart }) => (
  <TouchableOpacity style={styles.card} onPress={() => onPress(product)}>
    <Image
      source={
        typeof product.image === 'number'
          ? product.image
          : { uri: product.image }
      }
      style={styles.image}
      resizeMode="cover"
    />
    <View style={styles.info}>
      <Text numberOfLines={2} style={styles.name}>
        {product.name}
      </Text>
      <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      <Text style={[styles.stock, product.stock === 0 && styles.outOfStock]}>
        {product.stock > 0 ? `Stock: ${product.stock}` : 'Agotado'}
      </Text>
      
      {/* Botón agregar al carrito */}
      <TouchableOpacity
        style={[
          styles.cartButton,
          product.stock === 0 && styles.cartButtonDisabled,
        ]}
        onPress={() => onAddCart?.(product)}
        disabled={product.stock === 0}
      >
        <Text style={styles.cartButtonText}>+ Carrito</Text>
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 160, // Altura fija responsiva para pantallas móviles
    backgroundColor: '#f0f0f0',
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222',
    lineHeight: 16,
  },
  price: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '800',
    color: '#e74c3c',
  },
  stock: {
    marginTop: 4,
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '600',
  },
  outOfStock: {
    color: '#e74c3c',
  },
  cartButton: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#e74c3c',
    borderRadius: 6,
    alignItems: 'center',
  },
  cartButtonDisabled: {
    backgroundColor: '#bdc3c7',
    opacity: 0.6,
  },
  cartButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
});