import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types/kanban';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, _password: string) => void;
  logout: () => void;
  register: (name: string, email: string, _password: string) => void;
}

function createUser(name: string, email: string): User {
  return {
    id: 'user-' + Date.now(),
    name,
    email,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
  };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email: string, _password: string) => {
        const name = email.split('@')[0];
        const user = createUser(name, email);
        set({ user, isAuthenticated: true });
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      register: (name: string, email: string, _password: string) => {
        const user = createUser(name, email);
        set({ user, isAuthenticated: true });
      },
    }),
    { name: 'kanban-auth' }
  )
);
