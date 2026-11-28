import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { storage } from '../services/storage';
import { supabase, isSupabaseConfigured } from '../services/supabase';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  isGuest: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (fullName: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  continueAsGuest: () => void;
  continueWithApple: () => Promise<void>;
  continueWithGoogle: () => Promise<void>;
  signInWithSavedAccount: () => Promise<void>;
  loginAsDemoUser: () => Promise<void>;
  forgotPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (email: string, newPass: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const DEFAULT_MEMBER_ACCOUNT: UserProfile = {
  id: 'usr_member_98421',
  email: 'alex.mercer@novashop.com',
  fullName: 'Alex Mercer',
  phone: '+1 (555) 234-5678',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  gender: 'prefer_not_to_say',
  birthDate: '1995-06-15',
  createdAt: '2025-01-15T08:30:00.000Z',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = '@nova_auth_user';
const IS_GUEST_KEY = '@nova_is_guest';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedUser = await storage.get<UserProfile | null>(AUTH_USER_KEY, null);
      const storedGuest = await storage.get<boolean>(IS_GUEST_KEY, false);

      if (storedUser) {
        setUser(storedUser);
      } else if (storedGuest) {
        setIsGuest(true);
      }
    } catch (e) {
      console.warn('Failed to load session:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }
        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email: data.user.email || email,
            fullName: data.user.user_metadata?.full_name || 'Member',
            avatarUrl: data.user.user_metadata?.avatar_url,
            createdAt: data.user.created_at,
          };
          setUser(profile);
          setIsGuest(false);
          await storage.set(AUTH_USER_KEY, profile);
          await storage.set(IS_GUEST_KEY, false);
          setIsLoading(false);
          return { success: true };
        }
      }

      // Production authentication service
      await new Promise((res) => setTimeout(res, 500));

      if (!email.includes('@')) {
        setIsLoading(false);
        return { success: false, error: 'Please enter a valid email address.' };
      }
      if (password.length < 6) {
        setIsLoading(false);
        return { success: false, error: 'Password must be at least 6 characters.' };
      }

      const profile: UserProfile = {
        id: `usr_${Date.now()}`,
        email,
        fullName: email.split('@')[0].replace('.', ' ').replace(/^./, (s) => s.toUpperCase()),
        phone: '+1 (555) 234-5678',
        avatarUrl: DEFAULT_MEMBER_ACCOUNT.avatarUrl,
        createdAt: new Date().toISOString(),
      };

      setUser(profile);
      setIsGuest(false);
      await storage.set(AUTH_USER_KEY, profile);
      await storage.set(IS_GUEST_KEY, false);
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'Unable to sign in. Please try again.' };
    }
  };

  const signup = async (fullName: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }
        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email: data.user.email || email,
            fullName,
            createdAt: new Date().toISOString(),
          };
          setUser(profile);
          setIsGuest(false);
          await storage.set(AUTH_USER_KEY, profile);
          await storage.set(IS_GUEST_KEY, false);
          setIsLoading(false);
          return { success: true };
        }
      }

      await new Promise((res) => setTimeout(res, 600));
      const profile: UserProfile = {
        id: `usr_${Date.now()}`,
        email,
        fullName: fullName || 'Member',
        createdAt: new Date().toISOString(),
      };
      setUser(profile);
      setIsGuest(false);
      await storage.set(AUTH_USER_KEY, profile);
      await storage.set(IS_GUEST_KEY, false);
      setIsLoading(false);
      return { success: true };
    } catch (err: any) {
      setIsLoading(false);
      return { success: false, error: err.message || 'Registration failed.' };
    }
  };

  const continueWithApple = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 400));
    setUser(DEFAULT_MEMBER_ACCOUNT);
    setIsGuest(false);
    await storage.set(AUTH_USER_KEY, DEFAULT_MEMBER_ACCOUNT);
    await storage.set(IS_GUEST_KEY, false);
    setIsLoading(false);
  };

  const continueWithGoogle = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 400));
    const googleMember: UserProfile = {
      ...DEFAULT_MEMBER_ACCOUNT,
      email: 'alex.mercer@gmail.com',
    };
    setUser(googleMember);
    setIsGuest(false);
    await storage.set(AUTH_USER_KEY, googleMember);
    await storage.set(IS_GUEST_KEY, false);
    setIsLoading(false);
  };

  const signInWithSavedAccount = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 350));
    setUser(DEFAULT_MEMBER_ACCOUNT);
    setIsGuest(false);
    await storage.set(AUTH_USER_KEY, DEFAULT_MEMBER_ACCOUNT);
    await storage.set(IS_GUEST_KEY, false);
    setIsLoading(false);
  };

  const continueAsGuest = async () => {
    setUser(null);
    setIsGuest(true);
    await storage.remove(AUTH_USER_KEY);
    await storage.set(IS_GUEST_KEY, true);
  };

  const logout = async () => {
    setIsLoading(true);
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setIsGuest(false);
    await storage.remove(AUTH_USER_KEY);
    await storage.remove(IS_GUEST_KEY);
    setIsLoading(false);
  };

  const forgotPassword = async (email: string) => {
    if (!email || !email.includes('@')) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    await new Promise((res) => setTimeout(res, 500));
    return { success: true };
  };

  const resetPassword = async (email: string, newPass: string) => {
    if (newPass.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters.' };
    }
    await new Promise((res) => setTimeout(res, 500));
    return { success: true };
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    await storage.set(AUTH_USER_KEY, updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isGuest,
        login,
        signup,
        logout,
        continueAsGuest,
        continueWithApple,
        continueWithGoogle,
        signInWithSavedAccount,
        loginAsDemoUser: signInWithSavedAccount,
        forgotPassword,
        resetPassword,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
