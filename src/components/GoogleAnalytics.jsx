import Script from 'next/script';

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const ATC_CONVERSION = process.env.NEXT_PUBLIC_GOOGLE_ADS_ATC_CONVERSION;
const PURCHASE_CONVERSION = process.env.NEXT_PUBLIC_GOOGLE_ADS_PURCHASE_CONVERSION;

export default function GoogleAnalytics() {
  return (
    <>
      {/* Google Tag Manager */}
      {GTM_ID && (
        <Script id="gtm-init" strategy="afterInteractive">{`
          (function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        `}</Script>
      )}

      {/* GA4 loader */}
      {GA4_ID && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
          strategy="afterInteractive"
        />
      )}

      {/* GA4 + Google Ads config */}
      {GA4_ID && (
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA4_ID}');
          ${ADS_ID ? `gtag('config', '${ADS_ID}');` : ''}
        `}</Script>
      )}

      {/* Google Ads conversion helpers — called from analytics.js */}
      {ADS_ID && (
        <Script id="gtag-conversions" strategy="afterInteractive">{`
          window.gtag_add_to_cart_conversion = function() {
            if (!window.gtag) return;
            gtag('event', 'conversion', {
              send_to: '${ATC_CONVERSION}',
              value: 1.0,
              currency: 'INR'
            });
          };
          window.gtag_purchase_conversion = function(value, transactionId) {
            if (!window.gtag) return;
            gtag('event', 'conversion', {
              send_to: '${PURCHASE_CONVERSION}',
              value: value || 1.0,
              currency: 'INR',
              transaction_id: transactionId || ''
            });
          };
        `}</Script>
      )}
    </>
  );
}
