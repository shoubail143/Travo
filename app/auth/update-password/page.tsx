import { UpdatePasswordForm } from "@/components/update-password-form";

export default function Page() {
  return (
    // 1. Base background: Deep space navy
    <div className="relative min-h-svh w-full flex items-center justify-center bg-[#020617] overflow-hidden p-6 md:p-10">
      {/* ================= ANIMATED BACKGROUND ================= */}

      {/* Indigo Orb */}
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-indigo-600/30 rounded-full blur-[120px] animate-[pulse_6s_ease-in-out_infinite]" />

      {/* Pink Orb */}
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] bg-pink-600/20 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite_1s]" />

      {/* Cyan Orb */}
      <div className="absolute top-[20%] right-[20%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-cyan-500/20 rounded-full blur-[100px] animate-[pulse_10s_ease-in-out_infinite_2s]" />

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none" />

      {/* Floating Glowing Particles (Matching the other pages) */}
      <div className="absolute top-[25%] left-[25%] w-2 h-2 bg-indigo-400 rounded-full shadow-[0_0_15px_4px_rgba(129,140,248,0.8)] blur-[1px] animate-[float-random-1_15s_ease-in-out_infinite]" />
      <div
        className="absolute bottom-[30%] right-[20%] w-2.5 h-2.5 bg-pink-400 rounded-full shadow-[0_0_20px_5px_rgba(244,114,182,0.7)] blur-[1.5px] animate-[float-random-2_18s_ease-in-out_infinite]"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-[40%] right-[30%] w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_12px_3px_rgba(34,211,238,0.8)] animate-[float-random-1_20s_ease-in-out_infinite]"
        style={{ animationDelay: "5s" }}
      />

      {/* ================= FORM CONTAINER ================= */}

      {/* 2. Relative z-10 ensures the form sits on top of all the glowing background elements */}
      <div className="relative z-10 w-full max-w-md">
        <UpdatePasswordForm />
      </div>
    </div>
  );
}
