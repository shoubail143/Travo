"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useRef } from "react";
import type { ComponentType } from "react";

const Globe = dynamic(
  () => import("react-globe.gl").then((mod) => mod.default),
  { ssr: false },
) as ComponentType<any>;

interface GlobeViewProps {
  className?: string;
  pointsData?: any[];
  arcsData?: any[];
}

export default function GlobeView({
  className = "",
  pointsData = [],
  arcsData = [],
}: GlobeViewProps) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setMounted(true);
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      {mounted && dimensions.width > 0 && (
        <Globe
          width={dimensions.width}
          height={dimensions.height}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundColor="rgba(0,0,0,0)" // Important for transparency
          pointsData={pointsData}
          pointAltitude={0.05}
          // Add these two lines inside the <Globe /> component
          autoRotate={true}
          autoRotateSpeed={0.5}
          pointColor={() => "#818cf8"}
          pointRadius={0.5}
          arcsData={arcsData}
          arcColor={() => ["#818cf8", "#ec4899"]}
          arcDashLength={0.4}
          arcDashGap={0.2}
          arcDashAnimateTime={2000}
          animateIn={true}
        />
      )}
    </div>
  );
}
