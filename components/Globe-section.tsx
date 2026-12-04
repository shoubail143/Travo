"use client";

import GlobeView from "@/components/globe-view";

export default function GlobeSection() {
  const cities = [
    { lat: 40.7128, lng: -74.006, size: 0.1, color: "#ec4899" }, // New York
    { lat: 51.5074, lng: -0.1278, size: 0.1, color: "#818cf8" }, // London
    { lat: 48.8566, lng: 2.3522, size: 0.1, color: "#ec4899" }, // Paris
    { lat: 25.2048, lng: 55.2708, size: 0.1, color: "#818cf8" }, // Dubai
    { lat: 35.6762, lng: 139.6503, size: 0.1, color: "#ec4899" }, // Tokyo
    { lat: -33.8688, lng: 151.2093, size: 0.1, color: "#818cf8" }, // Sydney
    { lat: -33.9249, lng: 18.4241, size: 0.1, color: "#ec4899" }, // Cape Town
    { lat: -22.9068, lng: -43.1729, size: 0.1, color: "#818cf8" }, // Rio de Janeiro
  ];

  const flights = [
    // Original routes
    { startLat: 40.7128, startLng: -74.006, endLat: 51.5074, endLng: -0.1278 }, // NY to London
    { startLat: 51.5074, startLng: -0.1278, endLat: 35.6762, endLng: 139.6503 }, // London to Tokyo
    {
      startLat: 35.6762,
      startLng: 139.6503,
      endLat: -33.8688,
      endLng: 151.2093,
    }, // Tokyo to Sydney

    // New routes to create a web
    {
      startLat: -33.8688,
      startLng: 151.2093,
      endLat: -33.9249,
      endLng: 18.4241,
    }, // Sydney to Cape Town
    {
      startLat: -33.9249,
      startLng: 18.4241,
      endLat: -22.9068,
      endLng: -43.1729,
    }, // Cape Town to Rio
    {
      startLat: -22.9068,
      startLng: -43.1729,
      endLat: 40.7128,
      endLng: -74.006,
    }, // Rio to NY
    { startLat: 48.8566, startLng: 2.3522, endLat: 40.7128, endLng: -74.006 }, // Paris to NY
    { startLat: 51.5074, startLng: -0.1278, endLat: 25.2048, endLng: 55.2708 }, // London to Dubai
  ];

  return (
    // 1. GRADIENT BACKGROUND: Fades from indigo (top) to black (bottom)
    // 2. PT CHANGED: Reduced padding from pt-20 to pt-8 (mobile) and pt-12 (desktop) to push text up
    <section className="relative w-full h-[70vh] md:h-[85vh] bg-gradient-to-b from-[#0f172a] via-[#050814] to-[#020617] overflow-hidden flex flex-col items-center pt-8 md:pt-12 select-none">
      {/* Text Overlay - Now sitting much higher */}
      <div className="relative z-30 text-center px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Ready to see the world?
        </h2>
        <p className="text-slate-300 text-lg">
          Join thousands of travelers planning their next adventure.
        </p>
        <h3 className="inline-flex items-center justify-center px-4 py-1.5 mt-2 rounded-full border border-indigo-500/50 bg-indigo-500/10 text-indigo-300 font-bold uppercase tracking-widest text-xs shadow-[0_0_15px_rgba(99,102,241,0.3)] animate-pulse -rotate-2">
          Roll to ROLL!
        </h3>
      </div>

      {/* The Globe Container */}
      {/* Adjusted height slightly so it doesn't overlap the text now that the text is higher */}
      <div className="absolute bottom-0 w-full max-w-4xl h-[45vh] md:h-[60vh] z-10 opacity-90 cursor-grab active:cursor-grabbing">
        <GlobeView
          className="w-full h-full"
          pointsData={cities}
          arcsData={flights}
        />
      </div>
    </section>
  );
}
