'use client';
import React from 'react';

/**
 * FAQ Component
 * Displays frequently asked questions, styled to match other static pages.
 */
const FAQ = () => {
  // Custom classes for styling content elements consistently
  const questionStyle = "text-xl font-semibold text-primary/90 mt-8 mb-3";
  const answerStyle = "text-gray-700 mb-4 leading-relaxed";
  const linkStyle = "text-primary hover:underline";

  return (
    <div className="min-h-screen flex flex-col items-center bg-white px-4 pt-16 md:pt-24 pb-16">
      {/* Page Title */}
      <h1 className="cormorant-garamond-700 text-primary text-3xl md:text-4xl lg:text-5xl uppercase mb-4 text-center">
        Frequently Asked Questions
      </h1>
      <p className="montserrat-500 text-gray-500 text-center mb-8 max-w-xl text-sm md:text-base">
        Shipping, returns, payments, COD &amp; more. Answered.
      </p>

      {/* Content Container */}
      <div className="w-full max-w-4xl montserrat-500">
        <div className="rounded-xl p-8 md:p-12">
          {/* FAQ Content */}

          <h2 className="text-lg font-bold text-primary/80 uppercase tracking-[0.12em] mt-0 mb-6 border-b border-primary/10 pb-2">
            Orders &amp; Payments
          </h2>

          <h3 className={questionStyle}>1. What payment methods do you accept?</h3>
          <p className={answerStyle}>
            We accept all major credit cards, debit cards, UPI, net banking, and popular digital wallets through our secure payment gateway. Cash on Delivery (COD) is also available on eligible orders. Full COD is available on orders up to Rs. 3,599; above that, Partial COD applies.
          </p>

          <h2 className="text-lg font-bold text-primary/80 uppercase tracking-[0.12em] mt-10 mb-6 border-b border-primary/10 pb-2">
            Customisation
          </h2>

          <h3 className={questionStyle}>Can I customise my order?</h3>
          <p className={answerStyle}>
            Yes. We can adjust length, fit, and certain details on select pieces. Customisation charges vary depending on the change required, and we will share the exact cost with you on WhatsApp or email before we begin. Work starts only after you confirm.
          </p>
          <p className={answerStyle}>
            Please note: customised products are not eligible for return or exchange, except in the case of a manufacturing defect or an incorrect item being delivered.
          </p>

          <h2 className="text-lg font-bold text-primary/80 uppercase tracking-[0.12em] mt-10 mb-6 border-b border-primary/10 pb-2">
            Shipping &amp; Delivery
          </h2>

          <h3 className={questionStyle}>2. How long does shipping take?</h3>
          <p className={answerStyle}>
            Standard shipping typically takes 10–12 business days for most locations within India. Express orders from our Ready to Ship collection may arrive sooner. You can find more detailed information on our{' '}
            <a href="/shipping-policy" className={linkStyle}>Shipping Policy</a> page.
          </p>

          <h3 className={questionStyle}>3. Do you ship internationally?</h3>
          <p className={answerStyle}>
            Currently, we only ship within India. We are working on expanding our services to international locations in the near future.
          </p>

          <h3 className={questionStyle}>4. How can I track my order?</h3>
          <p className={answerStyle}>
            Once your order is shipped, you will receive an email and SMS with a tracking number and a link to the courier&apos;s website. You can also use the{' '}
            <a href="/track-order" className={linkStyle}>Track Order</a> feature on our website.
          </p>

          <h2 className="text-lg font-bold text-primary/80 uppercase tracking-[0.12em] mt-10 mb-6 border-b border-primary/10 pb-2">
            Returns &amp; Exchanges
          </h2>

          <h3 className={questionStyle}>5. What is your return and exchange policy?</h3>
          <p className={answerStyle}>
            We offer a 7-day return and exchange window from the date of delivery. Items must be unused, unwashed, and in their original condition with all tags and packaging intact.
          </p>
          <p className={answerStyle}>
            All return and exchange requests must be submitted through our official return portal. Requests made via email, WhatsApp, or any other channel cannot be accepted.
          </p>
          <p className={answerStyle}>
            For complete eligibility conditions and step-by-step instructions, please visit our{' '}
            <a href="/returns-exchange" className={linkStyle}>Returns &amp; Exchanges</a> page.
          </p>

          <h3 className={questionStyle}>6. Will I receive a cash refund for my return?</h3>
          <p className={answerStyle}>
            In most cases, approved refunds are issued as <strong>store credit only</strong>. Credits are added to your DELAN account within 48 hours of approval and can be used to purchase any product from our brand. You can check your remaining credit balance in your profile.
          </p>
          <p className={answerStyle}>
            However, refunds are processed to the <strong>original payment method</strong> in the following exceptional cases:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 leading-relaxed mb-4 montserrat-500 text-[15px]">
            <li>Damaged or defective product received.</li>
            <li>Return to Origin (RTO) on a fully prepaid order.</li>
            <li>Lost or undelivered orders confirmed by our logistics team.</li>
            <li>Order cancelled by DELAN due to stock or fulfilment issues.</li>
            <li>Incorrect product, size, or colour delivered by DELAN.</li>
          </ul>
          <p className={answerStyle}>
            Original payment method refunds are processed within 5-7 business days after verification.</p>

          <h3 className={questionStyle}>7. How do I start a return or exchange?</h3>
          <p className={answerStyle}>
            Visit our return portal, enter your order number and email address, and follow the on-screen steps. Once submitted, our team will review your request within 1-2 business days and arrange a reverse pickup if approved.
          </p>
          <p className={answerStyle}>
            <a href="https://delan1.myshopify.com/apps/return_prime" target="_blank" rel="noopener noreferrer" className={linkStyle}>Start a Return or Exchange &rarr;</a>
          </p>

          <h2 className="text-lg font-bold text-primary/80 uppercase tracking-[0.12em] mt-10 mb-6 border-b border-primary/10 pb-2">
            Delan Coins
          </h2>

          <h3 className={questionStyle}>What are Delan Coins?</h3>
          <p className={answerStyle}>
            Delan Coins are our loyalty rewards. You earn coins on every purchase and can redeem them for discounts on future orders.
          </p>

          <h3 className={questionStyle}>How do I earn Delan Coins?</h3>
          <p className={answerStyle}>
            You earn <strong>500 Delan Coins</strong> for every <strong>Rs. 10,000</strong> spent on the platform. Coins are credited to your account after your order is delivered and the return window has passed.
          </p>

          <h3 className={questionStyle}>How do I redeem Delan Coins?</h3>
          <p className={answerStyle}>
            <strong>100 Delan Coins = Rs. 5</strong> off your order. You can apply your coins at checkout to get a discount on your purchase.
          </p>

          <h3 className={questionStyle}>Do Delan Coins expire?</h3>
          <p className={answerStyle}>
            Delan Coins are non-transferable and have no cash value. Coins earned on a returned order will be forfeited upon return approval. Delan reserves the right to modify or discontinue the coins programme at any time.
          </p>

          <h2 className="text-lg font-bold text-primary/80 uppercase tracking-[0.12em] mt-10 mb-6 border-b border-primary/10 pb-2">
            Customer Support
          </h2>

          <h3 className={questionStyle}>8. How do I contact customer support?</h3>
          <p className={answerStyle}>
            You can reach our customer support team by emailing us at{' '}
            <a href="mailto:support@delanonline.com" className={linkStyle}>support@delanonline.com</a>{' '}
            or by calling us at{' '}
            <a href="tel:+919310329849" className={linkStyle}>+91 93103 29849</a>.
            Our team is available Monday–Saturday, 10 AM–6 PM IST.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
