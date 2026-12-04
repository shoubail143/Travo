"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function UpdatePasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleForgotPassword = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      // Update this route to redirect to an authenticated route. The user already has an active session.
      router.push("/protected");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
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
        className={cn("w-full max-w-md mx-auto flex flex-col gap-6", className)}
        {...props}
      />
      <Card className="bg-[#0f172a]/90 backdrop-blur-xl border-slate-700/50 shadow-2xl relative overflow-hidden">
        <CardHeader className="relative z-10 flex flex-col items-center text-center pb-2">
          <CardTitle className="text-2xl font-bold text-white tracking-tight">
            Reset Your Password
          </CardTitle>
          <CardDescription className="text-slate-400">
            Please enter your new password below.
          </CardDescription>
        </CardHeader>
        <CardContent className="relative z-10 pt-4">
          <form onSubmit={handleForgotPassword}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="password">New password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="New password"
                  className="bg-[#020617] border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:border-transparent transition-all h-11"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Label htmlFor="password">Confirm password</Label>
                <Input
                  id="password"
                  type="password"
                  className="bg-[#020617] border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:border-transparent transition-all h-11"
                  placeholder="Confirm password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
              <Button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all active:scale-[0.98] mt-2 !border-none"
                disabled={isLoading}
              >
                {isLoading ? "Saving..." : "Save new password"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
