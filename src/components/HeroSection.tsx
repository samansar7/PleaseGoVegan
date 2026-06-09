import React, { useState } from "react";
import { Play, ArrowRight, ShieldCheck, HelpCircle, X, Sparkles, CheckCircle2 } from "lucide-react";

interface HeroSectionProps {
  onChallengeSignup: (email: string, name?: string) => void;
}

export default function HeroSection({ onChallengeSignup }: HeroSectionProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please key in your email address.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please standardise with a correct email syntax (e.g. name@example.com).");
      return;
    }

    // Call callback and transition states
    onChallengeSignup(email, name);
    setIsSubmitted(true);
    setEmail("");
    setName("");
  };

  return (
    <div className="relative overflow-hidden bg-cream pt-8 pb-16 md:py-20 lg:py-24" id="hero-section">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-emerald-deep/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-96 w-96 rounded-full bg-terracotta/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Left Column: Direct Agency & High-Impact Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-emerald-deep/10 px-4 py-1.5 text-xs font-semibold text-emerald-deep mb-6">
              <Sparkles className="h-3 ml-1 text-emerald-deep" />
              <span>Join 64,812 people taking action this month</span>
            </div>

            {/* Main Compassionate Title */}
            <h1 className="text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl md:text-6xl font-sans leading-tight">
              Your daily choices have <span className="text-emerald-deep">real power</span> to protect.
            </h1>
            
            <p className="mt-4 text-lg text-charcoal-muted max-w-xl font-body leading-relaxed">
              Transitioning to a plant-based diet is the single most effective action you can take to alleviate animal suffering, slash carbon footprint, and restore vitality. No judgement—just friendly support and reliable blueprints.
            </p>

            {/* Interactive Forms Container */}
            <div className="mt-8 max-w-xl">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-3 bg-cream-card p-6 rounded-2xl shadow-xl shadow-charcoal/5 border border-emerald-deep/10 relative transition-all duration-300 hover:shadow-2xl">
                  <h3 className="text-md font-bold text-charcoal flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-terracotta animate-pulse" />
                    Start Your Free 30-Day Vegan Challenge
                  </h3>
                  <p className="text-xs text-charcoal-muted pb-1">
                    Get custom daily meal plans, swap charts, and premium nutritional guides delivered free to your inbox.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hero-name" className="sr-only">First Name</label>
                      <input
                        id="hero-name"
                        type="text"
                        placeholder="Your First Name (Optional)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-cream/30 px-4 py-3 text-sm text-charcoal placeholder-gray-400 focus:border-emerald-deep focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-deep transition-all font-body"
                      />
                    </div>
                    <div>
                      <label htmlFor="hero-email" className="sr-only">Email address</label>
                      <input
                        id="hero-email"
                        type="email"
                        placeholder="Your Best Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full rounded-lg border bg-cream/30 px-4 py-3 text-sm text-charcoal placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-deep transition-all font-body ${
                          error ? "border-terracotta ring-1 ring-terracotta" : "border-gray-200 focus:border-emerald-deep"
                        }`}
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs text-terracotta font-medium mt-1">{error}</p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center">
                    <button
                      id="hero-submit-btn"
                      type="submit"
                      className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-emerald-deep hover:bg-emerald-deep-hover text-white px-6 py-3 rounded-lg font-bold text-sm tracking-wide shadow-md transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-deep focus:ring-offset-2 active:scale-[0.98]"
                    >
                      <span>Yes, Save My Free Spot</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    
                    <button
                      id="hero-video-trigger"
                      type="button"
                      onClick={() => setIsVideoOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-charcoal-muted hover:text-emerald-deep bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-md transition-all border border-gray-100"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Watch 60s Video</span>
                    </button>
                  </div>

                  {/* Trust indicator */}
                  <div className="flex items-center gap-1.5 text-[11px] text-charcoal-muted pt-2 border-t border-gray-100">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-deep" />
                    <span>Instant delivery. No spam. Unsubscribe in single click. Welcome starter kit included.</span>
                  </div>
                </form>
              ) : (
                <div className="bg-emerald-deep text-white p-7 rounded-2xl shadow-xl shadow-emerald-deep/10 border border-emerald-deep relative overflow-hidden transition-all duration-500 animate-[fadeIn_0.5s_ease-out]">
                  {/* Background decoration */}
                  <div className="absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-emerald-deep-hover opacity-40 pointer-events-none" />
                  
                  <div className="flex items-start gap-4 relative z-10">
                    <div className="p-2 rounded-full bg-cream/15 self-start">
                      <CheckCircle2 className="h-6 w-6 text-cream" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold tracking-tight">You’re fully registered! 🎉</h4>
                      <p className="text-sm mt-1.5 opacity-90 leading-relaxed font-body">
                        {name ? `Welcome to the group, ${name}! ` : "Welcome to the group! "}
                        We have dispatched your immediate PDF <strong>&ldquo;Ultimate Vegan Starter Kit&rdquo;</strong> to your inbox. Look for our checklist with easy swaps!
                      </p>
                      <button 
                        id="reset-challenge-state-btn"
                        onClick={() => setIsSubmitted(false)}
                        className="mt-4 text-xs font-semibold text-cream underline opacity-80 hover:opacity-100"
                      >
                        Register another companion
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Visual Anchor & Media Container */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Image Frame Shadow background */}
              <div className="absolute inset-0 bg-emerald-deep/5 translate-x-3 translate-y-3 rounded-2xl -z-10" />
              
              {/* Main Image with decorative badge Overlay */}
              <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-xl aspect-16/11">
                <img
                  src="https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=600"
                  alt="A diverse group of healthy vibrant people enjoying a gorgeous fresh plant-based salad meal outdoors together"
                  className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glassmorphic Overlay for video trigger */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-white max-w-[70%]">
                      <p className="text-[11px] font-bold text-emerald-deep bg-cream/90 rounded px-2 py-0.5 inline-block mb-1">IMPACT FILM</p>
                      <h4 className="text-sm font-semibold tracking-tight">Why going vegan is our ultimate act of kindness.</h4>
                    </div>
                    <button
                      id="hero-video-card-play-btn"
                      onClick={() => setIsVideoOpen(true)}
                      className="h-12 w-12 rounded-full bg-terracotta hover:bg-terracotta-hover text-white flex items-center justify-center shadow-lg transform hover:scale-110 active:scale-95 transition-all text-sm animate-bounce"
                      aria-label="Play introductory film"
                    >
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Float Badge 1 (Animals) */}
              <div className="absolute -top-4 -left-4 bg-white p-3 rounded-lg shadow-md border border-gray-100 max-w-[170px] hidden sm:flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-[#fde8e8] text-terracotta flex items-center justify-center font-bold">🐷</div>
                <div>
                  <p className="text-[10px] text-charcoal-muted uppercase font-bold tracking-wider">Compassion</p>
                  <p className="text-xs font-bold text-charcoal">30+ Animals spared monthly per person</p>
                </div>
              </div>

              {/* Float Badge 2 (Climate) */}
              <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-lg shadow-md border border-gray-100 max-w-[170px] hidden sm:flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-emerald-deep/10 text-emerald-deep flex items-center justify-center font-bold">🌿</div>
                <div>
                  <p className="text-[10px] text-charcoal-muted uppercase font-bold tracking-wider">Climate Saved</p>
                  <p className="text-xs font-bold text-charcoal">-600 lbs CO2 saved per month</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Interactive Video Modal Overlay */}
      {isVideoOpen && (
        <div className="fixed inset-0 bg-charcoal/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-cream-card rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden relative border border-emerald-deep/10 animate-[scaleUp_0.3s_ease-out]">
            
            {/* Modal Header */}
            <div className="bg-cream p-4 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-terracotta animate-pulse" />
                <span className="text-sm font-bold text-charcoal">PleaseGoVegan - The Invisible Impact (01:00)</span>
              </div>
              <button
                id="close-video-modal-btn"
                onClick={() => setIsVideoOpen(false)}
                className="p-1 rounded-full hover:bg-gray-200 transition-colors text-charcoal-muted"
                aria-label="Close modal dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body: Embed / Custom Screen */}
            <div className="aspect-video bg-black flex flex-col items-center justify-center relative">
              {/* We show a realistic YouTube embed or a simulated emotional message sequence if the embed has strict sandbox guidelines */}
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/S_B_Xv-nOks?autoplay=1&mute=0" 
                title="PleaseGoVegan Informative Documentary Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>

            {/* Modal Footer: Quick Signup Push */}
            <div className="p-4 bg-emerald-deep text-white flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="font-body text-center sm:text-left">Inspired to take action? Try the challenge for a kinder world.</span>
              <button
                id="video-modal-signup-btn"
                onClick={() => {
                  setIsVideoOpen(false);
                  const emailInput = document.getElementById("hero-email");
                  if (emailInput) {
                    emailInput.focus();
                  }
                }}
                className="whitespace-nowrap bg-cream text-emerald-deep font-bold px-4 py-2 rounded-md hover:bg-white transition-all shadow-sm"
              >
                Sign Up Now
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
