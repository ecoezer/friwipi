import { create } from 'zustand';

interface PriceData {
  gold: number;
  silver: number;
  palladium: number;
  platinum: number;
  lastUpdated: string;
}

interface PriceStore {
  prices: PriceData;
  currency: string;
  setPrices: (prices: Partial<PriceData>) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const usePriceStore = create<PriceStore>((set) => ({
  prices: {
    gold: 4350.25, // Updated for 2026 EUR approximate levels
    silver: 69.12,
    palladium: 1400.12,
    platinum: 1840.54,
    lastUpdated: new Date().toLocaleTimeString(),
  },
  currency: 'EUR',
  setPrices: (newPrices) => set((state) => ({ 
    prices: { ...state.prices, ...newPrices, lastUpdated: new Date().toLocaleTimeString() } 
  })),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}));
