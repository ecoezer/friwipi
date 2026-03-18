import { useEffect, useRef } from 'react';
import axios from 'axios';
import { usePriceStore, type MetalPrices } from '../store/usePriceStore';

const PRICE_API = 'https://api.gold-api.com/price';
const CURRENCY_API = 'https://api.frankfurter.app/latest?from=USD&to=EUR';

const METALS = ['XAU', 'XAG', 'XPT', 'XPD'] as const;
const METAL_MAP: Record<typeof METALS[number], keyof MetalPrices> = {
  XAU: 'gold',
  XAG: 'silver',
  XPT: 'platinum',
  XPD: 'palladium',
};

/** Refresh interval in ms (30 seconds) */
const REFRESH_INTERVAL = 30_000;

export const useLivePrices = () => {
  const { setPrices, setExchangeRate, setIsLoading, setError } = usePriceStore();
  const intervalRef = useRef<number | null>(null);
  const isMountedRef = useRef(true);

  const fetchPrices = async () => {
    setIsLoading(true);
    try {
      // 1. Fetch exchange rate (USD → EUR)
      const currencyRes = await axios.get(CURRENCY_API, { timeout: 8000 });
      const usdToEur = currencyRes.data?.rates?.EUR ?? 0.92;

      if (isMountedRef.current) {
        setExchangeRate(usdToEur);
      }

      // 2. Fetch all metal prices in parallel (prices in USD per troy ounce)
      const responses = await Promise.all(
        METALS.map((symbol) =>
          axios.get(`${PRICE_API}/${symbol}`, { timeout: 8000 }).catch(() => null)
        )
      );

      if (!isMountedRef.current) return;

      // 3. Build price object
      const newPrices: MetalPrices = {
        gold: 0,
        silver: 0,
        platinum: 0,
        palladium: 0,
      };

      responses.forEach((res, i) => {
        const metal = METAL_MAP[METALS[i]];
        if (res?.data?.price) {
          newPrices[metal] = res.data.price;
        }
      });

      // Only update if we got at least gold price
      if (newPrices.gold > 0) {
        setPrices(newPrices);
      }
    } catch (err) {
      console.error('Price fetch failed:', err);
      if (isMountedRef.current) {
        setError('Preisdaten konnten nicht geladen werden.');
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    fetchPrices();

    intervalRef.current = window.setInterval(fetchPrices, REFRESH_INTERVAL);

    return () => {
      isMountedRef.current = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { fetchPrices };
};
