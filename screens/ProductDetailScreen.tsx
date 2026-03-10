import React from 'react';
import { View, ScrollView, Image, Text, StyleSheet, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export const ProductDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const product = PRODUCTS.find(p => p.id === route.params.productId)!;
  const { addToCart } = useCart();
  const { width } = Dimensions.get('window');
  const isLandscape = width > 600;

  const handleAddCart = () => {
    addToCart(product);
    Alert.alert('Éxito', `${product.name} agregado al carrito`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.mainContent, isLandscape && styles.mainContentLandscape]}>
        <Image
          source={{ uri: product.image }}
          style={[styles.image, isLandscape && styles.imageLandscape]}
        />
        <View style={[styles.content, isLandscape && styles.contentLandscape]}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.stock}>Stock disponible: {product.stock}</Text>
          <Text style={styles.specs}>Especificaciones:</Text>
          {product.specs.map((spec, i) => (
            <Text key={i} style={styles.spec}>• {spec}</Text>
          ))}
          <TouchableOpacity
            style={styles.addBtn}
            onPress={handleAddCart}
            disabled={product.stock === 0}
          >
            <Text style={styles.addBtnText}>Agregar al Carrito</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainContent: {
    flex: 1,
  },
  mainContentLandscape: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  imageLandscape: {
    width: '45%',
    height: 400,
    marginRight: 16,
  },
  content: {
    padding: 16,
  },
  contentLandscape: {
    flex: 1,
    paddingRight: 32,
    paddingVertical: 24,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  price: {
    marginTop: 8,
    fontSize: 24,
    fontWeight: '700',
    color: '#e74c3c',
  },
  stock: {
    marginTop: 8,
    fontSize: 14,
    color: '#888',
  },
  specs: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  spec: {
    marginLeft: 8,
    marginTop: 4,
    fontSize: 14,
    color: '#555',
  },
  addBtn: {
    marginTop: 20,
    backgroundColor: '#e74c3c',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});