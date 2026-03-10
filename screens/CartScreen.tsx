import React from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { CartItem } from '../components/CartItem';
import { useCart } from '../context/CartContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

export const CartScreen: React.FC<Props> = ({ navigation }) => {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.hugEmoji}>🛍</Text>
        <Text style={styles.emptyText}>El carrito está vacío</Text>
        <Text style={styles.emptySubtext}>Agrega productos para comenzar</Text>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtnText}>← Continuar comprando</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCheckout = () => {
    Alert.alert(
      'Confirmar compra',
      `Total: $${total.toFixed(2)}\n\n¿Deseas proceder al pago?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Pagar ahora',
          onPress: () => navigation.navigate('Checkout'),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* INFORMACIÓN DEL CARRITO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mi Carrito</Text>
        <Text style={styles.itemCount}>{items.length} artículos</Text>
      </View>

      {/* LISTA DE ITEMS */}
      <FlatList
        data={items}
        keyExtractor={i => i.product.id}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onRemove={() => removeFromCart(item.product.id)}
            onQuantityChange={qty => updateQuantity(item.product.id, qty)}
          />
        )}
        contentContainerStyle={styles.list}
        scrollEnabled={true}
      />

      {/* RESUMEN Y BOTÓN PAGO */}
      <View style={styles.footer}>
        <View style={styles.divider} />
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal:</Text>
          <Text style={styles.summaryValue}>${total.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Envío:</Text>
          <Text style={styles.summaryValue}>Gratis</Text>
        </View>

        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutBtnText}>Proceder al Pago</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.continueBtnText}>Seguir comprando</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#222',
  },
  itemCount: {
    fontSize: 12,
    color: '#888',
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  hugEmoji: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginBottom: 6,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#888',
    marginBottom: 24,
  },
  backBtn: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  footer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopColor: '#eee',
    borderTopWidth: 1,
  },
  divider: {
    height: 1,
    backgroundColor: '#e8e8e8',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },
  totalRow: {
    marginTop: 12,
    paddingTop: 12,
    borderTopColor: '#eee',
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#222',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#e74c3c',
  },
  checkoutBtn: {
    backgroundColor: '#27ae60',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  checkoutBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  continueBtn: {
    marginTop: 12,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
  },
  continueBtnText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
});