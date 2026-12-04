import Destinations from "@/components/Destinations";
import GlobeSection from "@/components/Globe-section";
import HowItWorks from "@/components/How-it-works";
import Pricing from "@/components/Pricing";

export const metadata = {
  title: "Travo",
  description: "Travo-aplanner. Turn travel dreams into detailed itineraries.",
};

export default function LandingPage() {
  return (
    <main className="tl-page">
      {/* ===== 3D BACKGROUND SCENE ===== */}
      <div className="tl-scene" aria-hidden="true">
        <div className="tl-sky" />
        <div className="tl-stars" />
        <div className="tl-aurora tl-aurora-1" />
        <div className="tl-aurora tl-aurora-2" />
        <div className="tl-sun" />

        {/* Parallax clouds */}
        <div className="tl-cloud tl-cloud-1" />
        <div className="tl-cloud tl-cloud-2" />
        <div className="tl-cloud tl-cloud-3" />
        <div className="tl-cloud tl-cloud-4" />

        {/* Airplane + contrail */}
        <div className="tl-plane-wrap">
          <div className="tl-contrail" />
          <svg
            className="tl-plane"
            viewBox="0 0 220 120"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="tlBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="#ffffff" />
                <stop offset="1" stopColor="#dbeafe" />
              </linearGradient>
              <linearGradient id="tlWing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#c7d2fe" />
                <stop offset="1" stopColor="#818cf8" />
              </linearGradient>
            </defs>

            {/* back wing */}
            <path
              d="M92 62 L64 20 L82 20 L112 60 Z"
              fill="url(#tlWing)"
              opacity="0.95"
            />
            {/* tail fin */}
            <path d="M30 58 L18 28 L32 28 L48 58 Z" fill="url(#tlWing)" />
            {/* fuselage */}
            <path
              d="M26 60 C 70 51 150 49 205 58 L 216 61 L 205 64 C 150 73 70 71 26 60 Z"
              fill="url(#tlBody)"
            />
            {/* nose highlight */}
            <circle cx="203" cy="60.5" r="3" fill="#ffffff" opacity="0.9" />
            {/* windows */}
            <circle cx="182" cy="59.5" r="2.4" fill="#312e81" />
            <circle cx="172" cy="59.8" r="2" fill="#312e81" />
            <circle cx="163" cy="60.1" r="2" fill="#312e81" />
            {/* engine */}
            <ellipse
              cx="104"
              cy="62"
              rx="14"
              ry="4.5"
              fill="#6366f1"
              opacity="0.9"
            />
            <ellipse
              cx="104"
              cy="61"
              rx="14"
              ry="2"
              fill="#a5b4fc"
              opacity="0.7"
            />
          </svg>
        </div>
      </div>

      {/* ===== FLOATING NAVBAR ===== */}
      <div className="tl-nav-wrapper">
        <nav className="tl-nav">
          <div className="tl-logo">Travo</div>
          <div className="tl-nav-links">
            <a href="#destinations" className="tl-link">
              Destinations
            </a>
            <a href="#how-it-works" className="tl-link">
              How it works
            </a>
            <a href="#pricing" className="tl-link">
              Pricing
            </a>
          </div>
          <div className="tl-nav-cta">
            <a
              href="/auth/login"
              className="tl-btn-ghost"
              style={{ textDecoration: "none", display: "inline-block" }}
            >
              Sign in
            </a>
            <a
              href="/auth/sign-up"
              className="tl-btn-primary"
              style={{ textDecoration: "none", display: "inline-block" }}
            >
              Get started
            </a>
          </div>{" "}
        </nav>
      </div>

      {/* ===== HERO ===== */}
      <section className="tl-hero">
        <h1 className="tl-title">
          Where will you <span className="tl-accent">wander</span> next?
        </h1>

        <p className="tl-subtitle">
          Turn your travel dreams into beautifully detailed itineraries in
          seconds. Discover places, plan days, and share the journey — all in
          one place.
        </p>

        <div className="tl-cta-row">
          <a
            href="#contact"
            className="tl-btn-primary tl-btn-lg"
            style={{
              display: "inline-block",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            Need flexibility
          </a>
          <a
            href="#destinations"
            className="tl-btn-ghost tl-btn-lg"
            style={{
              display: "inline-block",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            Explore destinations →
          </a>
        </div>

        <div className="tl-cards">
          <div className="tl-card">
            <span>
              <img className="w-15 h-15" src="/world.png" />
            </span>
            <div>
              <strong>120+</strong>
              <small>Countries</small>
            </div>
          </div>

          <div className="tl-card">
            <span>
              <img className="w-15 h-15" src="/plan.png" />
            </span>
            <div>
              <strong>50k+</strong>
              <small>Trips planned</small>
            </div>
          </div>
          <div className="tl-card">
            <span>
              <img className="w-14 h-14" src="/starrr.png" />
            </span>
            <div>
              <strong>4.9</strong>
              <small>Traveler rating</small>
            </div>
          </div>
        </div>
      </section>

      <div className="tl-scroll">Scroll to explore ↓</div>
      <Destinations />
      <HowItWorks />
      <Pricing />
      <GlobeSection />
    </main>
  );
}
