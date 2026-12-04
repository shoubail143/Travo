"use client";

import React, { useState } from "react";
import Contact from "./Contact";

export default function HowItWorks() {
  // Calculator State
  const [distance, setDistance] = useState<number>(15);
  const [mode, setMode] = useState<"road" | "air">("road");
  const [isManual, setIsManual] = useState<boolean>(false);

  // Handle slider change
  const handleDistanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setDistance(val);
    setIsManual(false); // Reset manual override when slider moves

    // Auto-select mode based on distance
    if (val <= 20) {
      setMode("road");
    } else {
      setMode("air");
    }
  };

  // Handle manual mode selection
  const handleModeSelect = (selectedMode: "road" | "air") => {
    setMode(selectedMode);
    setIsManual(true);
  };

  return (
    <section id="how-it-works" className="tl-how-section">
      <div className="tl-how-glow" aria-hidden="true" />

      <div className="tl-how-header">
        <h2 className="tl-how-title">How It Works</h2>
        <p className="tl-how-subtitle">
          Plan your perfect journey in three simple steps. We'll handle the
          rest.
        </p>
      </div>

      {/* ===== 3 STEPS ===== */}
      <div className="tl-steps-grid">
        {/* Step 1 */}
        <div className="tl-step-card">
          <div className="tl-step-number">01</div>
          <div className="tl-step-icon">📍</div>
          <h3 className="tl-step-title">Start Planning</h3>
          <p className="tl-step-desc">
            Enter your destination and travel dates to begin crafting your
            itinerary.
          </p>
        </div>

        {/* Step 2 */}
        <div className="tl-step-card">
          <div className="tl-step-number">02</div>
          <div className="tl-step-icon">🏨</div>
          <h3 className="tl-step-title">Find Accommodation</h3>
          <p className="tl-step-desc">
            Browse and book the perfect stay, from cozy hostels to luxury
            resorts.
          </p>
        </div>

        {/* Step 3 */}
        <div className="tl-step-card">
          <div className="tl-step-number">03</div>
          <div className="tl-step-icon">🎫</div>
          <h3 className="tl-step-title">Book Your Transport</h3>
          <p className="tl-step-desc">
            Secure your flights, trains, or rental cars seamlessly in one place.
          </p>
        </div>
      </div>

      {/* ===== INTERACTIVE TRAVEL CALCULATOR ===== */}
      <div className="tl-calc-wrapper">
        <div className="tl-calc-header">
          <h3 className="tl-calc-title">Smart Transport Selector</h3>
          <p className="tl-calc-desc">
            Slide to set the distance. We'll recommend the best way to travel.
          </p>
        </div>

        <div className="tl-calc-slider-wrap">
          <div className="tl-calc-slider-labels">
            <span>1 km</span>
            <span className="tl-calc-current">{distance} km</span>
            <span>100+ km</span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={distance}
            onChange={handleDistanceChange}
            className="tl-calc-slider"
          />
        </div>

        <div className="tl-calc-modes">
          {/* Road Option */}
          <div
            className={`tl-mode-card ${mode === "road" ? "active" : ""}`}
            onClick={() => handleModeSelect("road")}
          >
            <div className="tl-mode-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <div className="tl-mode-info">
              <h4>By Road</h4>
              <p>Scenic routes & short trips</p>
            </div>
            {mode === "road" && <div className="tl-mode-check">✓</div>}
          </div>

          {/* Air Option */}
          <div
            className={`tl-mode-card ${mode === "air" ? "active" : ""}`}
            onClick={() => handleModeSelect("air")}
          >
            <div className="tl-mode-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
              </svg>
            </div>
            <div className="tl-mode-info">
              <h4>By Air</h4>
              <p>Fast & long distance</p>
            </div>
            {mode === "air" && <div className="tl-mode-check">✓</div>}
          </div>
        </div>

        {/* Result Message */}
        <div className="tl-calc-result">
          {isManual ? (
            <p className="tl-manual-msg">
              ✨ Custom choice selected (Time-saving priority)
            </p>
          ) : (
            <p className="tl-auto-msg">
              {distance <= 20
                ? "🚗 Under 20km, we recommend driving for maximum flexibility."
                : "✈️ Over 20km, flying will save you hours of travel time."}
            </p>
          )}
        </div>
      </div>
      <Contact />
    </section>
  );
}
