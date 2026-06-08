import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number; // base price for standard weight (500g)
  image: string;
  description: string;
  freshness: string; // e.g. "Caught 6 hours ago", "Freshly chilled"
  inStock: boolean;
  stockCount: number;
  popular: boolean;
  weights: string[]; // e.g. ["250g", "500g", "1kg", "2kg"]
  cutTypes: string[]; // e.g. ["Curry Cut", "Steak Cut", "Fillet", "Whole Cleaned"]
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface CutType {
  id: string;
  name: string;
  image: string;
  extraCharge: number;
  categories: string[]; // Category IDs it applies to
  products: string[]; // Product IDs it applies to
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  addresses: {
    id: string;
    address: string;
    sector: string;
    landmark: string;
  }[];
  totalOrders: number;
  lifetimeSpend: number;
  lastOrderDate: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  weight: string;
  cutType: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  sector: string;
  landmark: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  paymentMethod: 'COD' | 'Razorpay';
  paymentStatus: 'Pending' | 'Paid';
  status: 'Order Placed' | 'Accepted' | 'Preparing' | 'Packed' | 'Out For Delivery' | 'Delivered' | 'Cancelled';
  createdAt: string;
  assignedDeliveryBoyId?: string;
  otp?: string;
}

export interface DeliveryJob {
  id: string;
  orderId: string;
  deliveryBoyId: string;
  status: 'Assigned' | 'Out For Delivery' | 'Completed' | 'Failed';
  assignedTime: string;
  completedTime?: string;
  otp: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  charge: number;
  minOrderForFreeDelivery: number;
}

export interface Promotion {
  id: string;
  code: string;
  description: string;
  type: 'Discount' | 'Free Delivery' | 'Festival Offer';
  value: number; // percentage or flat off
  minOrderValue: number;
  isActive: boolean;
}

export interface InventoryBatch {
  id: string;
  productId: string;
  productName: string;
  batchNumber: string;
  quantityAdded: number;
  currentStock: number;
  receivedDate: string;
  expiryDate: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  details: string;
}

export interface BusinessSettings {
  minOrderValue: number;
  deliveryChargeDefault: number;
  contactPhone: string;
  contactEmail: string;
  storeTimings: string;
  isOpen: boolean;
}

export interface CartItem {
  id: string; // unique cart item id: slug + weight + cut
  product: Product;
  weight: string;
  cutType: string;
  quantity: number;
}

interface SeazoState {
  products: Product[];
  categories: Category[];
  cutTypes: CutType[];
  customers: Customer[];
  orders: Order[];
  deliveryJobs: DeliveryJob[];
  deliveryZones: DeliveryZone[];
  promotions: Promotion[];
  inventoryBatches: InventoryBatch[];
  auditLogs: AuditLog[];
  settings: BusinessSettings;
  cart: CartItem[];
  activeUserRole: 'Customer' | 'Admin' | 'Manager' | 'DeliveryBoy';
  activeCustomerId: string;
  activeDeliveryBoyId: string;

  // Actions
  setRole: (role: 'Customer' | 'Admin' | 'Manager' | 'DeliveryBoy') => void;
  setActiveCustomer: (id: string) => void;
  setActiveDeliveryBoy: (id: string) => void;

