import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppNotification } from '../types';
import { storage } from '../services/storage';
import { INITIAL_NOTIFICATIONS } from '../data/mockData';

interface NotificationContextType {
  notifications: AppNotification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);
const NOTIFICATIONS_STORAGE_KEY = '@nova_notifications_list';

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const stored = await storage.get<AppNotification[]>(
      NOTIFICATIONS_STORAGE_KEY,
      INITIAL_NOTIFICATIONS
    );
    setNotifications(stored);
  };

  const persistNotifications = async (updated: AppNotification[]) => {
    setNotifications(updated);
    await storage.set(NOTIFICATIONS_STORAGE_KEY, updated);
  };

  const markAsRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    persistNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    persistNotifications(updated);
  };

  const clearNotifications = () => {
    persistNotifications([]);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        clearNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
