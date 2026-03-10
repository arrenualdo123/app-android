export interface Product {
  id: string;
  name: string;
  category: 'desk' | 'gamer' | 'portable';
  price: number;
  stock: number;
  image: string | number;
  specs: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'HP EliteDesk 800',
    category: 'desk',
    price: 599,
    stock: 5,
    image: require('../assets/images/hp_elitedesk.png'),
    specs: ['Intel i5', '8GB RAM', '256SSD'],
  },
  {
    id: '2',
    name: 'Dell XPS 13',
    category: 'portable',
    price: 1299,
    stock: 3,
    image: require('../assets/images/dell_xps.png'),
    specs: ['Intel i7', '16GB RAM', '512GB SSD'],
  },
  {
    id: '3',
    name: 'ASUS ROG Strix',
    category: 'gamer',
    price: 1899,
    stock: 2,
    image: require('../assets/images/asus_rog.png'),
    specs: ['Intel i9', '32GB RAM', 'RTX 4080'],
  },
  {
    id: '4',
    name: 'Lenovo ThinkPad',
    category: 'portable',
    price: 899,
    stock: 4,
    image: require('../assets/images/lenovo_thinkpad.png'),
    specs: ['AMD Ryzen 7', '16GB RAM', '512GB SSD'],
  },
  {
    id: '5',
    name: 'iMac 24"',
    category: 'desk',
    price: 1499,
    stock: 2,
    image: require('../assets/images/imac.png'),
    specs: ['Apple M1', '16GB RAM', '512GB SSD'],
  },
  {
    id: '6',
    name: 'MSI Raider GE66',
    category: 'gamer',
    price: 1699,
    stock: 3,
    image: require('../assets/images/msi_raider.png'),
    specs: ['Intel i7', '16GB RAM', 'RTX 3070'],
  },
];

export const CATEGORIES = [
  { id: 'desk', label: 'Escritorio' },
  { id: 'portable', label: 'Portátil' },
  { id: 'gamer', label: 'Gaming' },
];