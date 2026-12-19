'use client';
import React from 'react';

const ReturnExchange = () => {
  const headingStyle = "montserrat-600 text-xl text-primary/90 mt-10 mb-3";
  const paragraphStyle = "montserrat-400 text-gray-700 mb-4 leading-relaxed";
  const listStyle = "list-disc pl-5 space-y-2 mb-4 text-gray-700 leading-relaxed montserrat-400";
  const sectionDivider = "border-t border-primary/10 mt-10 pt-2";

  return (
    <div className="min-h-screen flex flex-col items-center bg-white px-4 pt-10 md:pt-14 pb-16">
      <h1 className="cormorant-garamond-700 text-primary text-3xl md:text-4xl lg:text-5xl uppercase mb-2 md:mb-3 text-center">
        Returns &amp; Exchanges
      </h1>
      <p className="montserrat-400 text-gray-500 text-sm text-center mb-8">
        Last Updated: December 2025
      </p>

      <div className="w-full max-w-4xl montserrat-400">
        <div className="rounded-xl p-8 md:p-12">

          <p className={paragraphStyle}>
            Thank you for shopping with DELAN. We are committed to ensuring a seamless and premium experience from the moment you place your order to the moment it arrives at your door. If you are not fully satisfied with your purchase, please read our policy carefully before initiating a request.
          </p>

          {/* How to Initiate */}
          <div className="bg-[#f9f5f0] border border-primary/20 rounded-xl p-6 md:p-8 mb-8">
            <h2 className="montserrat-600 text-xl text-primary/90 mb-2">
              How to Initiate a Return or Exchange
            </h2>
            <p className="montserrat-400 text-gray-600 text-sm leading-relaxed mb-4">
              All return and exchange requests must be submitted exclusively through our official return portal. Requests made via email, WhatsApp, or any other channel will not be accepted or processed.
            </p>
            <p className="montserrat-400 text-gray-700 mb-4 leading-relaxed">
              To begin, you will need:
            </p>
            <ul className="list-none space-y-3 mb-5 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="montserrat-700 text-primary mt-0.5">1.</span>
                <span className="montserrat-400">
                  <span className="montserrat-600">Order Number</span> — your 3 or 4-digit order number from your confirmation email or account (e.g.{' '}
                  <span className="montserrat-600 text-primary">#1600</span>)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="montserrat-700 text-primary mt-0.5">2.</span>
                <span className="montserrat-400">
                  <span className="montserrat-600">Email Address</span> — the email address used when placing the order
                </span>
              </li>
            </ul>
            <p className="montserrat-400 text-gray-600 text-sm mb-5 leading-relaxed">
              Enter your details on the portal and follow the on-screen steps. Our team will review your request and respond within 1-2 business days.
            </p>
            <a
              href="https://delan1.myshopify.com/apps/return_prime"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-white montserrat-600 text-sm uppercase tracking-widest px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors duration-200"
            >
              Start Return / Exchange
            </a>
          </div>

          {/* Refund Policy Overview */}
          <div className="bg-primary/5 border border-primary/25 rounded-xl p-6 md:p-8 mb-8">
            <h2 className="montserrat-700 text-base text-primary mb-3 uppercase tracking-wider">
              Refund Policy: Store Credit
            </h2>
            <p className="montserrat-400 text-gray-700 leading-relaxed mb-4">
              In standard cases, all approved refunds for returns and customer-initiated cancellations are issued as <strong>store credit only</strong>. Cash refunds or bank transfers are not provided in these scenarios.
            </p>
            <ul className="list-none space-y-2 text-gray-700 montserrat-400 mb-4">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span>Store credits are added to your DELAN account within <strong>48 hours</strong> of approval.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span>Credits can be used to purchase <strong>any product from DELAN</strong> with no expiry.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span>Your store credit balance is visible anytime in <strong>your profile</strong> on our website.</span>
              </li>
            </ul>

            <div className="border-t border-primary/15 pt-4 mt-2">
              <p className="montserrat-600 text-sm text-primary/80 uppercase tracking-wide mb-3">
                Exceptions to the Store Credit Policy
              </p>
              <p className="montserrat-400 text-gray-600 text-sm leading-relaxed mb-3">
                In the following cases, the refund will be processed to the <strong>original payment method</strong> or verified payment details provided by the customer:
              </p>
              <ul className="list-none space-y-2 montserrat-400 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span>Damaged or defective product received.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span>Return to Origin (RTO) on fully prepaid orders.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span>Lost or undelivered orders confirmed by our logistics team.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span>Orders cancelled by DELAN due to stock unavailability or fulfilment issues.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold mt-0.5">✓</span>
                  <span>Incorrect product, size, or colour delivered by DELAN.</span>
                </li>
              </ul>
              <p className="montserrat-400 text-gray-500 text-xs mt-3 leading-relaxed">
                Original payment method refunds are processed within 5-7 business days after verification and approval.
              </p>
            </div>
          </div>

          {/* Section 1 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>1. Eligibility for Returns &amp; Exchanges</h2>
          </div>
          <ul className={listStyle}>
            <li>Return and exchange requests must be initiated within <strong>7 days</strong> of the date of delivery.</li>
            <li>Items must be unused, unwashed, and in their original condition with all tags, packaging, and seals intact.</li>
            <li>Items with a broken seal are not eligible for return but may be considered for exchange at DELAN's discretion.</li>
            <li>Each order is eligible for a <strong>one-time exchange only</strong>, subject to stock availability.</li>
            <li>Only requests submitted through our official return portal will be accepted and processed.</li>
          </ul>

          {/* Section 2 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>2. Return Policy</h2>
          </div>
          <ul className={listStyle}>
            <li>Return requests must be initiated within 7 days from the date of delivery through the return portal.</li>
            <li>A reverse shipping fee of <strong>Rs. 300 per piece</strong> will be applicable and deducted from the store credit amount.</li>
            <li>Shipping charges paid at the time of order, if any, are non-refundable.</li>
            <li>Store credit is issued only after the returned product is received and passes quality inspection at our warehouse.</li>
            <li>Once approved, store credits are added to your DELAN account within <strong>48 hours</strong>.</li>
          </ul>

          {/* Section 3 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>3. Exchange Policy</h2>
          </div>
          <ul className={listStyle}>
            <li>Products may be exchanged for a different size or colour of the same item, subject to availability.</li>
            <li>Exchange requests must be submitted through the return portal within 7 days of delivery.</li>
            <li>An exchange processing fee of <strong>Rs. 300 per piece</strong> will be charged to cover reverse logistics.</li>
            <li>Once the request is approved, our team will arrange a reverse pickup from your address.</li>
            <li>If the requested size or colour is unavailable, you may choose store credit or an alternative product of equal value.</li>
            <li>Any price difference will be communicated and must be settled before the exchange is processed.</li>
          </ul>

          {/* Section 4 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>4. Non-Returnable Items</h2>
          </div>
          <ul className={listStyle}>
            <li>Items marked as "Final Sale" or "Non-Returnable" at the time of purchase.</li>
            <li>Customised or personalised products are not eligible for return or exchange under any circumstances, except in the case of a manufacturing defect or an incorrect item delivered by DELAN.</li>
            <li>Customisation charges are non-refundable. Charges are communicated on WhatsApp or email before work begins, and payment confirms acceptance of the customisation terms.</li>
          </ul>

          {/* Section 5 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>5. Reverse Pickup &amp; Quality Inspection</h2>
          </div>
          <ul className={listStyle}>
            <li>DELAN arranges reverse pickup for all eligible returns and exchanges once the request is approved via the portal.</li>
            <li>Upon receipt at our warehouse, every returned item undergoes a thorough quality inspection.</li>
            <li>Items that do not meet the return eligibility criteria will be rejected and sent back to the customer.</li>
            <li>Store credits are added to your account within <strong>48 hours</strong> of approval post-inspection.</li>
            <li>Replacement or exchange items are dispatched within <strong>2-3 business days</strong>, subject to availability.</li>
          </ul>

          {/* Section 6 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>6. Damaged, Defective, or Incorrect Products</h2>
          </div>
          <ul className={listStyle}>
            <li>If you receive a damaged, defective, or incorrect product, you must report it within <strong>48 hours</strong> of delivery.</li>
            <li>Clear photographs or an unboxing video must be provided for verification. Claims without supporting evidence cannot be processed.</li>
            <li>Upon verification and approval, DELAN will offer a <strong>full replacement</strong> or a <strong>refund to the original payment method</strong>. No return or shipping charges will be applied in such cases.</li>
            <li>These cases qualify as exceptions to the store credit policy and will be refunded directly to the original payment source.</li>
          </ul>

          {/* Section 7 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>7. Order Cancellation</h2>
          </div>
          <ul className={listStyle}>
            <li>Orders can be cancelled only before they are dispatched from our warehouse.</li>
            <li>Once dispatched, cancellation requests will not be accepted. The return policy will apply in such cases.</li>
            <li>For customer-initiated cancellations approved before dispatch, the refund will be issued as <strong>store credit within 48 hours</strong>.</li>
            <li>If an order is cancelled by DELAN due to stock unavailability or fulfilment issues, a full refund will be processed to the <strong>original payment method</strong> within 5-7 business days.</li>
          </ul>

          {/* Section 8 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>8. Cash on Delivery (COD)</h2>
          </div>
          <ul className={listStyle}>
            <li>Full COD is available on orders up to Rs. 4,599. For orders above Rs. 4,599, only Partial COD is available.</li>
            <li>A Rs. 49 handling fee is charged on all orders at checkout.</li>
            <li>An additional Rs. 200 handling fee is applicable on all COD and Partial COD orders.</li>
            <li>Partial COD: 10% of the order value is charged upfront and is non-refundable. The remaining balance is collected at delivery.</li>
            <li>DELAN reserves the right to restrict or disable COD based on order value, delivery location, or order history.</li>
          </ul>

          {/* Section 9 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>9. Return to Origin (RTO)</h2>
          </div>
          <ul className={listStyle}>
            <li>If a delivery fails due to an incorrect address, customer unavailability, or refusal to accept the package, the shipment is returned to our warehouse (RTO).</li>
            <li>An RTO charge of <strong>Rs. 300</strong> will be levied to cover the two-way shipping cost.</li>
            <li>For fully prepaid orders, the RTO is treated as an exception to the store credit policy. After deducting the Rs. 300 RTO charge, the remaining amount will be refunded to the <strong>original payment method</strong>.</li>
            <li>For COD or Partial COD orders, the RTO charge will need to be settled separately.</li>
            <li>Please ensure your delivery address and contact number are accurate at the time of order, and that someone is available to receive the package.</li>
          </ul>

          {/* Section 10 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>10. Lost or Undelivered Orders</h2>
          </div>
          <ul className={listStyle}>
            <li>If your order is marked "Delivered" but not received, please report it to us within <strong>48 hours</strong> of the delivery status update.</li>
            <li>We will initiate an investigation with our courier partner, which may take 3-5 business days.</li>
            <li>If the order is confirmed as lost by our logistics team, a full refund will be processed to the <strong>original payment method</strong>. This qualifies as an exception to the store credit policy.</li>
          </ul>

          {/* Section 11 */}
          <div className={sectionDivider}>
            <h2 className={headingStyle}>11. Important Notes</h2>
          </div>
          <ul className={listStyle}>
            <li>All returned items are subject to quality inspection. DELAN reserves the right to reject returns that do not meet the conditions outlined in this policy.</li>
            <li>Items that fail quality inspection will be returned to the customer at their cost.</li>
            <li>DELAN will not be held responsible for the loss or damage of an incorrect item returned by the customer.</li>
            <li>This policy is subject to change. Any updates will be reflected on this page with a revised effective date.</li>
            <li>For any queries, please contact us at <strong>support@delanonline.com</strong> or call <strong>+91 93103 29849</strong> (Mon–Sat, 10 AM–6 PM IST).</li>
          </ul>

        </div>
      </div>
    </div>
  );
};

export default ReturnExchange;