  // Cart actions
  addToCart: (product: Product, weight: string, cutType: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQty: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;

  // Order actions
  placeOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status' | 'otp'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  assignDeliveryBoy: (orderId: string, deliveryBoyId: string) => void;

  // Product management
  addProduct: (product: Omit<Product, 'id' | 'slug'>) => void;
  editProduct: (id: string, updatedProduct: Partial<Product>) => void;
  toggleProductStock: (id: string) => void;
  toggleProductVisibility: (id: string) => void; // uses inStock under the hood or custom

  // Category management
  addCategory: (category: Omit<Category, 'id' | 'slug'>) => void;
  editCategory: (id: string, updatedCategory: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  // Cut types management
  addCutType: (cutType: Omit<CutType, 'id'>) => void;
  editCutType: (id: string, updatedCutType: Partial<CutType>) => void;
  deleteCutType: (id: string) => void;

  // Zones
  updateZoneCharge: (id: string, charge: number) => void;

  // Promotions
  addPromotion: (promo: Omit<Promotion, 'id'>) => void;
  togglePromotion: (id: string) => void;

  // Inventory
  addInventoryBatch: (batch: Omit<InventoryBatch, 'id' | 'currentStock'>) => void;

  // Settings
  updateSettings: (settings: Partial<BusinessSettings>) => void;
}

// Initial Mock Data
const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Premium Fish', slug: 'premium-fish', image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=400&q=80', description: 'Freshwater and seawater fish cut to perfection.' },
  { id: 'cat-2', name: 'Jumbo Prawns', slug: 'prawns', image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4526b?auto=format&fit=crop&w=400&q=80', description: 'De-veined, juicy prawns of all sizes.' },
  { id: 'cat-3', name: 'Crabs & Lobsters', slug: 'crabs-lobsters', image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=400&q=80', description: 'Live and cleaned crabs and lobsters.' },
  { id: 'cat-4', name: 'Shellfish & Calamari', slug: 'shellfish', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80', description: 'Fresh squids, clams, and oysters.' },
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Surmai (King Fish) - Steaks',
    slug: 'surmai-king-fish-steaks',
    category: 'Premium Fish',
    price: 680,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    description: 'Surmai Steaks are thick, meaty cuts of fresh King Fish. Popular along the Konkan coast, it has a rich, flavorful taste and a firm texture. Perfect for fish fry or traditional Konkani curry.',
    freshness: 'Caught 4 hours ago off the Mumbai coast',
    inStock: true,
    stockCount: 15,
    popular: true,
    weights: ['250g', '500g', '1kg', '2kg'],
    cutTypes: ['Steak Cut', 'Curry Cut']
  },
  {
    id: 'prod-2',
    name: 'Tiger Prawns (Jumbo)',
    slug: 'tiger-prawns-jumbo',
    category: 'Jumbo Prawns',
    price: 790,
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4526b?auto=format&fit=crop&w=600&q=80',
    description: 'Tiger Prawns are jumbo-sized, sweet, and firm. They come cleaned and de-veined, retaining their tail for that premium restaurant look. Great for grilling, garlic butter saute, or biryani.',
    freshness: 'Sourced fresh early morning from local fishermen',
    inStock: true,
    stockCount: 22,
    popular: true,
    weights: ['250g', '500g', '1kg'],
    cutTypes: ['Whole Cleaned', 'Tail On']
  },
  {
    id: 'prod-3',
    name: 'White Pomfret (Large)',
    slug: 'white-pomfret-large',
    category: 'Premium Fish',
    price: 850,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    description: 'Premium White Pomfret, known for its delicate white flesh and mild flavor. Highly sought after for tandoori and pan frying. Cut options include whole cleaned with slots for masala filling.',
    freshness: 'Chilled directly on boat, never frozen',
    inStock: true,
    stockCount: 8,
    popular: true,
    weights: ['500g', '1kg', '2kg'],
    cutTypes: ['Whole Cleaned', 'Steak Cut']
  },
  {
    id: 'prod-4',
    name: 'Indian Salmon (Rawas) - Curry Cut',
    slug: 'indian-salmon-rawas-curry-cut',
    category: 'Premium Fish',
    price: 720,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    description: 'Indian Salmon (Rawas) is highly nutritious, packed with Omega-3. Rich, oily texture that makes it perfect for rich Indian curries. Extensively cleaned and cut into convenient curry-sized blocks.',
    freshness: 'Caught yesterday, vacuum sealed for freshness',
    inStock: true,
    stockCount: 12,
    popular: true,
    weights: ['250g', '500g', '1kg'],
    cutTypes: ['Curry Cut', 'Fillet']
  },
  {
    id: 'prod-5',
    name: 'Mud Crabs (Live)',
    slug: 'mud-crabs-live',
    category: 'Crabs & Lobsters',
    price: 650,
    image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=600&q=80',
    description: 'Fresh Mud Crabs sourced from coastal estuaries. Extremely sweet and juicy meat. Delivered live and securely tied. Ideal for crab masala, butter garlic crab, or crab soup.',
    freshness: 'Delivered Live & Healthy',
    inStock: true,
    stockCount: 10,
    popular: false,
    weights: ['500g', '1kg', '2kg'],
    cutTypes: ['Whole Cleaned', 'Live (Tied)']
  },
  {
    id: 'prod-6',
    name: 'Bombil (Bombay Duck)',
    slug: 'bombil-bombay-duck',
    category: 'Premium Fish',
    price: 240,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    description: 'Classic Mumbai favorite. Bombay Duck has a very delicate, water-rich flesh. Fry it crisp with rava coating to experience its soft, melt-in-the-mouth texture inside and crunchy outside.',
    freshness: 'Caught 5 hours ago',
    inStock: true,
    stockCount: 30,
    popular: true,
    weights: ['500g', '1kg'],
    cutTypes: ['Whole Cleaned', 'Boneless Butterflied']
  },
  {
    id: 'prod-7',
    name: 'Squid (Calamari) Rings',
    slug: 'squid-calamari-rings',
    category: 'Shellfish & Calamari',
    price: 450,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    description: 'Cleaned squid tubes sliced into tender rings. Extremely quick to cook. Toss in butter and garlic, or deep fry with breadcrumbs for a crispy calamari appetizer.',
    freshness: 'Excellently cleaned and quick frozen at sea',
    inStock: true,
    stockCount: 18,
    popular: false,
    weights: ['250g', '500g'],
    cutTypes: ['Rings Only']
  },
  {
    id: 'prod-8',
    name: 'Freshwater Rohu - Curry Cut',
    slug: 'freshwater-rohu-curry-cut',
    category: 'Premium Fish',
    price: 280,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    description: 'Freshwater Carp Rohu, sourced from certified clean reservoirs. Has a rich and sweet taste, ideal for traditional mustard oil gravy or shallow fry. Includes head if requested in notes.',
    freshness: 'Sourced daily at 3 AM',
    inStock: true,
    stockCount: 40,
    popular: false,
    weights: ['500g', '1kg', '2kg'],
    cutTypes: ['Curry Cut (with Head)', 'Curry Cut (without Head)']
  },
  {
    id: 'prod-9',
    name: 'Black Pomfret (Medium)',
    slug: 'black-pomfret-medium',
    category: 'Premium Fish',
    price: 580,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    description: 'Black Pomfret is a delicious ocean fish with a slightly stronger flavor than White Pomfret. Very high in protein and calcium. Best enjoyed pan fried with spicy malvani masala.',
    freshness: 'Chilled freshly on boat',
    inStock: true,
    stockCount: 14,
    popular: false,
    weights: ['500g', '1kg'],
    cutTypes: ['Whole Cleaned', 'Steak Cut']
  },
  {
    id: 'prod-10',
    name: 'Lobster (Rock Lobster)',
    slug: 'lobster-rock-lobster',
    category: 'Crabs & Lobsters',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1553618551-fba689030290?auto=format&fit=crop&w=600&q=80',
    description: 'Exquisite Rock Lobster known for its thick, sweet tail meat. Delivered whole or split. Perfect for a premium seafood platter, grilling, or lobster thermidor.',
    freshness: 'Live tank sourced',
    inStock: true,
    stockCount: 5,
    popular: true,
    weights: ['500g', '1kg', '2kg'],
    cutTypes: ['Whole Cleaned', 'Split Halves']
  },
  {
    id: 'prod-11',
    name: 'Medium White Prawns (Cleaned)',
    slug: 'medium-white-prawns-cleaned',
    category: 'Jumbo Prawns',
    price: 480,
    image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4526b?auto=format&fit=crop&w=600&q=80',
    description: 'Medium size coastal prawns. Fully peeled, de-veined, and ready to cook. Super convenient for daily cooking, curries, prawn chilly, or stir fry.',
    freshness: 'Peeled and packed today',
    inStock: true,
    stockCount: 35,
    popular: true,
    weights: ['250g', '500g', '1kg'],
    cutTypes: ['Peeled & De-veined']
  },
  {
    id: 'prod-12',
    name: 'Clams (Tisriya) in Shell',
    slug: 'clams-tisriya-in-shell',
    category: 'Shellfish & Calamari',
    price: 290,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    description: 'Local clams with shell. Cleaned and purged of sand. Extremely flavorful when cooked in their shell with coconut and coastal spices (Tisriya Masala).',
    freshness: 'Purged of sand, fresh from backwaters',
    inStock: true,
    stockCount: 20,
    popular: false,
    weights: ['500g', '1kg'],
    cutTypes: ['Whole in Shell']
  },
  {
    id: 'prod-13',
    name: 'Seabass (Jitada) - Fillets',
    slug: 'seabass-jitada-fillets',
    category: 'Premium Fish',
    price: 780,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    description: 'Asian Seabass (Jitada) is highly prized in coastal cuisine. These fillets are skin-on, boneless, and hold their shape beautifully when pan-seared or baked. Mild, sweet flavor.',
    freshness: 'Caught 8 hours ago',
    inStock: true,
    stockCount: 9,
    popular: false,
    weights: ['250g', '500g', '1kg'],
    cutTypes: ['Fillet (Skin-On)', 'Fillet (Skinless)']
  },
  {
    id: 'prod-14',
    name: 'Mackerels (Bangda) - Cleaned',
    slug: 'mackerels-bangda-cleaned',
    category: 'Premium Fish',
    price: 260,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    description: 'Daily catch local Mackerels. Thoroughly cleaned, gutted, and gills removed. Extremely rich in heart-healthy Omega-3 fatty acids. Best for Bangda fry or spicy Goan Uddamethi.',
    freshness: 'Early morning catch',
    inStock: true,
    stockCount: 25,
    popular: true,
    weights: ['500g', '1kg'],
    cutTypes: ['Whole Cleaned']
  },
  {
    id: 'prod-15',
    name: 'Basa Fillet (Premium White)',
    slug: 'basa-fillet-premium-white',
    category: 'Premium Fish',
    price: 360,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    description: 'Import-quality Basa fillets. Extremely tender, neutral-tasting white fish. Boneless and skinless. Ideal for fish fingers, fish & chips, or continental baking.',
    freshness: 'Individually quick frozen (IQF)',
    inStock: true,
    stockCount: 18,
    popular: false,
    weights: ['500g', '1kg'],
    cutTypes: ['Boneless Skinless Fillet']
  },
  {
    id: 'prod-16',
    name: 'Freshwater Catla - Curry Cut',
    slug: 'freshwater-catla-curry-cut',
    category: 'Premium Fish',
    price: 290,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    description: 'Catla is a prominent freshwater carp. It has a slightly large head and sweet, tender meat. Our curry cut contains steak blocks, thoroughly scaled and cleaned.',
    freshness: 'Sourced early morning from reservoirs',
    inStock: true,
    stockCount: 20,
    popular: false,
    weights: ['500g', '1kg'],
    cutTypes: ['Curry Cut']
  },
  {
    id: 'prod-17',
    name: 'Hilsa (Ilish) - Premium Bengli Cut',
    slug: 'hilsa-ilish-premium-bengali-cut',
    category: 'Premium Fish',
    price: 1390,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=600&q=80',
    description: 'The King of Fish, sourced directly from coastal rivers. Intensely rich, oily, and uniquely flavored. Cut Bengali style, including pieces with tasty roe (when available). Perfect for Shorshe Ilish.',
    freshness: 'Flown in fresh daily',
    inStock: true,
    stockCount: 6,
    popular: true,
    weights: ['500g', '1kg'],
    cutTypes: ['Bengali Curry Cut', 'Steak Cut']
  },
  {
    id: 'prod-18',
    name: 'Oysters in Half Shell',
    slug: 'oysters-in-half-shell',
    category: 'Shellfish & Calamari',
    price: 890,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    description: 'Freshly shucked rock oysters in half shell. Chilled and ready to eat or grill. Drizzle with lemon juice and tabasco or bake with cheese and herbs.',
    freshness: 'Harvested yesterday, kept alive on ice',
    inStock: true,
    stockCount: 10,
    popular: false,
    weights: ['250g', '500g'],
    cutTypes: ['Half Shell Purged']
  },
  {
    id: 'prod-19',
    name: 'Reef Cod (Ghol) - Curry Cut',
    slug: 'reef-cod-ghol-curry-cut',
    category: 'Premium Fish',
    price: 620,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    description: 'Ghol (Reef Cod) is known as the "Fish with a Heart of Gold" due to its commercial value and high nutrient profile. Soft white meat with minimal bone structure.',
    freshness: 'Deep sea caught, landed today',
    inStock: true,
    stockCount: 11,
    popular: false,
    weights: ['500g', '1kg'],
    cutTypes: ['Curry Cut', 'Steak Cut']
  },
  {
    id: 'prod-20',
    name: 'Crab Claw (Cocktail size)',
    slug: 'crab-claw-cocktail-size',
    category: 'Crabs & Lobsters',
    price: 690,
    image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=600&q=80',
    description: 'Pre-cracked cocktail crab claws. Plump, sweet meat, extremely easy to eat. Ideal for dipping into hot garlic butter or making crab claw lollipops.',
    freshness: 'Processed and frozen immediately',
    inStock: false,
    stockCount: 0,
    popular: false,
    weights: ['250g', '500g'],
    cutTypes: ['Cleaned Claw Only']
  }
];

const INITIAL_CUT_TYPES: CutType[] = [
  { id: 'cut-1', name: 'Curry Cut', image: '/cuts/curry-cut.jpg', extraCharge: 0, categories: ['cat-1', 'cat-4'], products: [] },
  { id: 'cut-2', name: 'Steak Cut', image: '/cuts/steak-cut.jpg', extraCharge: 20, categories: ['cat-1'], products: [] },
  { id: 'cut-3', name: 'Whole Cleaned', image: '/cuts/whole-cleaned.jpg', extraCharge: 10, categories: ['cat-1', 'cat-2', 'cat-3'], products: [] },
  { id: 'cut-4', name: 'Fillet', image: '/cuts/fillet.jpg', extraCharge: 50, categories: ['cat-1'], products: [] },
  { id: 'cut-5', name: 'Peeled & De-veined', image: '/cuts/peeled.jpg', extraCharge: 0, categories: ['cat-2'], products: [] },
];

const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'cust-1', name: 'Rohan Sharma', phone: '9876543210', email: 'rohan.sharma@gmail.com', addresses: [{ id: 'addr-1', address: 'B-402, Sea Breeze Apartments', sector: 'Ulwe Sector 5', landmark: 'Near Ramsheth Thakur Sports Complex' }], totalOrders: 5, lifetimeSpend: 4200, lastOrderDate: '2026-06-05' },
  { id: 'cust-2', name: 'Priya Patel', phone: '9820123456', email: 'priya.patel@yahoo.com', addresses: [{ id: 'addr-2', address: 'Flat 101, Nilgiri Tower', sector: 'Ulwe Sector 17', landmark: 'Opposite Delta Tower' }], totalOrders: 12, lifetimeSpend: 11500, lastOrderDate: '2026-06-06' },
  { id: 'cust-3', name: 'Aditya Deshmukh', phone: '9769112233', email: 'aditya.desh@gmail.com', addresses: [{ id: 'addr-3', address: 'Row House 4, Greenfield Residency', sector: 'Ulwe Sector 8', landmark: 'Near Sector 8 Park' }], totalOrders: 3, lifetimeSpend: 2500, lastOrderDate: '2026-06-01' },
  { id: 'cust-4', name: 'Neha Gupta', phone: '9930445566', email: 'neha.gupta@outlook.com', addresses: [{ id: 'addr-4', address: 'A-701, Om Sai Heights', sector: 'Ulwe Sector 5', landmark: 'Near D-Mart' }], totalOrders: 8, lifetimeSpend: 6800, lastOrderDate: '2026-06-04' },
  { id: 'cust-5', name: 'Vikram Singh', phone: '9819778899', email: 'vikram.singh@gmail.com', addresses: [{ id: 'addr-5', address: 'Shop No 2, Coral Crest', sector: 'Ulwe Sector 17', landmark: 'Near Sector 17 Railway Station' }], totalOrders: 0, lifetimeSpend: 0, lastOrderDate: 'N/A' },
  { id: 'cust-6', name: 'Sneha Patil', phone: '9167889900', email: 'sneha.patil@rediffmail.com', addresses: [{ id: 'addr-6', address: 'Flat 503, Galaxy Avenue', sector: 'Ulwe Sector 8', landmark: 'Beside Shiv Mandir' }], totalOrders: 4, lifetimeSpend: 3100, lastOrderDate: '2026-06-03' },
  { id: 'cust-7', name: 'Rahul Joshi', phone: '9821334455', email: 'rahul.joshi@gmail.com', addresses: [{ id: 'addr-7', address: 'C-201, Paradise Heights', sector: 'Ulwe Sector 5', landmark: 'Next to Sector 5 Garden' }], totalOrders: 1, lifetimeSpend: 950, lastOrderDate: '2026-05-28' },
  { id: 'cust-8', name: 'Ananya Iyer', phone: '9833445566', email: 'ananya.iyer@gmail.com', addresses: [{ id: 'addr-8', address: 'Flat 1204, Signature Tower', sector: 'Ulwe Sector 17', landmark: 'Near Ulwe Police Station' }], totalOrders: 7, lifetimeSpend: 7300, lastOrderDate: '2026-06-06' },
  { id: 'cust-9', name: 'Sanjay Nair', phone: '9920889900', email: 'sanjay.nair@hotmail.com', addresses: [{ id: 'addr-9', address: 'A-102, Shreekant CHS', sector: 'Ulwe Sector 8', landmark: 'Opposite Bank of India' }], totalOrders: 2, lifetimeSpend: 1800, lastOrderDate: '2026-05-30' },
  { id: 'cust-10', name: 'Meera Kulkarni', phone: '9892112233', email: 'meera.k@gmail.com', addresses: [{ id: 'addr-10', address: 'Flat 302, Sai Prasad Niwas', sector: 'Ulwe Sector 5', landmark: 'Near Sector 5 Circle' }], totalOrders: 15, lifetimeSpend: 15400, lastOrderDate: '2026-06-07' }
];

