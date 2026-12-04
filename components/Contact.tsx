"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    // 👇 CHANGED TO bg-transparent 👇
    <section className="relative py-20 md:py-32 bg-transparent overflow-hidden selection:bg-pink-500/30">
      {/* Ambient Background Glows */}
      <div
        className="absolute top-0 right-0 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse"
        style={{ animationDuration: "8s" }}
      />
      <div
        className="absolute bottom-0 left-0 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-pink-600/10 blur-[100px] rounded-full pointer-events-none animate-pulse"
        style={{ animationDuration: "10s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT SIDE: Text & Info */}
          <div className="space-y-10">
            <div>
              <div className="inline-block px-3 py-1 mb-4 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold tracking-widest uppercase">
                Get in touch
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                Let's plan your next <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  adventure
                </span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-lg">
                Have a question about a destination, need help with a booking,
                or just want to say hi? Drop a message below and I'll get back
                to you.
              </p>
            </div>

            <div className="space-y-4">
              {/* Email Info Card */}
              <div className="group flex items-center gap-4 p-4 rounded-2xl bg-[#0f172a]/50 border border-slate-800/80 hover:bg-[#0f172a] transition-all duration-500 [transform:perspective(1000px)_rotateY(0deg)] hover:[transform:perspective(1000px)_rotateY(-5deg)_translateZ(20px)] hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] cursor-pointer">
                <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 animate-[float_3s_ease-in-out_infinite]">
                  <Mail className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-0.5">
                    Email me at
                  </p>
                  <p className="text-white text-sm font-light md:text-base break-all">
                    shoubailakhtar143@gmail.com
                  </p>
                </div>
              </div>

              {/* Phone Info Card */}
              <div className="group flex items-center gap-4 p-4 rounded-2xl bg-[#0f172a]/50 border border-slate-800/80 hover:bg-[#0f172a] transition-all duration-500 [transform:perspective(1000px)_rotateY(0deg)] hover:[transform:perspective(1000px)_rotateY(-5deg)_translateZ(20px)] hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)] cursor-pointer">
                <div className="w-12 h-12 bg-pink-500/10 border border-pink-500/20 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 animate-[float_3.5s_ease-in-out_infinite]">
                  <Phone className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-0.5">
                    Call me at
                  </p>
                  <p className="text-white font-light text-sm md:text-base">
                    +92 340 8868220
                  </p>
                </div>
              </div>

              {/* Location Card */}
              <div className="group flex items-center gap-4 p-4 rounded-2xl bg-[#0f172a]/50 border border-slate-800/80 hover:bg-[#0f172a] transition-all duration-500 [transform:perspective(1000px)_rotateY(0deg)] hover:[transform:perspective(1000px)_rotateY(-5deg)_translateZ(20px)] hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] cursor-pointer">
                <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 animate-[float_4s_ease-in-out_infinite]">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-0.5">
                    Based in
                  </p>
                  <p className="text-white font-extralight text-sm md:text-base">
                    Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: The Form */}
          <div className="[transform:perspective(1000px)_rotateX(0deg)_rotateY(0deg)] hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_translateZ(10px)] transition-transform duration-500">
            <Card className="bg-[#0f172a]/80 backdrop-blur-xl border-slate-700/50 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />

              {isSubmitted ? (
                <CardContent className="flex flex-col items-center justify-center py-20 px-6 text-center animate-in zoom-in-95 fade-in duration-500">
                  <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 text-green-400 rounded-full flex items-center justify-center mb-6 animate-bounce shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-slate-400">
                    Thanks for reaching out. I'll get back to you shortly.
                  </p>
                  <Button
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="mt-8 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    Send another message
                  </Button>
                </CardContent>
              ) : (
                <>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-2xl font-bold text-white">
                      Send a Message
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      Fill out the form below and I'll be in touch.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-slate-300">
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          required
                          className="bg-[#020617] border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:border-transparent transition-all h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-slate-300">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          required
                          className="bg-[#020617] border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:border-transparent transition-all h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-slate-300">
                          Message
                        </Label>
                        <textarea
                          id="message"
                          rows={4}
                          required
                          className="w-full bg-[#020617] border border-slate-700 text-white placeholder:text-slate-500 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:outline-none transition-all resize-none shadow-inner"
                          placeholder="How can I help you?"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-12 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white font-bold text-base rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-300 active:scale-[0.98] mt-2 !border-none"
                      >
                        {isLoading ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message <Send className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
