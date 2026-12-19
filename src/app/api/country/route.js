import { NextResponse } from 'next/server';

const COUNTRY_TO_CURRENCY = {
  IN: 'INR',
  AE: 'AED',
};

export async function GET(request) {
  const country =
    request.headers.get('cf-ipcountry') ||      // Cloudflare
    request.headers.get('x-vercel-ip-country') || // Vercel
    null;

  const currency = country ? (COUNTRY_TO_CURRENCY[country.toUpperCase()] ?? null) : null;
  return NextResponse.json({ country, currency });
}