const INITIAL_DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'zone-1', name: 'Ulwe Sector 5', charge: 30, minOrderForFreeDelivery: 500 },
  { id: 'zone-2', name: 'Ulwe Sector 8', charge: 40, minOrderForFreeDelivery: 600 },
  { id: 'zone-3', name: 'Ulwe Sector 17', charge: 50, minOrderForFreeDelivery: 700 }
];

const INITIAL_PROMOTIONS: Promotion[] = [
  { id: 'promo-1', code: 'FREE500', description: 'Free Delivery on orders above ₹500', type: 'Free Delivery', value: 0, minOrderValue: 500, isActive: true },
  { id: 'promo-2', code: 'SEAZO100', description: 'Flat ₹100 Off on orders above ₹1000', type: 'Discount', value: 100, minOrderValue: 1000, isActive: true },
  { id: 'promo-3', code: 'MONSOON15', description: '15% Discount on Monsoon Special Crab & Lobsters', type: 'Festival Offer', value: 15, minOrderValue: 800, isActive: true },
  { id: 'promo-4', code: 'FRESHDEAL', description: 'Flat ₹50 Off on orders above ₹499', type: 'Discount', value: 50, minOrderValue: 499, isActive: false },
  { id: 'promo-5', code: 'SUNDAYSEAFOOD', description: 'Flat 10% Off on all products (Sundays only)', type: 'Discount', value: 10, minOrderValue: 1200, isActive: true }
];

