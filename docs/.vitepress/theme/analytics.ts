export type ConversionEventName =
  | 'comparison_start'
  | 'product_added'
  | 'comparison_completed'
  | 'differences_view'
  | 'pricing_view'
  | 'plan_calculated'
  | 'brand_view'
  | 'review_view'
  | 'compatibility_view'
  | 'alternative_view'
  | 'affiliate_click';

export interface ConversionEventPayload {
  event: ConversionEventName;
  brandId?: string;
  productType?: string;
  targetUrl?: string;
  meta?: Record<string, string | number | boolean>;
  timestamp: string;
}

const STORAGE_KEY = 'vpnbijiao_conversion_events_v1';

export function trackEvent(
  event: ConversionEventName,
  payload: Omit<ConversionEventPayload, 'event' | 'timestamp'> = {}
) {
  if (typeof window === 'undefined') return;
  const record: ConversionEventPayload = {
    event,
    ...payload,
    timestamp: new Date().toISOString()
  };

  try {
    const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    existing.push(record);
    if (existing.length > 200) existing.shift();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors
  }

  window.dispatchEvent(new CustomEvent('vpnbijiao:track', { detail: record }));
}
