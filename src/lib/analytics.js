import {
  sendShopifyAnalytics,
  AnalyticsEventName,
  getClientBrowserParameters,
} from '@shopify/hydrogen-react';
import Clarity from '@microsoft/clarity';

const endpoint = process.env.NEXT_PUBLIC_SHOPIFY_API_ENDPOINT ?? '';
// Library prepends https:// itself — pass domain only, no protocol
const storeDomain = endpoint.split('/api/')[0].replace(/^https?:\/\//, '');
const shopNumericId = process.env.NEXT_PUBLIC_SHOPIFY_STORE_ID ?? '';

// ─── Microsoft Clarity helpers ────────────────────────────────────────────────

export function clarityEvent(eventName) {
  try { Clarity.event(eventName); } catch {}
}

export function clarityTag(key, value) {
  try { Clarity.set(key, value); } catch {}
}

// Call on login/account pages so Clarity can stitch sessions to a real user
export function clarityIdentify(userId, friendlyName = '') {
  try { Clarity.identify(userId, undefined, undefined, friendlyName); } catch {}
}

// ─── Shopify + Clarity combined add-to-cart ───────────────────────────────────

export function trackAddToCart({
  productGid,
  variantGid,
  productTitle,
  variantTitle = '',
  price = '0',
  cartId = '',
  quantity = 1,
}) {
  if (!productGid || !variantGid) return;

  clarityEvent('add_to_cart');
  clarityTag('product', productTitle ?? '');
  trackMetaAddToCart({ productTitle, price, currency: 'INR' });

  try {
    sendShopifyAnalytics(
      {
        eventName: AnalyticsEventName.ADD_TO_CART,
        payload: {
          ...getClientBrowserParameters(),
          hasUserConsent: true,           // required — library exits silently without this
          shopId: `gid://shopify/Shop/${shopNumericId}`,
          currency: 'INR',
          cartId,
          totalValue: parseFloat(price || 0) * quantity,
          products: [
            {
              productGid,
              variantGid,
              name: productTitle ?? '',
              variantName: variantTitle ?? '',
              brand: '',
              price: String(parseFloat(price || 0).toFixed(2)),
              quantity,
            },
          ],
        },
      },
      storeDomain
    );
  } catch (err) {
    console.warn('[analytics] trackAddToCart failed silently:', err?.message);
  }
}

export function trackBuyNow({ productTitle = '', variantTitle = '' } = {}) {
  clarityEvent('buy_now');
  clarityTag('product', productTitle);
  if (variantTitle) clarityTag('variant', variantTitle);
}

export function trackProductView({ productTitle = '', productHandle = '' } = {}) {
  clarityEvent('product_view');
  clarityTag('product', productTitle);
  if (productHandle) clarityTag('product_handle', productHandle);
}

export function trackSearch(query = '') {
  clarityEvent('search');
  if (query) clarityTag('search_query', query);
}

export function trackWishlistAdd(productTitle = '') {
  clarityEvent('wishlist_add');
  clarityTag('product', productTitle);
}

// ─── Meta Pixel helpers ───────────────────────────────────────────────────────

function fbq(...args) {
  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq(...args);
    }
  } catch {}
}

export function trackMetaAddToCart({ productTitle = '', price = '0', currency = 'INR' } = {}) {
  fbq('track', 'AddToCart', {
    content_name: productTitle,
    value: parseFloat(price) || 0,
    currency,
  });
}

export function trackMetaPurchase({ value = 0, currency = 'INR', orderId = '' } = {}) {
  fbq('track', 'Purchase', {
    value,
    currency,
    ...(orderId ? { order_id: orderId } : {}),
  });
}

export function trackMetaViewContent({ productTitle = '', price = '0', currency = 'INR' } = {}) {
  fbq('track', 'ViewContent', {
    content_name: productTitle,
    value: parseFloat(price) || 0,
    currency,
  });
}

export function trackMetaInitiateCheckout() {
  fbq('track', 'InitiateCheckout');
}

// ─── Google Ads conversion helpers ────────────────────────────────────────────

export function trackGoogleAdsAddToCart() {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag_add_to_cart_conversion === 'function') {
      window.gtag_add_to_cart_conversion();
    }
  } catch {}
}

export function trackGoogleAdsPurchase(value = 0, transactionId = '') {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag_purchase_conversion === 'function') {
      window.gtag_purchase_conversion(value, transactionId);
    }
  } catch {}
}

// ─── GA4 custom events ────────────────────────────────────────────────────────

export function trackGA4Event(eventName, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch {}
}