const INITIAL_INVENTORY_BATCHES: InventoryBatch[] = [
  { id: 'batch-1', productId: 'prod-1', productName: 'Surmai (King Fish) - Steaks', batchNumber: 'B-SUR-0607A', quantityAdded: 20, currentStock: 15, receivedDate: '2026-06-07', expiryDate: '2026-06-09' },
  { id: 'batch-2', productId: 'prod-2', productName: 'Tiger Prawns (Jumbo)', batchNumber: 'B-TIG-0607A', quantityAdded: 30, currentStock: 22, receivedDate: '2026-06-07', expiryDate: '2026-06-08' },
  { id: 'batch-3', productId: 'prod-3', productName: 'White Pomfret (Large)', batchNumber: 'B-POM-0606B', quantityAdded: 15, currentStock: 8, receivedDate: '2026-06-06', expiryDate: '2026-06-08' },
  { id: 'batch-4', productId: 'prod-4', productName: 'Indian Salmon (Rawas) - Curry Cut', batchNumber: 'B-RAW-0607B', quantityAdded: 15, currentStock: 12, receivedDate: '2026-06-07', expiryDate: '2026-06-09' },
  { id: 'batch-5', productId: 'prod-6', productName: 'Bombil (Bombay Duck)', batchNumber: 'B-BOM-0607A', quantityAdded: 40, currentStock: 30, receivedDate: '2026-06-07', expiryDate: '2026-06-08' }
];

