import React from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { CATEGORIES } from '../data/products';

interface Props {
  selected: string;
  onSelect: (categoryId: string) => void;
}

export const CategoryBar: React.FC<Props> = ({ selected, onSelect }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
    <TouchableOpacity
      style={[styles.tab, selected === 'all' && styles.active]}
      onPress={() => onSelect('all')}
    >
      <Text style={[styles.text, selected === 'all' && styles.activeText]}>Todos</Text>
    </TouchableOpacity>
    {CATEGORIES.map(cat => (
      <TouchableOpacity
        key={cat.id}
        style={[styles.tab, selected === cat.id && styles.active]}
        onPress={() => onSelect(cat.id)}
      >
        <Text style={[styles.text, selected === cat.id && styles.activeText]}>
          {cat.label}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 20,
    backgroundColor: '#e8e8e8',
  },
  active: {
    backgroundColor: '#e74c3c',
  },
  text: {
    fontSize: 14,
    color: '#555',
  },
  activeText: {
    color: '#fff',
    fontWeight: '600',
  },
});