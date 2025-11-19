import { create } from "zustand";


type MainStoreT = {
    count: number;
    inc: () => void;
    dec: () => void;
    reset: () => void;
    getCountBy100: () => number;
}

export const useMainStore = create<MainStoreT>((set, get) => ({
    count: 0,
    inc: () => set((state) => ({ count: state.count + 1 })),
    dec: () => set((state) => ({ count: state.count - 1 })),
    reset: () => set(() => ({ count: 0 })),
    getCountBy100: () => get().count * 100
}))