// Let's create 25 realistic sample orders covering various dates, users, and statuses.
const INITIAL_ORDERS: Order[] = Array.from({ length: 25 }).map((_, idx) => {
  const customer = INITIAL_CUSTOMERS[idx % INITIAL_CUSTOMERS.length];
  const sectorName = customer.addresses[0]?.sector || 'Ulwe Sector 5';
  const landmarkName = customer.addresses[0]?.landmark || 'Near D-Mart';
  const addressVal = customer.addresses[0]?.address || 'Flat 101, Test Heights';
  
  // Pick random products
  const p1 = INITIAL_PRODUCTS[idx % INITIAL_PRODUCTS.length];
  const p2 = INITIAL_PRODUCTS[(idx + 3) % INITIAL_PRODUCTS.length];

  const item1: OrderItem = {
    productId: p1.id,
    name: p1.name,
    slug: p1.slug,
    price: p1.price,
    image: p1.image,
    weight: p1.weights[0] || '500g',
    cutType: p1.cutTypes[0] || 'Whole Cleaned',
    quantity: 1
  };
  
  const item2: OrderItem = {
    productId: p2.id,
    name: p2.name,
    slug: p2.slug,
    price: p2.price,
    image: p2.image,
    weight: p2.weights[1] || p2.weights[0] || '500g',
    cutType: p2.cutTypes[0] || 'Whole Cleaned',
    quantity: idx % 3 === 0 ? 2 : 1
  };

  const items = [item1, item2];
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 500 ? 0 : 40;
  const discount = subtotal > 1000 ? 100 : 0;
  const total = subtotal + deliveryCharge - discount;

  const orderDate = new Date();
  orderDate.setDate(orderDate.getDate() - Math.floor(idx / 3)); // spreads orders over last 8-10 days
  const dateStr = orderDate.toISOString().split('T')[0];

  const statuses: Order['status'][] = ['Delivered', 'Delivered', 'Delivered', 'Out For Delivery', 'Packed', 'Preparing', 'Accepted', 'Order Placed', 'Cancelled'];
  const status = idx < 15 ? 'Delivered' : statuses[idx % statuses.length];

  return {
    id: `ORD-2026-${1000 + idx}`,
    customerName: customer.name,
    customerPhone: customer.phone,
    address: addressVal,
    sector: sectorName,
    landmark: landmarkName,
    items,
    subtotal,
    deliveryCharge,
    discount,
    total,
    paymentMethod: idx % 2 === 0 ? 'Razorpay' : 'COD',
    paymentStatus: status === 'Delivered' || idx % 2 === 0 ? 'Paid' : 'Pending',
    status,
    createdAt: `${dateStr} 1${idx % 9}:30:00`,
    assignedDeliveryBoyId: status === 'Out For Delivery' || status === 'Delivered' ? 'db-1' : undefined,
    otp: '4821'
  };
});

