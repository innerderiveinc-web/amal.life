import type { NextApiRequest, NextApiResponse } from 'next';

const TROY_OUNCE_TO_GRAMS = 31.1034768;
const SUPPORTED_CURRENCIES = ['INR', 'PKR', 'SAR', 'AED', 'USD', 'GBP'] as const;

const FALLBACK_RATES: Record<string, { gold: number; silver: number }> = {
  INR: { gold: 7600, silver: 95 },
  PKR: { gold: 24500, silver: 295 },
  SAR: { gold: 310, silver: 3.9 },
  AED: { gold: 305, silver: 3.8 },
  USD: { gold: 85, silver: 1.05 },
  GBP: { gold: 65, silver: 0.82 },
};

interface CachedNisabPayload {
  fetchedAt: number;
  updatedAt: string;
  source: 'live' | 'fallback';
  sourceLabel: string;
  rates: Record<string, { gold: number; silver: number }>;
  spotUsdPerOz: { gold: number; silver: number };
}

let cachedPayload: CachedNisabPayload | null = null;
const CACHE_TTL_MS = 30 * 60 * 1000;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const now = Date.now();
  if (cachedPayload && now - cachedPayload.fetchedAt < CACHE_TTL_MS) {
    return res.status(200).json({ success: true, cached: true, ...cachedPayload });
  }

  try {
    const [xauRes, xagRes, fxRes] = await Promise.all([
      fetch('https://api.gold-api.com/price/XAU', { signal: AbortSignal.timeout(6000) }),
      fetch('https://api.gold-api.com/price/XAG', { signal: AbortSignal.timeout(6000) }),
      fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(6000) }),
    ]);

    if (!xauRes.ok || !xagRes.ok || !fxRes.ok) {
      throw new Error('Upstream bullion or FX feed returned non-200 status');
    }

    const xauData = await xauRes.json();
    const xagData = await xagRes.json();
    const fxData = await fxRes.json();

    const goldUsdPerOz = Number(xauData?.price);
    const silverUsdPerOz = Number(xagData?.price);
    const fxRates = fxData?.rates || {};

    if (!goldUsdPerOz || !silverUsdPerOz || !fxRates.USD) {
      throw new Error('Invalid bullion or FX payload');
    }

    const goldUsdPerGram = goldUsdPerOz / TROY_OUNCE_TO_GRAMS;
    const silverUsdPerGram = silverUsdPerOz / TROY_OUNCE_TO_GRAMS;

    const computedRates: Record<string, { gold: number; silver: number }> = {};
    const fallbackCurrencies: string[] = [];
    for (const curr of SUPPORTED_CURRENCIES) {
      const fx = Number(fxRates[curr]);
      if (fx && fx > 0) {
        const g = goldUsdPerGram * fx;
        const s = silverUsdPerGram * fx;
        computedRates[curr] = {
          gold: curr === 'USD' || curr === 'GBP' ? Number(g.toFixed(2)) : Math.round(g),
          silver: curr === 'USD' || curr === 'GBP' || curr === 'SAR' || curr === 'AED' ? Number(s.toFixed(2)) : Math.round(s),
        };
      } else {
        computedRates[curr] = FALLBACK_RATES[curr]!;
        fallbackCurrencies.push(curr);
      }
    }

    cachedPayload = {
      fetchedAt: now,
      updatedAt: xauData?.updatedAt || new Date().toISOString(),
      source: 'live',
      sourceLabel:
        'International spot prices from Gold-API (api.gold-api.com, XAU/XAG \u2014 24K gold / fine silver, USD per troy ounce), converted to per-gram rates with ExchangeRate-API (open.er-api.com); excludes local taxes, duties and dealer premiums \u2014 check your local rate and edit if needed' +
        (fallbackCurrencies.length
          ? `; indicative fallback used for ${fallbackCurrencies.join(', ')} (no live FX rate)`
          : ''),
      rates: computedRates,
      spotUsdPerOz: {
        gold: Number(goldUsdPerOz.toFixed(2)),
        silver: Number(silverUsdPerOz.toFixed(2)),
      },
    };

    return res.status(200).json({ success: true, cached: false, ...cachedPayload });
  } catch (err: any) {
    return res.status(200).json({
      success: true,
      cached: false,
      source: 'fallback',
      // No live timestamp: these are built-in indicative rates, not a
      // market quote, so they must never be presented as "live".
      updatedAt: null,
      sourceLabel:
        'Indicative fallback rates built into AMAL OS (24K gold / fine silver, per gram) — not live market rates. Please check today\'s local rate and edit if needed.',
      rates: FALLBACK_RATES,
      warning: err?.message || 'Live bullion feed unreachable, using regional baseline presets.',
    });
  }
}
