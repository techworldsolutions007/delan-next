export const CURRENCIES = {
  INR: { code: 'INR', locale: 'en-IN', label: 'India · ₹ INR' },
  AED: { code: 'AED', locale: 'en-AE', label: 'UAE · AED' },
};

export const BASE_CURRENCY = 'INR';
export const CURRENCY_COOKIE = 'delan_currency';
export const FALLBACK_RATES = { INR: 1, AED: 0.042 };

export const COUNTRY_TO_CURRENCY = {
  IN: 'INR',
  AE: 'AED',
};

export function isCurrency(v) {
  return typeof v === 'string' && v in CURRENCIES;
}

// Converts a price stored in INR (Shopify store currency) to the target currency.
// AED prices are rounded UP to the nearest 5 for clean pricing (e.g. 23 → 25).
export function convertFromInr(amountInr, to, rates) {
  if (to === 'INR') return amountInr;
  const rate = (rates && rates[to]) ?? FALLBACK_RATES[to] ?? 0;
  const markupPct = Number(process.env.NEXT_PUBLIC_AED_MARKUP_PERCENT ?? 0);
  const raw = amountInr * rate * (1 + markupPct / 100);
  if (to === 'AED') return Math.ceil(raw / 5) * 5;
  return Math.round(raw);
}

export function formatPrice(amount, code) {
  const { locale } = CURRENCIES[code] || { locale: 'en-IN' };
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${code} ${amount}`;
  }
}