// 5 Delivery Jobs for Rahul Delivery
const INITIAL_DELIVERY_JOBS: DeliveryJob[] = [
  { id: 'job-1', orderId: 'ORD-2026-1015', deliveryBoyId: 'db-1', status: 'Completed', assignedTime: '2026-06-06 14:00:00', completedTime: '2026-06-06 14:35:00', otp: '4821' },
  { id: 'job-2', orderId: 'ORD-2026-1016', deliveryBoyId: 'db-1', status: 'Completed', assignedTime: '2026-06-06 15:30:00', completedTime: '2026-06-06 16:10:00', otp: '1928' },
  { id: 'job-3', orderId: 'ORD-2026-1018', deliveryBoyId: 'db-1', status: 'Out For Delivery', assignedTime: '2026-06-07 10:15:00', otp: '7721' },
  { id: 'job-4', orderId: 'ORD-2026-1019', deliveryBoyId: 'db-1', status: 'Assigned', assignedTime: '2026-06-07 11:00:00', otp: '5561' },
  { id: 'job-5', orderId: 'ORD-2026-1020', deliveryBoyId: 'db-1', status: 'Failed', assignedTime: '2026-06-05 18:00:00', completedTime: '2026-06-05 18:45:00', otp: '2288' }
];

const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'log-1', timestamp: '2026-06-07 09:15:00', user: 'Pratik Admin', role: 'Admin', action: 'Update Price', details: 'Changed price of Tiger Prawns from 750 to 790' },
  { id: 'log-2', timestamp: '2026-06-07 09:30:00', user: 'Amit Manager', role: 'Manager', action: 'Add Inventory', details: 'Added batch B-SUR-0607A for Surmai' },
  { id: 'log-3', timestamp: '2026-06-07 10:15:00', user: 'Pratik Admin', role: 'Admin', action: 'Assign Order', details: 'Assigned order ORD-2026-1018 to Rahul Delivery' },
  { id: 'log-4', timestamp: '2026-06-07 10:20:00', user: 'Amit Manager', role: 'Manager', action: 'Promotion Edit', details: 'Activated promo code SEAZO100' },
  { id: 'log-5', timestamp: '2026-06-07 10:45:00', user: 'Rahul Delivery', role: 'Delivery Boy', action: 'Status Update', details: 'Marked order ORD-2026-1015 as Delivered via OTP' }
];

