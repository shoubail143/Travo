"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call (Replace with Supabase auth.resetPasswordForEmail later)
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    // Outer wrapper with the dark theme and background glows
    <div className="relative min-h-svh w-full flex items-center justify-center bg-transparent p-6">
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-indigo-600/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] bg-pink-600/20 rounded-full blur-[120px]" />
      <div className="relative z-10 w-full max-w-md">
        <Card className="relative overflow-hidden bg-[#0f172a]/80 backdrop-blur-xl border-slate-700/50 shadow-2xl">
          {/* ================= STATE 1: THE INPUT FORM ================= */}
          {!isSubmitted ? (
            <>
              <CardHeader className="relative z-10 flex flex-col items-center text-center pb-4 pt-6">
                <div className="w-14 h-14 bg-slate-800/50 border border-slate-700 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <Mail className="w-7 h-7 text-indigo-400" />
                </div>
                <CardTitle className="text-2xl font-bold text-white tracking-tight">
                  Forgot Password?
                </CardTitle>
                <CardDescription className="text-slate-400 mt-2">
                  Enter your email address and we'll send you a link to reset
                  your password.
                </CardDescription>
              </CardHeader>

              <CardContent className="relative z-10 pt-2 pb-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email" className="text-slate-300">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-[#050814]/80 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:border-transparent transition-all h-11"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all active:scale-[0.98] mt-2 !border-none"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Reset Link"
                    )}
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <Link
                    href="/auth/login"
                    className="inline-flex items-center text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                  </Link>
                </div>
              </CardContent>
            </>
          ) : (
            /* ================= STATE 2: THE SUCCESS SCREEN ================= */
            <>
              <CardHeader className="relative z-10 flex flex-col items-center text-center pb-4 pt-6">
                <div className="relative mb-5 flex items-center justify-center">
                  <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-40 rounded-full animate-pulse" />
                  <div className="relative w-16 h-16 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Mail
                      className="w-8 h-8 text-white animate-bounce"
                      style={{ animationDuration: "3s" }}
                    />
                  </div>
                </div>
                <CardTitle className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-pink-300 tracking-tight mb-2">
                  Check Your Email
                </CardTitle>
                <CardDescription className="text-sm font-medium text-indigo-200/80 tracking-widest uppercase mt-1">
                  Instructions Sent
                </CardDescription>
              </CardHeader>

              <CardContent className="relative z-10 pt-2 pb-6">
                <div className="bg-[#050814]/80 border border-slate-700/50 rounded-2xl p-5 text-center shadow-inner relative overflow-hidden mb-6">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
                  <p className="text-sm text-slate-300 leading-relaxed">
                    We sent a password reset link to{" "}
                    <span className="font-bold text-white">{email}</span>.
                    <br />
                    <br />
                    <span className="text-xs text-slate-500">
                      Don't see it? Check your spam folder.
                    </span>
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <Link href="/auth/update-password" className="w-full">
                    <Button className="w-full h-11 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all active:scale-[0.98] !border-none">
                      I have my reset code
                    </Button>
                  </Link>
                  <Link href="/auth/login" className="w-full">
                    <Button
                      variant="outline"
                      className="w-full h-11 bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl transition-all"
                    >
                      Back to Login
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
