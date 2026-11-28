import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, UserAddress } from '../types';
import { storage } from '../services/storage';
import { INITIAL_ADDRESSES } from '../data/mockData';

interface OrderContextType {
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'date'>) => Order;
  getOrderById: (orderId: string) => Order | undefined;
  addresses: UserAddress[];
  addAddress: (address: Omit<UserAddress, 'id'>) => void;
  setDefaultAddress: (id: string) => void;
  deleteAddress: (id: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);
const ORDERS_STORAGE_KEY = '@nova_orders_list';
const ADDRESSES_STORAGE_KEY = '@nova_addresses_list';

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'NV-82910',
    date: 'Nov 24, 2026',
    status: 'delivered',
    items: [
      {
        productId: 'prod-wt1',
        productName: 'Chrono Automatic Sapphire 40mm',
        productImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&auto=format&fit=crop&q=80',
        brand: 'Chrono',
        colorName: 'Sunburst Silver',
        price: 495.0,
        quantity: 1,
      },
    ],
    subtotal: 495.0,
    discount: 99.0,
    shipping: 0,
    tax: 31.68,
    total: 427.68,
    deliveryAddress: INITIAL_ADDRESSES[0],
    paymentMethod: 'Apple Pay (•••• 4242)',
    estimatedDelivery: 'Nov 27, 2026',
    trackingNumber: 'FDX-994827104',
  },
];

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<UserAddress[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const storedOrders = await storage.get<Order[]>(ORDERS_STORAGE_KEY, INITIAL_ORDERS);
    const storedAddresses = await storage.get<UserAddress[]>(ADDRESSES_STORAGE_KEY, INITIAL_ADDRESSES);
    setOrders(storedOrders);
    setAddresses(storedAddresses);
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'date'>): Order => {
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: `NV-${randomSuffix}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newOrder, ...orders];
    setOrders(updated);
    storage.set(ORDERS_STORAGE_KEY, updated);
    return newOrder;
  };

  const getOrderById = (orderId: string) => {
    return orders.find((o) => o.id === orderId || o.orderNumber === orderId);
  };

  const addAddress = (addressData: Omit<UserAddress, 'id'>) => {
    const newAddress: UserAddress = {
      ...addressData,
      id: `addr-${Date.now()}`,
    };
    const updated = [newAddress, ...addresses];
    setAddresses(updated);
    storage.set(ADDRESSES_STORAGE_KEY, updated);
  };

  const setDefaultAddress = (id: string) => {
    const updated = addresses.map((addr) => ({
      ...addr,
      isDefault: addr.id === id,
    }));
    setAddresses(updated);
    storage.set(ADDRESSES_STORAGE_KEY, updated);
  };

  const deleteAddress = (id: string) => {
    const updated = addresses.filter((addr) => addr.id !== id);
    setAddresses(updated);
    storage.set(ADDRESSES_STORAGE_KEY, updated);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        getOrderById,
        addresses,
        addAddress,
        setDefaultAddress,
        deleteAddress,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
