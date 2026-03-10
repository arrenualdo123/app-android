import React, { useRef } from 'react';
import { Animated, PanResponder, View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { CartItem as ICartItem } from '../context/CartContext';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = -80;
const MAX_TRANSLATE = -120;

interface Props {
  item: ICartItem;
  onRemove: () => void;
  onQuantityChange: (quantity: number) => void;
}

export const CartItem: React.FC<Props> = ({ item, onRemove, onQuantityChange }) => {
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Solo capturar el gesto si es un movimiento horizontal real
        return Math.abs(gestureState.dx) > 5;
      },
      onPanResponderGrant: () => {
        // Movemos el valor actual al 'offset' para que el inicio sea relativo
        translateX.extractOffset();
      },
      onPanResponderMove: (_, gesture) => {
        // Calculamos la posición futura sumando el movimiento al offset actual
        // @ts-ignore: Acceso controlado para validación de límites
        const currentPos = (translateX._offset || 0) + gesture.dx;

        // Validamos límites: no más de 0 (derecha) y no menos de -120 (izquierda)
        if (currentPos <= 0 && currentPos >= MAX_TRANSLATE) {
          translateX.setValue(gesture.dx);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        // Fusionamos el offset para que el valor sea absoluto nuevamente
        translateX.flattenOffset();

        // @ts-ignore: Acceso para lógica de decisión
        const finalValue = translateX._value;

        if (finalValue < SWIPE_THRESHOLD) {
          // Deslizó lo suficiente: dejar abierto
          Animated.spring(translateX, {
            toValue: MAX_TRANSLATE,
            useNativeDriver: false,
            bounciness: 0,
          }).start();
        } else {
          // No deslizó lo suficiente: volver al inicio
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: false,
            tension: 50,
            friction: 8,
          }).start();
        }
      },
    })
  ).current;

  const handleDelete = () => {
    Animated.timing(translateX, {
      toValue: -width,
      duration: 300,
      useNativeDriver: false,
    }).start(() => {
      onRemove();
    });
  };

  return (
    <View style={styles.wrapper}>
      {/* Botón eliminar (Renderizado detrás) */}
      <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
        <Text style={styles.deleteIcon}>🗑</Text>
        <Text style={styles.deleteText}>Eliminar</Text>
      </TouchableOpacity>

      <Animated.View
        style={[styles.container, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <Image
          source={{ uri: item.product.image }}
          style={styles.image}
        />
        <View style={styles.details}>
          <Text style={styles.name}>{item.product.name}</Text>
          <Text style={styles.price}>${item.product.price.toFixed(2)}</Text>
          <View style={styles.quantity}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => onQuantityChange(item.quantity - 1)}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qty}>{item.quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => onQuantityChange(item.quantity + 1)}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.subtotal}>
          ${(item.product.price * item.quantity).toFixed(2)}
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    height: 110,
    marginBottom: 12,
    backgroundColor: '#e74c3c', // Fondo rojo para que se vea el botón debajo
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    // Elevación para que se note que está encima
    zIndex: 2,
  },
  // ... (el resto de tus estilos se mantienen iguales)
  image: { width: 90, height: 90, borderRadius: 6, backgroundColor: '#f0f0f0' },
  details: { flex: 1, marginLeft: 12 },
  name: { fontSize: 14, fontWeight: '700', color: '#222' },
  price: { marginTop: 4, fontSize: 14, color: '#e74c3c', fontWeight: '700' },
  quantity: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: { width: 28, height: 28, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: '#e74c3c', borderRadius: 4 },
  qtyBtnText: { fontSize: 16, fontWeight: '700', color: '#e74c3c' },
  qty: { marginHorizontal: 10, fontSize: 14, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  subtotal: { fontSize: 15, fontWeight: '800', color: '#222', marginLeft: 12, minWidth: 70, textAlign: 'right' },
  deleteBtn: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 120,
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  deleteIcon: { fontSize: 24, marginBottom: 4 },
  deleteText: { color: '#fff', fontWeight: '700', fontSize: 12 },
});