"use client";

import { useState, useEffect } from "react";
import {
  X,
  Calendar,
  Users,
  Plane,
  Hotel,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  MapPin,
  AlertCircle,
} from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripName: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  tripName,
}: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // NEW: State to track validation errors
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    guests: 2,
    accommodation: "Standard",
    includeFlights: false,
  });

  // Reset state on close & lock background scroll
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setIsSuccess(false);
        setIsSubmitting(false);
        setError(null);
      }, 300);
    } else {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // NEW: Validation Logic
  const handleNext = () => {
    setError(null); // Clear previous errors

    if (step === 1) {
      if (!formData.startDate || !formData.endDate) {
        setError("Please select both a start and end date.");
        return;
      }

      // Check if start date is AFTER end date
      if (new Date(formData.startDate) > new Date(formData.endDate)) {
        setError("Your end date cannot be before your start date.");
        return;
      }
    }

    // If validation passes, go to next step
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setError(null);
    setStep((prev) => prev - 1);
  };

  const handleBooking = () => {
    if (!formData.startDate || !formData.endDate) {
      setError("Missing required dates.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  // Price Calculations
  const basePrice = 1200;
  const accommodationMultiplier =
    formData.accommodation === "Luxury"
      ? 2.5
      : formData.accommodation === "Budget"
        ? 0.7
        : 1;
  const flightCost = formData.includeFlights ? 400 * formData.guests : 0;
  const totalPrice =
    basePrice * accommodationMultiplier * formData.guests + flightCost;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#020617]/90 backdrop-blur-md transition-all duration-300 animate-in fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-[420px] bg-[#0f172a] border border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 shrink-0 bg-[#0f172a] z-10 gap-4">
          <div className="flex flex-col flex-1 min-w-0">
            <h2 className="text-lg font-bold text-white tracking-wide">
              Book Your Trip
            </h2>
            <p className="text-xs text-indigo-400 font-medium flex items-center gap-1 truncate mt-0.5">
              <MapPin className="w-3 h-3" /> {tripName}
            </p>
          </div>

          <button
            onClick={onClose}
            style={{
              width: "32px",
              height: "32px",
              minWidth: "32px",
              flexShrink: 0,
            }}
            className="flex items-center justify-center text-slate-400 bg-slate-800 hover:bg-red-500/20 hover:text-red-400 rounded-full transition-all duration-200 active:scale-90 !border-none !outline-none"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-5 flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative z-10">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-8 text-center animate-in zoom-in-90 fade-in duration-500">
              <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 text-green-400 rounded-full flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(34,197,94,0.2)] animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Booking Confirmed!
              </h3>
              <p className="text-sm text-slate-400 mb-6 px-4">
                Your trip to {tripName} is locked in.
              </p>
              <button
                onClick={onClose}
                className="px-8 py-3 bg-white text-[#0f172a] font-bold text-sm rounded-full hover:bg-slate-200 transition-colors active:scale-95 !border-none"
              >
                Done
              </button>
            </div>
          ) : (
            <div
              key={step}
              className="animate-in slide-in-from-right-8 fade-in duration-300"
            >
              {/* STEP 1: Dates & Guests */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 group">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-indigo-400 transition-colors">
                        <Calendar className="w-3.5 h-3.5" /> Start
                      </label>
                      <input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            startDate: e.target.value,
                          });
                          setError(null); // Clear error when user types
                        }}
                        className={`w-full bg-[#020617] border ${error && !formData.startDate ? "border-red-500" : "border-slate-700"} text-sm text-white rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:outline-none transition-all shadow-inner`}
                      />
                    </div>
                    <div className="space-y-1.5 group">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 group-focus-within:text-indigo-400 transition-colors">
                        <Calendar className="w-3.5 h-3.5" /> End
                      </label>
                      <input
                        type="date"
                        value={formData.endDate}
                        min={formData.startDate} // Prevents picking an end date before start date!
                        onChange={(e) => {
                          setFormData({ ...formData, endDate: e.target.value });
                          setError(null);
                        }}
                        className={`w-full bg-[#020617] border ${error && !formData.endDate ? "border-red-500" : "border-slate-700"} text-sm text-white rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:outline-none transition-all shadow-inner`}
                      />
                    </div>
                  </div>

                  {/* ERROR MESSAGE DISPLAY */}
                  {error && (
                    <div className="flex items-center gap-2 text-red-400 bg-red-500/10 p-2.5 rounded-lg border border-red-500/20 animate-in slide-in-from-top-2 fade-in">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-medium">{error}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Guests
                    </label>
                    <div className="flex items-center justify-between bg-[#020617] border border-slate-700 rounded-xl p-1.5 shadow-inner">
                      <button
                        onClick={() =>
                          setFormData({
                            ...formData,
                            guests: Math.max(1, formData.guests - 1),
                          })
                        }
                        style={{
                          width: "40px",
                          height: "40px",
                          minWidth: "40px",
                          flexShrink: 0,
                        }}
                        className="flex items-center justify-center rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-all active:scale-90 font-bold !border-none"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center text-white font-semibold text-sm">
                        {formData.guests}{" "}
                        {formData.guests === 1 ? "Adult" : "Adults"}
                      </span>
                      <button
                        onClick={() =>
                          setFormData({
                            ...formData,
                            guests: formData.guests + 1,
                          })
                        }
                        style={{
                          width: "40px",
                          height: "40px",
                          minWidth: "40px",
                          flexShrink: 0,
                        }}
                        className="flex items-center justify-center rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-all active:scale-90 font-bold !border-none"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Preferences */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Hotel className="w-3.5 h-3.5" /> Accommodation
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Budget", "Standard", "Luxury"].map((type) => (
                        <button
                          key={type}
                          onClick={() =>
                            setFormData({ ...formData, accommodation: type })
                          }
                          className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all duration-200 active:scale-95 !border-none ${
                            formData.accommodation === type
                              ? "bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                              : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Plane className="w-3.5 h-3.5" /> Add Flights
                    </label>
                    <label className="flex items-center justify-between p-3 bg-[#020617] border border-slate-700 rounded-xl cursor-pointer hover:border-slate-500 transition-all shadow-inner">
                      <span className="text-xs text-slate-300">
                        Include flights (+$400/person)
                      </span>
                      <input
                        type="checkbox"
                        checked={formData.includeFlights}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            includeFlights: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-indigo-500 rounded cursor-pointer"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 3: Summary */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Dates</span>
                      <span className="text-white font-medium">
                        {formData.startDate} to {formData.endDate}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Guests</span>
                      <span className="text-white font-medium">
                        {formData.guests} Adults
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Flights</span>
                      <span className="text-white font-medium">
                        {formData.includeFlights ? "Included" : "Not included"}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-xl">
                    <span className="text-indigo-200 font-medium text-sm">
                      Total Estimated
                    </span>
                    <span className="text-2xl font-extrabold text-white">
                      ${totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer / Actions */}
        {!isSuccess && (
          <div className="p-4 border-t border-slate-800 bg-[#0f172a] flex justify-between items-center shrink-0 z-10">
            <div>
              {step > 1 ? (
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all active:scale-95 !border-none !outline-none"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}
            </div>

            <div>
              {step < 3 ? (
                <button
                  onClick={handleNext}
                  style={{ width: "auto", flexShrink: 0 }}
                  className="flex items-center gap-1 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs rounded-full font-bold transition-all active:scale-95 !border-none !outline-none"
                >
                  Next Step <ChevronRight className="w-3 h-3" />
                </button>
              ) : (
                <button
                  onClick={handleBooking}
                  disabled={isSubmitting}
                  style={{ width: "auto", flexShrink: 0 }}
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white text-xs rounded-full font-bold shadow-lg shadow-indigo-500/25 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2 !border-none !outline-none ring-0"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Confirm & Pay"
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
