import { LoginForm } from "@/components/login-form";
import { SignUpForm } from "@/components/sign-up-form";

export default function Page() {
  return (
    <div className="relative min-h-svh w-full flex items-center justify-center bg-[#050814] overflow-hidden p-6 md:p-10">
      {/* ================= ANIMATED BACKGROUND ELEMENTS ================= */}

      {/* Orb 1: Indigo/Purple - Slowly pulses and rotates */}
      <div
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDuration: "8s" }}
      />

      {/* Orb 2: Pink - Pulsing on the opposite side */}
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-pink-500/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDuration: "10s", animationDelay: "2s" }}
      />

      {/* Orb 3: Cyan - Adds a nice color mix in the center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse"
        style={{ animationDuration: "12s" }}
      />

      {/* Subtle Grid Overlay (Looks like a map/radar) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* ================= FLOATING GLOWING PARTICLES ================= */}

      {/* Particle 1 - Indigo Glow */}
      <div className="absolute top-[20%] left-[20%] w-2 h-2 bg-indigo-400 rounded-full shadow-[0_0_15px_4px_rgba(129,140,248,0.8)] blur-[1px] animate-[float-random-1_15s_ease-in-out_infinite]" />

      {/* Particle 2 - Pink Glow */}
      <div
        className="absolute top-[60%] right-[25%] w-2.5 h-2.5 bg-pink-400 rounded-full shadow-[0_0_20px_5px_rgba(244,114,182,0.7)] blur-[1.5px] animate-[float-random-2_18s_ease-in-out_infinite]"
        style={{ animationDelay: "2s" }}
      />

      {/* Particle 3 - Cyan Glow */}
      <div
        className="absolute bottom-[20%] left-[35%] w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_12px_3px_rgba(34,211,238,0.8)] animate-[float-random-1_20s_ease-in-out_infinite]"
        style={{ animationDelay: "5s" }}
      />

      {/* Particle 4 - Pure White Star (Twinkling + Floating) */}
      <div
        className="absolute top-[30%] right-[30%] w-1 h-1 bg-white rounded-full shadow-[0_0_10px_3px_rgba(255,255,255,0.9)] animate-[float-random-2_12s_ease-in-out_infinite,twinkle_4s_ease-in-out_infinite]"
        style={{ animationDelay: "1s" }}
      />

      {/* Particle 5 - Purple Deep Glow */}
      <div
        className="absolute bottom-[40%] left-[15%] w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_25px_6px_rgba(168,85,247,0.6)] blur-[2px] animate-[float-random-1_25s_ease-in-out_infinite]"
        style={{ animationDelay: "8s" }}
      />

      {/* ================= FORM CONTAINER ================= */}

      {/* Notice we removed the bg-gradient from this inner div so the SignUpForm card pops */}
      <div className="relative z-10 w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
}
