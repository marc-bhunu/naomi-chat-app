import { create } from "zustand";

interface User {
    firstName?: string;
    lastName?: string;
    email: string;
    role: string;
    enabled: boolean;
    profile: boolean;
}
interface AuthState {
    user: User | null;
    accessToken: string | null;
    setToken: (accessToken: string | null) => void;
    setUser: (user: User) => void;
    clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
    user: null,
    accessToken: null,
    setToken: (accessToken) => set({ accessToken }),
    setUser: (user: User) => set({ user }),
    clearAuth: () => set({ user: null, accessToken: null }),
}));
