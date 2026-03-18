import { create } from 'zustand';

export interface MetalPrices {
  gold: number;
  silver: number;
  platinum: number;
  palladium: number;
}

export type MetalKey = keyof MetalPrices;

interface PriceStore {
  /** Current prices in USD per troy ounce */
  prices: MetalPrices;
  /** Previous prices for calculating change */
  previousPrices: MetalPrices;
  /** USD → EUR exchange rate */
  exchangeRate: number;
  /** Last update timestamp */
  lastUpdated: string;
  /** Is currently fetching */
  isLoading: boolean;
  /** Has successfully loaded at least once */
  hasLoaded: boolean;
  /** Error message if last fetch failed */
  error: string | null;

  setPrices: (prices: MetalPrices) => void;
  setExchangeRate: (rate: number) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const DEFAULT_PRICES: MetalPrices = {
  gold: 2650.00,
  silver: 31.50,
  platinum: 980.00,
  palladium: 1020.00,
};

export const usePriceStore = create<PriceStore>((set) => ({
  prices: { ...DEFAULT_PRICES },
  previousPrices: { ...DEFAULT_PRICES },
  exchangeRate: 0.92,
  lastUpdated: '--:--:--',
  isLoading: false,
  hasLoaded: false,
  error: null,

  setPrices: (newPrices) =>
    set((state) => ({
      previousPrices: { ...state.prices },
      prices: { ...newPrices },
      lastUpdated: new Date().toLocaleTimeString('de-DE', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
      hasLoaded: true,
      error: null,
    })),

  setExchangeRate: (rate) => set({ exchangeRate: rate }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));

/** Helper: get EUR price for a metal */
export const useEurPrice = (metal: MetalKey): number => {
  const { prices, exchangeRate } = usePriceStore();
  return prices[metal] * exchangeRate;
};

/** Helper: get price change for a metal */
export const usePriceChange = (metal: MetalKey) => {
  const { prices, previousPrices } = usePriceStore();
  const change = prices[metal] - previousPrices[metal];
  const percentChange = previousPrices[metal] !== 0
    ? (change / previousPrices[metal]) * 100
    : 0;
  return { change, percentChange };
};
