import { create } from 'zustand';

interface UserState {
  username: string | null;
  email: string | null;
  isWaitlistJoined: boolean;
  setUser: (username: string, email: string) => void;
  setJoined: (joined: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  username: null,
  email: null,
  isWaitlistJoined: false,
  setUser: (username, email) => set({ username, email }),
  setJoined: (joined) => set({ isWaitlistJoined: joined }),
}));
