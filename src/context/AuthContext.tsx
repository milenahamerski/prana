import React, { createContext, useContext, useState } from 'react';
import { UserProfile } from '../types';
import { INITIAL_USER_PROFILE } from '../data/mockData';

export type AuthStep = 'splash' | 'welcome' | 'login' | 'signup' | 'forgot-password' | 'authenticated';
export type MainTab = 'home' | 'discover' | 'schedule' | 'practice' | 'profile';

interface AuthContextType {
  user: UserProfile | null;
  authStep: AuthStep;
  activeTab: MainTab;
  isLoading: boolean;
  selectedStudioId: string | null;
  setAuthStep: (step: AuthStep) => void;
  setActiveTab: (tab: MainTab) => void;
  setSelectedStudioId: (id: string | null) => void;
  login: (email: string, pass: string) => Promise<boolean>;
  signup: (name: string, email: string, pass: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  forgotPassword: (email: string) => Promise<boolean>;
  logout: () => void;
  toggleFavoriteStudio: (studioId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER_PROFILE);
  const [authStep, setAuthStep] = useState<AuthStep>('splash');
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [selectedStudioId, setSelectedStudioId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const login = async (email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 800)); // realistic latency
    setIsLoading(false);
    setUser(INITIAL_USER_PROFILE);
    setAuthStep('authenticated');
    return true;
  };

  const signup = async (name: string, email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    setIsLoading(false);
    const newUser: UserProfile = {
      ...INITIAL_USER_PROFILE,
      name: name || 'Practitioner',
      email: email,
    };
    setUser(newUser);
    setAuthStep('authenticated');
    return true;
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 700));
    setIsLoading(false);
    setUser(INITIAL_USER_PROFILE);
    setAuthStep('authenticated');
  };

  const loginWithApple = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 700));
    setIsLoading(false);
    setUser(INITIAL_USER_PROFILE);
    setAuthStep('authenticated');
  };

  const forgotPassword = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 600));
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    setAuthStep('welcome');
    setActiveTab('home');
  };

  const toggleFavoriteStudio = (studioId: string) => {
    if (!user) return;
    const exists = user.savedStudioIds.includes(studioId);
    const updatedIds = exists
      ? user.savedStudioIds.filter((id) => id !== studioId)
      : [...user.savedStudioIds, studioId];
    setUser({ ...user, savedStudioIds: updatedIds });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authStep,
        activeTab,
        isLoading,
        selectedStudioId,
        setAuthStep,
        setActiveTab,
        setSelectedStudioId,
        login,
        signup,
        loginWithGoogle,
        loginWithApple,
        forgotPassword,
        logout,
        toggleFavoriteStudio,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