// Zustand Store Implementation
export const useSeazoStore = create<SeazoState>()(
  persist(
    (set) => ({
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      cutTypes: INITIAL_CUT_TYPES,
      customers: INITIAL_CUSTOMERS,
      orders: INITIAL_ORDERS,
      deliveryJobs: INITIAL_DELIVERY_JOBS,
      deliveryZones: INITIAL_DELIVERY_ZONES,
      promotions: INITIAL_PROMOTIONS,
      inventoryBatches: INITIAL_INVENTORY_BATCHES,
      auditLogs: INITIAL_AUDIT_LOGS,
      settings: {
        minOrderValue: 200,
        deliveryChargeDefault: 40,
        contactPhone: '+91 8899889900',
        contactEmail: 'support@seazo.in',
        storeTimings: '7:00 AM - 9:00 PM',
        isOpen: true
      },
      cart: [],
      activeUserRole: 'Customer',
      activeCustomerId: 'cust-1',
      activeDeliveryBoyId: 'db-1', // Rahul Delivery

      // Actions
      setRole: (role) => set({ activeUserRole: role }),
      setActiveCustomer: (id) => set({ activeCustomerId: id }),
      setActiveDeliveryBoy: (id) => set({ activeDeliveryBoyId: id }),

      // Cart
      addToCart: (product, weight, cutType, quantity) =>
        set((state) => {
          const cartItemId = `${product.slug}-${weight}-${cutType.replace(/\s+/g, '-').toLowerCase()}`;
          const existingIndex = state.cart.findIndex((item) => item.id === cartItemId);

          if (existingIndex > -1) {
            const newCart = [...state.cart];
            newCart[existingIndex].quantity += quantity;
            return { cart: newCart };
          } else {
            return {
              cart: [...state.cart, { id: cartItemId, product, weight, cutType, quantity }]
            };
          }
        }),

      removeFromCart: (cartItemId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== cartItemId)
        })),

      updateCartQty: (cartItemId, quantity) =>
        set((state) => ({
          cart: state.cart
            .map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
            .filter((item) => item.quantity > 0)
        })),

      clearCart: () => set({ cart: [] }),

      // Orders
      placeOrder: (orderData) => {
        const orderId = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const newOrder: Order = {
          ...orderData,
          id: orderId,
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
          status: 'Order Placed',
          otp: Math.floor(1000 + Math.random() * 9000).toString()
        };

        set((state) => {
          // Update customer stats
          const updatedCustomers = state.customers.map((c) => {
            if (c.name === orderData.customerName || c.phone === orderData.customerPhone) {
              return {
                ...c,
                totalOrders: c.totalOrders + 1,
                lifetimeSpend: c.lifetimeSpend + orderData.total,
                lastOrderDate: new Date().toISOString().split('T')[0]
              };
            }
            return c;
          });

          // Add to audit log
          const newAuditLog: AuditLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            user: orderData.customerName,
            role: 'Customer',
            action: 'Checkout Place Order',
            details: `Order ${orderId} placed successfully. Total: ₹${orderData.total}`
          };

          return {
            orders: [newOrder, ...state.orders],
            customers: updatedCustomers,
            auditLogs: [newAuditLog, ...state.auditLogs]
          };
        });

        return newOrder;
      },

      updateOrderStatus: (orderId, status) =>
        set((state) => {
          const updatedOrders = state.orders.map((o) => {
            if (o.id === orderId) {
              const updatedOrder = { ...o, status };
              if (status === 'Delivered') {
                updatedOrder.paymentStatus = 'Paid';
              }
              return updatedOrder;
            }
            return o;
          });

          // Update delivery job status if there's an associated job
          const updatedJobs = state.deliveryJobs.map((j) => {
            if (j.orderId === orderId) {
              let jobStatus = j.status;
              if (status === 'Out For Delivery') jobStatus = 'Out For Delivery';
              else if (status === 'Delivered') jobStatus = 'Completed';
              else if (status === 'Cancelled') jobStatus = 'Failed';
              
              return {
                ...j,
                status: jobStatus,
                completedTime: status === 'Delivered' ? new Date().toISOString().replace('T', ' ').substring(0, 19) : j.completedTime
              };
            }
            return j;
          });

          const activeUser = state.activeUserRole === 'Customer' ? 'System' : state.activeUserRole;
          const auditLog: AuditLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            user: state.activeUserRole === 'Customer' ? 'Customer' : 'Staff',
            role: state.activeUserRole,
            action: 'Update Status',
            details: `Order ${orderId} status updated to ${status}`
          };

          return {
            orders: updatedOrders,
            deliveryJobs: updatedJobs,
            auditLogs: [auditLog, ...state.auditLogs]
          };
        }),

      assignDeliveryBoy: (orderId, deliveryBoyId) =>
        set((state) => {
          // Check if there is an existing job for this order
          const existingJobIndex = state.deliveryJobs.findIndex((j) => j.orderId === orderId);
          const jobOtp = Math.floor(1000 + Math.random() * 9000).toString();
          
          let newJobs = [...state.deliveryJobs];
          if (existingJobIndex > -1) {
            newJobs[existingJobIndex] = {
              ...newJobs[existingJobIndex],
              deliveryBoyId,
              status: 'Assigned'
            };
          } else {
            newJobs.push({
              id: `job-${Date.now()}`,
              orderId,
              deliveryBoyId,
              status: 'Assigned',
              assignedTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
              otp: jobOtp
            });
          }

          const updatedOrders = state.orders.map((o) => {
            if (o.id === orderId) {
              return { ...o, assignedDeliveryBoyId: deliveryBoyId, status: 'Packed' as const, otp: jobOtp };
            }
            return o;
          });

          const auditLog: AuditLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            user: 'Pratik Admin',
            role: state.activeUserRole,
            action: 'Assign Driver',
            details: `Assigned delivery for order ${orderId} to Driver (ID: ${deliveryBoyId})`
          };

          return {
            deliveryJobs: newJobs,
            orders: updatedOrders,
            auditLogs: [auditLog, ...state.auditLogs]
          };
        }),

      // Product management
      addProduct: (prod) =>
        set((state) => {
          const newId = `prod-${Date.now()}`;
          const newSlug = prod.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
          const newProduct: Product = {
            ...prod,
            id: newId,
            slug: newSlug
          };

          const auditLog: AuditLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            user: 'Staff',
            role: state.activeUserRole,
            action: 'Add Product',
            details: `Created new product: ${prod.name}`
          };

          return {
            products: [...state.products, newProduct],
            auditLogs: [auditLog, ...state.auditLogs]
          };
        }),

      editProduct: (id, updatedProduct) =>
        set((state) => {
          const updatedProducts = state.products.map((p) => {
            if (p.id === id) {
              return { ...p, ...updatedProduct };
            }
            return p;
          });

          const auditLog: AuditLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            user: 'Staff',
            role: state.activeUserRole,
            action: 'Edit Product',
            details: `Modified product metadata (ID: ${id})`
          };

          return {
            products: updatedProducts,
            auditLogs: [auditLog, ...state.auditLogs]
          };
        }),

      toggleProductStock: (id) =>
        set((state) => {
          const updatedProducts = state.products.map((p) => {
            if (p.id === id) {
              return { ...p, inStock: !p.inStock, stockCount: !p.inStock ? 10 : 0 };
            }
            return p;
          });

          const target = state.products.find((p) => p.id === id);
          const auditLog: AuditLog = {
            id: `log-${Date.now()}`,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            user: 'Staff',
            role: state.activeUserRole,
            action: 'Toggle Stock',
            details: `Toggled inStock for ${target?.name || id} to ${!target?.inStock}`
          };

          return {
            products: updatedProducts,
            auditLogs: [auditLog, ...state.auditLogs]
          };
        }),

      toggleProductVisibility: (id) =>
        set((state) => {
          const updatedProducts = state.products.map((p) => {
            if (p.id === id) {
              return { ...p, inStock: !p.inStock };
            }
            return p;
          });
          return { products: updatedProducts };
        }),

      // Categories
      addCategory: (cat) =>
        set((state) => {
          const newCategory: Category = {
            ...cat,
            id: `cat-${Date.now()}`,
            slug: cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
          };
          return { categories: [...state.categories, newCategory] };
        }),

      editCategory: (id, updated) =>
        set((state) => ({
          categories: state.categories.map((c) => (c.id === id ? { ...c, ...updated } : c))
        })),

      deleteCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id)
        })),

      // Cuts
      addCutType: (cut) =>
        set((state) => ({
          cutTypes: [...state.cutTypes, { ...cut, id: `cut-${Date.now()}` }]
        })),

      editCutType: (id, updated) =>
        set((state) => ({
          cutTypes: state.cutTypes.map((c) => (c.id === id ? { ...c, ...updated } : c))
        })),

      deleteCutType: (id) =>
        set((state) => ({
          cutTypes: state.cutTypes.filter((c) => c.id !== id)
        })),

      // Delivery Zones
      updateZoneCharge: (id, charge) =>
        set((state) => ({
          deliveryZones: state.deliveryZones.map((z) => (z.id === id ? { ...z, charge } : z))
        })),

      // Promotions
      addPromotion: (promo) =>
        set((state) => ({
          promotions: [...state.promotions, { ...promo, id: `promo-${Date.now()}` }]
        })),

      togglePromotion: (id) =>
        set((state) => ({
          promotions: state.promotions.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p))
        })),

      // Inventory
      addInventoryBatch: (batch) =>
        set((state) => {
          const newBatch: InventoryBatch = {
            ...batch,
            id: `batch-${Date.now()}`,
            currentStock: batch.quantityAdded
          };
          // Update product stock count
          const updatedProducts = state.products.map((p) => {
            if (p.id === batch.productId) {
              return {
                ...p,
                stockCount: p.stockCount + batch.quantityAdded,
                inStock: true
              };
            }
            return p;
          });

          return {
            inventoryBatches: [newBatch, ...state.inventoryBatches],
            products: updatedProducts
          };
        }),

      // Settings
      updateSettings: (updated) =>
        set((state) => ({
          settings: { ...state.settings, ...updated }
        }))
    }),
    {
      name: 'seazo-storage'
    }
  )
);
