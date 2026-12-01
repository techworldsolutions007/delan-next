// Sale ends at midnight IST on 2 Dec 2026 (i.e. end of 1 Dec)
export const SALE_END = new Date('2026-12-02T00:00:00+05:30');

export function isSaleActive() {
  return Date.now() < SALE_END.getTime();
}
