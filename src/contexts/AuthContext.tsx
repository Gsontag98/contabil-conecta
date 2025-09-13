import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  crp?: string;
  avatar?: string;
  bio?: string;
  following?: string[]; // IDs dos usuários que segue
  followers?: string[]; // IDs dos usuários que seguem este usuário
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  updateProfile: (userData: Partial<User>) => Promise<void>;
  followUser: (userId: string) => Promise<void>;
  unfollowUser: (userId: string) => Promise<void>;
  isFollowing: (userId: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  crp?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulação de login - em produção seria uma chamada para API
    const mockUser: User = {
      id: '1',
      name: 'Ana Silva',
      email,
      crp: 'CRC-SP 123456',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150',
      bio: 'Analista Contábil com 8 anos de experiência'
    };
    setUser(mockUser);
  };

  const register = async (userData: RegisterData) => {
    // Simulação de registro - em produção seria uma chamada para API
    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      crp: userData.crp,
      avatar: `https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150`
    };
    setUser(newUser);
  };

  const updateProfile = async (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
    }
  };

  const followUser = async (userId: string) => {
    if (user && userId !== user.id) {
      const updatedUser = {
        ...user,
        following: [...(user.following || []), userId]
      };
      setUser(updatedUser);
    }
  };

  const unfollowUser = async (userId: string) => {
    if (user) {
      const updatedUser = {
        ...user,
        following: (user.following || []).filter(id => id !== userId)
      };
      setUser(updatedUser);
    }
  };

  const isFollowing = (userId: string): boolean => {
    return user?.following?.includes(userId) || false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      updateProfile,
      followUser,
      unfollowUser,
      isFollowing,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}