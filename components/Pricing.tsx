"use client";

import React, { useState } from "react";

const plans = [
  {
    id: "explorer",
    name: "Explorer",
    desc: "Perfect for weekend getaways and solo travelers.",
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      "3 AI-generated itineraries / month",
      "Basic destination guides",
      "Standard transport suggestions",
      "Community support",
    ],
    buttonText: "Start for free",
    popular: false,
  },
  {
    id: "wanderer",
    name: "Wanderer",
    desc: "For frequent flyers who want smart, seamless planning.",
    priceMonthly: 15,
    priceYearly: 144,
    features: [
      "Unlimited AI itineraries",
      "Smart Transport Selector (Road/Air)",
      "Real-time flight & hotel pricing",
      "Offline access to itineraries",
      "Priority 24/7 support",
    ],
    buttonText: "Upgrade to Pro",
    popular: true,
  },
  {
    id: "globetrotter",
    name: "Globetrotter",
    desc: "Luxury and custom planning for the ultimate trip.",
    priceMonthly: 49,
    priceYearly: 468,
    features: [
      "Everything in Wanderer",
      "1-on-1 dedicated travel agent",
      "Exclusive VIP deals & lounge access",
      "Custom group & family planning",
      "Concierge booking service",
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<(typeof plans)[0] | null>(
    null,
  );

  // New states for the checkout flow
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [paymentState, setPaymentState] = useState<
    "idle" | "processing" | "success"
  >("idle");

  // Close popup and reset all states
  const closePopup = () => {
    setCheckoutPlan(null);
    setSelectedMethod(null);
    setPaymentState("idle");
  };

  // Simulate payment processing
  const handlePayment = () => {
    setPaymentState("processing");
    setTimeout(() => {
      setPaymentState("success");
    }, 1500);
  };

  return (
    <section id="pricing" className="tl-pricing-section">
      <div className="tl-pricing-glow" aria-hidden="true" />

      <div className="tl-pricing-header">
        <h2 className="tl-pricing-title">Choose Your Journey</h2>
        <p className="tl-pricing-subtitle">
          Unlock the full power of Travo. Cancel anytime, no hidden fees.
        </p>

        <div className="tl-pricing-toggle">
          <span className={!isYearly ? "active" : ""}>Monthly</span>
          <button
            className={`tl-toggle-btn ${isYearly ? "yearly" : ""}`}
            onClick={() => setIsYearly(!isYearly)}
          >
            <div className="tl-toggle-thumb" />
          </button>
          <span className={isYearly ? "active" : ""}>
            Yearly <span className="tl-discount-badge">Save 20%</span>
          </span>
        </div>
      </div>

      <div className="tl-pricing-grid">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`tl-pricing-card ${plan.popular ? "popular" : ""}`}
          >
            {/* Tailwind Animated Badge */}
            {plan.popular && (
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/90 to-purple-600/90 backdrop-blur-md border border-white/30 shadow-[0_0_20px_rgba(236,72,153,0.4)] flex items-center gap-1.5 animate-bounce-slow pointer-events-none">
                <span className="text-sm animate-pulse">✨</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                  What we prefer
                </span>
              </div>
            )}

            <div className="tl-pricing-card-inner">
              <h3 className="tl-plan-name">{plan.name}</h3>
              <p className="tl-plan-desc">{plan.desc}</p>

              <div className="tl-plan-price-wrap">
                <span className="tl-plan-currency">$</span>
                <span className="tl-plan-price">
                  {isYearly ? plan.priceYearly : plan.priceMonthly}
                </span>
                <span className="tl-plan-period">
                  {plan.priceMonthly === 0
                    ? "forever"
                    : isYearly
                      ? "/year"
                      : "/month"}
                </span>
              </div>

              <button
                className={`tl-pricing-btn ${plan.popular ? "tl-btn-primary" : "tl-btn-ghost"}`}
                onClick={() => setCheckoutPlan(plan)}
              >
                {plan.buttonText}
              </button>

              <div className="tl-plan-divider" />

              <ul className="tl-plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <span className="tl-check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* ===== IN-CARD POPUP OVERLAY ===== */}
            {checkoutPlan?.id === plan.id && (
              <div className="tl-card-popup">
                <button className="tl-popup-close" onClick={closePopup}>
                  ✕
                </button>

                {/* 1. FREE PLAN SUCCESS */}
                {plan.priceMonthly === 0 ? (
                  <div className="tl-popup-success">
                    <div className="tl-success-icon">🎉</div>
                    <h3>Welcome Aboard!</h3>
                    <p>
                      Your free Explorer account is ready. Start planning your
                      first trip now.
                    </p>
                    <button
                      className="tl-btn-primary tl-btn-full"
                      onClick={closePopup}
                    >
                      Let's Go
                    </button>
                  </div>
                ) : /* 2. PAYMENT SUCCESS SCREEN */
                paymentState === "success" ? (
                  <div className="tl-popup-success">
                    <div className="tl-success-icon">🎉</div>
                    <h3>Payment Successful!</h3>
                    <p>Welcome to {plan.name}. Your journey begins now.</p>
                    <button
                      className="tl-btn-primary tl-btn-full"
                      onClick={closePopup}
                    >
                      Start Exploring
                    </button>
                  </div>
                ) : /* 3. CONFIRMATION & PAY NOW SCREEN */
                selectedMethod ? (
                  <div className="tl-popup-checkout">
                    <h3>Confirm Payment</h3>
                    <p className="tl-checkout-sub">
                      {plan.name} Plan • {isYearly ? "Yearly" : "Monthly"}
                    </p>

                    <div className="tl-payment-summary">
                      <span>Amount to pay:</span>
                      <strong>
                        ${isYearly ? plan.priceYearly : plan.priceMonthly}
                      </strong>
                    </div>
                    <div className="tl-payment-summary-method">
                      <span>Method:</span>
                      <strong>{selectedMethod}</strong>
                    </div>

                    <button
                      className="tl-btn-primary tl-btn-full mt-4"
                      onClick={handlePayment}
                      disabled={paymentState === "processing"}
                    >
                      {paymentState === "processing" ? (
                        <span className="tl-spinner">Processing...</span>
                      ) : (
                        `Pay $${isYearly ? plan.priceYearly : plan.priceMonthly} Now`
                      )}
                    </button>

                    <button
                      className="tl-btn-text"
                      onClick={() => setSelectedMethod(null)}
                      disabled={paymentState === "processing"}
                    >
                      Change Payment Method
                    </button>
                  </div>
                ) : (
                  /* 4. SELECT PAYMENT METHOD SCREEN */
                  <div className="tl-popup-checkout">
                    <h3>Checkout</h3>
                    <p className="tl-checkout-sub">
                      {plan.name} Plan • $
                      {isYearly ? plan.priceYearly : plan.priceMonthly}{" "}
                      {isYearly ? "/year" : "/month"}
                    </p>

                    <div className="tl-payment-options">
                      <button
                        className="tl-payment-btn"
                        onClick={() => setSelectedMethod("Credit / Debit Card")}
                      >
                        <span>💳</span> Credit / Debit Card
                      </button>
                      <button
                        className="tl-payment-btn"
                        onClick={() => setSelectedMethod("Apple Pay")}
                      >
                        <span></span> Apple Pay
                      </button>
                      <button
                        className="tl-payment-btn"
                        onClick={() => setSelectedMethod("PayPal")}
                      >
                        <span>🅿️</span> PayPal
                      </button>
                    </div>

                    <div className="tl-secure-badge">
                      🔒 Secure 256-bit SSL Encrypted
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
