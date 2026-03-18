import { useEffect, useRef } from 'react';
import axios from 'axios';
import { usePriceStore } from '../store/usePriceStore';

const PRICE_API = 'https://api.gold-api.com/price';
const CURRENCY_API = 'https://api.frankfurter.app/latest?from=USD&to=EUR';

export const useLivePrices = () => {
  const { setPrices, setIsLoading } = usePriceStore();
  const intervalRef = useRef<number | null>(null);

  const fetchPrices = async () => {
    setIsLoading(true);
    try {
      // 1. Get current exchange rate (USD to EUR)
      const currencyResponse = await axios.get(CURRENCY_API);
      const usdToEur = currencyResponse.data.rates.EUR || 0.86;

      // 2. Fetch metal prices (USD)
      const [goldRes, silverRes, palladiumRes, platinumRes] = await Promise.all([
        axios.get(`${PRICE_API}/XAU`),
        axios.get(`${PRICE_API}/XAG`),
        axios.get(`${PRICE_API}/XPD`),
        axios.get(`${PRICE_API}/XPT`),
      ]);

      // 3. Convert and set in store
      setPrices({
        gold: (goldRes.data.price || 0) * usdToEur,
        silver: (silverRes.data.price || 0) * usdToEur,
        palladium: (palladiumRes.data.price || 0) * usdToEur,
        platinum: (platinumRes.data.price || 0) * usdToEur,
      });
    } catch (error) {
        console.error('Failed to fetch real-time prices:', error);
        // Fallback or leave existing values
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    
    // Refresh every 30 seconds
    intervalRef.current = window.setInterval(fetchPrices, 30000);
    
    return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { fetchPrices };
};
