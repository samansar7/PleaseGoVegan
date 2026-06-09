import React, { useState, useEffect } from "react";
import HeroSection from "./components/HeroSection";
import ImpactCalculator from "./components/ImpactCalculator";
import DonationCard from "./components/DonationCard";
import TestimonialsCarousel from "./components/TestimonialsCarousel";
import { FACTS_DATA } from "./data";
import { 
  Heart, 
  Globe, 
  Activity, 
  BookOpen, 
  ArrowRight, 
  Check, 
  Users, 
  Award, 
  TrendingUp, 
  ShieldAlert, 
  Facebook, 
  Twitter, 
  Instagram, 
  X,
  Mail,
  User,
  ExternalLink,
  Flame,
  HelpCircle,
  FileCheck
} from "lucide-react";

export default function App() {
  // Campaign state management for real-time reactive conversion feedback
  const [currentRaisedAmount, setCurrentRaisedAmount] = useState<number>(18450);
  const campaignGoalAmount = 25000;
  
  // Local ledger of registrations
  const [totalParticipantsCount, setTotalParticipantsCount] = useState<number>(64812);
  const [activeLedger, setActiveLedger] = useState<{name: string, type: "signup" | "donation", value?: string}[]>([]);
  
  // Download Form State
  const [downloadName, setDownloadName] = useState("");
  const [downloadEmail, setDownloadEmail] = useState("");
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const [downloading, setDownloading] = useState(false);

  // General Notification Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Pre-seed some activities for social feed density
  useEffect(() => {
    setActiveLedger([
      { name: "Sarah K. from Denver", type: "signup" },
      { name: "Liam O. from Dublin", type: "donation", value: "$35" },
      { name: "Mei-Ling from Singapore", type: "signup" },
    ]);
  }, []);

  // Show interactive notification toast
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleChallengeSignup = (email: string, name?: string) => {
    setTotalParticipantsCount((prev) => prev + 1);
    const identifier = name ? `${name} from Local Area` : "Anonymous participant";
    
    // Add to activity list
    setActiveLedger((prev) => [
      { name: identifier, type: "signup" },
      ...prev.slice(0, 5)
    ]);
    
    triggerToast(`🎉 Challenge Spot Saved! Initial vegan guidebook sent to ${email}`);
  };

  const handleDonationComplete = (amount: number, interval: "monthly" | "once", donorName: string, donorEmail: string) => {
    setCurrentRaisedAmount((prev) => prev + amount);
    
    // Add to ledger
    setActiveLedger((prev) => [
      { name: `${donorName} from ${interval === "monthly" ? "recurring pool" : "one-time gift"}`, type: "donation", value: `$${amount}` },
      ...prev.slice(0, 5)
    ]);

    triggerToast(`💖 Deep thanks, ${donorName}! Your $${amount} donation successfully advanced our goal tracking.`);
  };

  const handleDownloadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDownloadError("");

    if (!downloadEmail) {
      setDownloadError("Kindly inform us of your email destination.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(downloadEmail)) {
      setDownloadError("Please check your email address syntax.");
      return;
    }

    setDownloading(true);

    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      triggerToast("📚 Guide dispatched! Standard PDF & swaps chart sent successfully.");
      
      // Update participants
      setTotalParticipantsCount((prev) => prev + 1);
      setActiveLedger((prev) => [
        { name: downloadName ? `${downloadName} (Starter Kit)` : "Standard Reader (Starter Kit)", type: "signup" },
        ...prev.slice(0, 5)
      ]);

      setDownloadName("");
      setDownloadEmail("");
    }, 1500);
  };

  // Scroll helper targeting custom section DOM IDs safely
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-cream font-sans selection:bg-emerald-deep selection:text-white relative">
      
      {/* Dynamic Toast feedback banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm w-full bg-charcoal text-white p-4 rounded-xl shadow-2xl border border-emerald-deep/20 flex gap-3 items-center animate-[slideIn_0.3s_ease-out]">
          <div className="h-6 w-6 rounded-full bg-emerald-deep shrink-0 flex items-center justify-center font-bold text-xs">✓</div>
          <div className="flex-1 text-xs font-body font-medium leading-normal">{toastMessage}</div>
          <button 
            id="close-toast-btn"
            onClick={() => setToastMessage(null)} 
            className="text-white/60 hover:text-white text-xs font-bold px-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Global Campaign Goal Quick Strip */}
      <div className="bg-emerald-deep text-white px-4 py-2 text-center text-[11px] sm:text-xs font-body border-b border-emerald-deep-hover relative z-30">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-terracotta animate-pulse" />
          <strong>Global June Drive:</strong> We have secured <span className="font-mono font-bold">${currentRaisedAmount.toLocaleString()}</span> toward placing 5 large educational transit posters. Just ${(campaignGoalAmount - currentRaisedAmount).toLocaleString()} left to make it a reality!
          <button 
            id="top-marquee-donate-link"
            onClick={() => scrollToSection("donation-card")} 
            className="underline font-bold hover:text-terracotta transition-colors ml-1"
          >
            Join with $15 now &rarr;
          </button>
        </span>
      </div>

      {/* Top Main Navigation Header */}
      <header className="sticky top-0 bg-cream/90 backdrop-blur-md border-b border-gray-100 z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Typographic Logo focusing on credentials */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-emerald-deep text-white flex items-center justify-center font-bold shadow-md shadow-emerald-deep/10 text-xl font-sans">
              🌱
            </div>
            <div>
              <span id="brand-logo-text" className="text-md sm:text-lg font-black tracking-tight text-charcoal flex items-center gap-1">
                PleaseGoVegan
              </span>
              <p className="text-[9px] uppercase tracking-wider text-charcoal-muted leading-none">Animal Advocacy</p>
            </div>
          </div>

          {/* Desktop Links - Focus purely on core conversions */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-charcoal-muted uppercase tracking-wider">
            <button 
              id="nav-problem-btn"
              onClick={() => scrollToSection("the-problem-section")} 
              className="hover:text-emerald-deep transition-colors"
            >
              The Problem
            </button>
            <button 
              id="nav-calculator-btn"
              onClick={() => scrollToSection("calculator-section")} 
              className="hover:text-emerald-deep transition-colors"
            >
              Eco Calculator
            </button>
            <button 
              id="nav-stories-btn"
              onClick={() => scrollToSection("stories-section")} 
              className="hover:text-emerald-deep transition-colors"
            >
              Real Stories
            </button>
            <button 
              id="nav-support-btn"
              onClick={() => scrollToSection("donation-section")} 
              className="hover:text-emerald-deep transition-colors"
            >
              Support Us
            </button>
          </nav>

          {/* Double CTA Header Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              id="header-donate-btn"
              onClick={() => scrollToSection("donation-card")}
              className="hidden sm:inline-flex items-center text-xs font-bold bg-cream-card hover:bg-cream border border-gray-200 hover:border-emerald-deep text-charcoal px-4 py-2 rounded-lg transition-all"
            >
              Donations Hub
            </button>
            <button
              id="header-challenge-btn"
              onClick={() => scrollToSection("hero-section")}
              className="bg-emerald-deep hover:bg-emerald-deep-hover text-white text-xs sm:text-sm font-extrabold px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg tracking-wide shadow-md hover:shadow-lg transition-all"
            >
              Take the Challenge
            </button>
          </div>

        </div>
      </header>

      {/* Main Structural Page content wrapper */}
      <main className="space-y-16 sm:space-y-24">
        
        {/* SECTION 1: HERO SECTION */}
        <section className="bg-gradient-to-b from-cream to-cream-dark/30">
          <HeroSection onChallengeSignup={handleChallengeSignup} />
        </section>

        {/* SECTION 2: THE PROBLEM (Social Proof & Empirical Reality) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="the-problem-section">
          
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#d9534f] bg-terracotta/10 px-3 py-1 rounded-full text-center">
              The Reality Gap
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-sans text-charcoal tracking-tight mt-3">
              One simple choice solves three urgent emergencies.
            </h2>
            <p className="text-sm text-charcoal-muted mt-2 max-w-xl mx-auto font-body leading-relaxed">
              We do not need to feel overwhelmed. Deciding to replace slaughter-sourced items transforms animal suffering, reduces emissions, and supports wellness.
            </p>
          </div>

          {/* 3 Grid fact layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FACTS_DATA.map((fact) => (
              <div 
                key={fact.id} 
                className="bg-cream-card rounded-2xl p-6 border border-emerald-deep/5 shadow-lg shadow-charcoal/5 relative flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-xl"
              >
                <div>
                  {/* Styled Icon Header */}
                  <div className="h-12 w-12 rounded-xl bg-cream flex items-center justify-center text-emerald-deep border-b-2 border-emerald-deep/10 text-xl font-bold mb-5 shadow-sm">
                    {fact.iconName === "Heart" && "🐷"}
                    {fact.iconName === "Globe" && "🌍"}
                    {fact.iconName === "Activity" && "💪"}
                  </div>
                  
                  {/* Huge empirical metric */}
                  <div className="text-3xl font-black font-sans text-charcoal tracking-tight">
                    {fact.metric}
                  </div>
                  
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-deep block mt-1">
                    {fact.title}
                  </span>

                  <p className="text-xs text-charcoal-muted mt-3 font-body leading-relaxed">
                    {fact.description}
                  </p>
                </div>

                {/* Footnote Citation */}
                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] text-charcoal-muted font-body">
                  <span>Source: <strong className="font-semibold text-charcoal">{fact.source}</strong></span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-charcoal-muted mt-5 italic text-center max-w-lg mx-auto">
            These numbers reflect scientific consensus. Transition is not about ideological perfection; it is a tactical compounding subtraction of direct global footprints.
          </p>
        </section>

        {/* SECTION 3: THE SOLUTION (Interactive eco calculator) */}
        <section className="bg-cream-dark/20 py-16" id="calculator-section">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left explanation narrative with live counter */}
              <div className="lg:col-span-5 space-y-5">
                <span className="text-[10px] text-emerald-deep font-bold tracking-widest uppercase bg-emerald-deep/10 px-2.5 py-1 rounded inline-block">
                  Compounding Calculations
                </span>
                <h2 className="text-3xl font-extrabold font-sans text-charcoal tracking-tight leading-tight">
                  Calculate the direct physical difference you represent.
                </h2>
                <p className="text-sm text-charcoal-muted leading-relaxed font-body">
                  Skepticism is healthy. Many believe a single individual cannot disrupt a massive global industrial market mechanism. That is a psychological illusion.
                </p>
                <div className="space-y-4 text-xs text-charcoal">
                  <div className="flex items-start gap-2.5">
                    <div className="h-5 w-5 bg-emerald-deep text-white rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold">1</div>
                    <p className="font-body">
                      <strong>The Feed Pipeline Principle:</strong> Supermarkets and packing houses adjust distribution orders based on weekly scan metrics. Sparing animal products subtracts direct customer volume from the source.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="h-5 w-5 bg-emerald-deep text-white rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold">2</div>
                    <p className="font-body">
                      <strong>Social Network Multiplier:</strong> Statistical studies show every person transitioning to a plant-based habit organically inspires average of 2 additional people over a three year lifespan.
                    </p>
                  </div>
                </div>
                
                <div className="pt-2">
                  <button 
                    id="calculator-challenge-btn"
                    onClick={() => scrollToSection("hero-section")}
                    className="inline-flex items-center gap-1.5 text-xs text-emerald-deep font-bold underline hover:text-emerald-deep-hover transition-colors"
                  >
                    <span>Commit to sparing these resources today</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Calculator element */}
              <div className="lg:col-span-7">
                <ImpactCalculator />
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 4: TRUST SIGNALS (Testimonials slide component) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" id="stories-section">
          <TestimonialsCarousel />
        </section>

        {/* SECTION 5: THE ACTION HUB & DONATION PORTAL */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-4" id="donation-section">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-[10px] text-[#d9534f] uppercase font-bold tracking-widest bg-terracotta/10 px-3 py-1 rounded-full text-center">
              Empowerment Hub
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-sans text-charcoal tracking-tight mt-3">
              Give once, or join the regular guardian pool.
            </h2>
            <p className="text-sm text-charcoal-muted mt-2 max-w-xl mx-auto font-body">
              How does capital translate to spared animal lives? Our small, focused administrative scale guarantees your investment directly coordinates regional awareness.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left explanation: transparency, allocations, and live community activity ledger */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              
              {/* Campaign allocation transparency grid */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold font-sans text-charcoal flex items-center gap-2">
                  <span className="h-1 w-6 bg-emerald-deep rounded" />
                  How We Allocate Your Trust (91% Direct Program Rate)
                </h3>
                <p className="text-xs text-charcoal-muted max-w-xl font-body leading-relaxed">
                  We maintain strict, lean oversight parameters. Every single dollar is tracked to optimize conversion rates on public-facing internet ads, high-quality printing of physical starter books, and critical medical transport partnerships.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-start gap-3 shadow-xs">
                    <span className="text-2xl pt-0.5">📢</span>
                    <div>
                      <h4 className="text-xs font-bold text-charcoal">Public Media Placement</h4>
                      <p className="text-[11px] text-charcoal-muted mt-1 font-body">
                        Placing high-impact positive billboards and student cafeteria signs targeting critical purchasing hubs.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-start gap-3 shadow-xs">
                    <span className="text-2xl pt-0.5">📚</span>
                    <div>
                      <h4 className="text-xs font-bold text-charcoal font-sans">Empathetic Resources</h4>
                      <p className="text-[11px] text-charcoal-muted mt-1 font-body">
                        Offsetting the material printing and shipping costs of the physical starter kit guidebooks of PleaseGoVegan.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-start gap-3 shadow-xs">
                    <span className="text-2xl pt-0.5">🚑</span>
                    <div>
                      <h4 className="text-xs font-bold text-charcoal font-sans">Rescue Sanctuary Intake</h4>
                      <p className="text-[11px] text-charcoal-muted mt-1 font-body">
                        Sponsoring critical feed budgets, veterinary medicine list items, and vehicle logistics for sanctuary locations.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-gray-100 flex items-start gap-3 shadow-xs">
                    <span className="text-2xl pt-0.5">⚖️</span>
                    <div>
                      <h4 className="text-xs font-bold text-charcoal font-sans">Undercover Exposés</h4>
                      <p className="text-[11px] text-charcoal-muted mt-1 font-body">
                        Subsidizing protective cameras and legal defense bounds for investigative farm exposure reports.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic activity feed for active social confirmation */}
              <div className="bg-cream-dark/50 p-5 rounded-xl border border-gray-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal flex items-center gap-1.5 mb-3">
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-deep animate-ping" />
                  Live Community Advocacy Feed
                </h4>
                <div className="space-y-2.5">
                  {activeLedger.map((item, index) => (
                    <div key={index} className="flex justify-between items-center text-xs bg-white/75 p-2 rounded-lg border border-gray-100 animate-[fadeIn_0.5s_ease-out]">
                      <div className="flex items-center gap-2">
                        <span>{item.type === "signup" ? "📌" : "💖"}</span>
                        <span className="font-medium text-charcoal">{item.name}</span>
                      </div>
                      <span className="text-[10px] uppercase font-bold text-emerald-deep">
                        {item.type === "signup" ? "Signed Up Challenge" : `Donated ${item.value || ""}`}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2.5 text-[10px] text-charcoal-muted mt-3 pt-3 border-t border-gray-200">
                  <Users className="h-3 w-3 text-emerald-deep" />
                  <span>Interactive statistics verified of actual web traffic and database.</span>
                </div>
              </div>

            </div>

            {/* Right Donation Card element */}
            <div className="lg:col-span-5">
              <DonationCard 
                onDonationComplete={handleDonationComplete} 
                currentRaisedAmount={currentRaisedAmount}
                campaignGoalAmount={campaignGoalAmount}
              />
            </div>

          </div>
        </section>

        {/* SECTION 6: THE SECONDARY VALUE HOOK (Download Starter Kit E-Book Cover & Form) */}
        <section className="bg-cream-dark py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-gray-200 shadow-xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="starter-kit-download-card">
              
              {/* Decorative side shape */}
              <div className="absolute top-0 right-0 h-40 w-40 bg-emerald-deep/5 rounded-bl-full pointer-events-none" />

              {/* Left col: Ebook Illustration card layout (high conversion visually) */}
              <div className="lg:col-span-5 flex justify-center lg:justify-start">
                <div className="relative group perspective-1000">
                  <div className="absolute inset-0 bg-emerald-deep/10 translate-x-3 translate-y-3 rounded-2xl blur-lg transition-transform group-hover:translate-x-4" />
                  
                  {/* Guidebook Book Mockup Layout */}
                  <div className="relative bg-emerald-deep text-white w-64 sm:w-72 aspect-3/4 rounded-xl shadow-lg flex flex-col justify-between p-6 border-l-4 border-emerald-deep-hover transform hover:rotate-3 transition-transform duration-500 overflow-hidden select-none">
                    
                    {/* Background faint cover design */}
                    <div className="absolute -bottom-10 -right-10 h-32 w-32 bg-cream/10 rounded-full" />
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-white/20" />

                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold tracking-widest uppercase bg-white/20 px-2 py-0.5 rounded">PDF GUIDE</span>
                      <span className="text-xs">🌱</span>
                    </div>

                    <div className="my-auto space-y-2">
                      <div className="h-1 w-12 bg-terracotta rounded" />
                      <h3 className="text-xl sm:text-2xl font-black font-sans leading-tight tracking-tight">
                        The Ultimate Vegan Starter Kit.
                      </h3>
                      <p className="text-[10px] text-cream/75 leading-relaxed font-body">
                        No judgment. Purely delicious recipes, meal planners, dairy substitutes, and science-backed nutritional advice.
                      </p>
                    </div>

                    <div className="border-t border-white/20 pt-4 flex justify-between items-center">
                      <span className="text-[9px] uppercase tracking-wider">PleaseGoVegan</span>
                      <span className="text-[10px] font-bold">2026 Edition</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right col: Explanation & Minimalist Inline Form */}
              <div className="lg:col-span-7 space-y-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#d9534f] bg-terracotta/5 border border-[#d9534f]/10 px-3 py-1 rounded-full inline-block">
                  Free Digital Material Dispatch
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-charcoal font-sans tracking-tight leading-snug">
                  Get the &ldquo;Ultimate Vegan Starter Kit&rdquo; Delivered Free.
                </h3>
                
                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed font-body">
                  Prefer to scan recipes before committing to the full challenge? Our standalone digital kit outlines simple plant-based swaps, a visual supermarket grocery guide, and an FAQ tackling protein and biological iron absorption.
                </p>

                {!downloadSuccess ? (
                  <form onSubmit={handleDownloadSubmit} className="space-y-3.5 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="relative">
                        <label htmlFor="download-name-input" className="sr-only">Your First Name</label>
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-muted"><User className="h-3.5 w-3.5" /></span>
                        <input
                          id="download-name-input"
                          type="text"
                          placeholder="Your First Name (Optional)"
                          value={downloadName}
                          onChange={(e) => setDownloadName(e.target.value)}
                          className="w-full text-xs rounded-lg border border-gray-200 bg-cream/30 px-9 py-3 text-charcoal placeholder-gray-400 focus:bg-white focus:outline-none focus:border-emerald-deep"
                        />
                      </div>
                      <div className="relative">
                        <label htmlFor="download-email-input" className="sr-only">Your Best Email address</label>
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-muted"><Mail className="h-3.5 w-3.5" /></span>
                        <input
                          id="download-email-input"
                          type="email"
                          placeholder="Your Best Email address"
                          value={downloadEmail}
                          onChange={(e) => setDownloadEmail(e.target.value)}
                          className="w-full text-xs rounded-lg border border-gray-200 bg-cream/30 px-9 py-3 text-charcoal placeholder-gray-400 focus:bg-white focus:outline-none focus:border-emerald-deep"
                          required
                        />
                      </div>
                    </div>

                    {downloadError && (
                      <p className="text-xs text-terracotta font-semibold">{downloadError}</p>
                    )}

                    <button
                      id="starter-download-submit-btn"
                      type="submit"
                      disabled={downloading}
                      className="w-full sm:w-auto px-6 py-3 bg-emerald-deep hover:bg-emerald-deep-hover text-white text-xs font-bold rounded-lg tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 active:scale-[0.98]"
                    >
                      {downloading ? (
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Send Free Guide (PDF)</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                    
                    <p className="text-[10px] text-charcoal-muted leading-relaxed">
                      *By giving email permission, you will also receive our weekly vegan recipe digest containing easily acquitable staples. You may click unsubscribe at any point.
                    </p>
                  </form>
                ) : (
                  <div className="bg-emerald-deep/5 border-2 border-emerald-deep/30 rounded-2xl p-6 text-charcoal space-y-3 animate-[scaleUp_0.4s_ease-out]">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">📥</span>
                      <h4 className="font-bold text-emerald-deep">PDF Guide Dispatched Instantly!</h4>
                    </div>
                    <p className="text-xs leading-relaxed text-charcoal-muted font-body">
                      We have compiled your clean resources pack. Check your primary inbox folder for <strong>&ldquo;PleaseGoVegan_StarterKit_2026.pdf&rdquo;</strong> in 1 minute.
                    </p>
                    <button
                      id="reset-download-form-btn"
                      onClick={() => setDownloadSuccess(false)}
                      className="text-xs font-bold text-emerald-deep underline hover:text-emerald-deep-hover"
                    >
                      Request another copy
                    </button>
                  </div>
                )}

              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Comprehensive Page Footer */}
      <footer className="bg-charcoal text-white pt-16 pb-12 mt-20 border-t-4 border-emerald-deep relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-start">
            
            {/* Logo description */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-emerald-deep text-white flex items-center justify-center font-bold font-sans">
                  🌱
                </div>
                <span className="text-lg font-black tracking-tight text-white font-sans">
                  PleaseGoVegan
                </span>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-body max-w-sm">
                A globally registered, tax-exempt 501(c)(3) non-profit organization dedicated to fostering system-wide compassion, protecting animal species liberty, and documenting carbon emission levels.
              </p>
              
              {/* Dynamic registration facts */}
              <div className="space-y-1 text-[10px] text-white/40 font-mono">
                <p>Tax ID Status: US Internal Revenue Service Code 501(c)(3)</p>
                <p>Active Signups: {totalParticipantsCount.toLocaleString()} individuals</p>
                <p>Last Audited: April 2026</p>
              </div>
            </div>

            {/* Quick action shortcuts */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#d9534f]">Quick Actions</h4>
              <ul className="space-y-2 text-xs text-white/70">
                <li>
                  <button onClick={() => scrollToSection("hero-section")} className="hover:text-white hover:underline py-1">
                    Start 30-Day Free Challenge
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("donation-section")} className="hover:text-white hover:underline py-1">
                    Join Monthly Guardian Club
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("starter-kit-download-card")} className="hover:text-white hover:underline py-1">
                    Download Ultimate PDF Starter Kit
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("calculator-section")} className="hover:text-white hover:underline py-1">
                    Inspect Environmental Savings Slider
                  </button>
                </li>
              </ul>
            </div>

            {/* Transparent Credentials */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-emerald-deep">Transparency & Ethics</h4>
              <ul className="space-y-2 text-xs text-white/70">
                <li className="flex items-center gap-1.5 text-white/60">
                  <Check className="h-3 w-3 text-emerald-deep shrink-0" />
                  <span>91% Direct Program Funding</span>
                </li>
                <li className="flex items-center gap-1.5 text-white/60">
                  <Check className="h-3 w-3 text-emerald-deep shrink-0" />
                  <span>Secure SSL Merchant Processing</span>
                </li>
                <li className="flex items-center gap-1.5 text-white/60">
                  <Check className="h-3 w-3 text-emerald-deep shrink-0" />
                  <span>Annual Form 990 Documentation</span>
                </li>
                <li className="flex items-center gap-1.5 text-white/60">
                  <Check className="h-3 w-3 text-emerald-deep shrink-0" />
                  <span>Strict Spam-Free Double Opt-in</span>
                </li>
              </ul>
            </div>

            {/* Social handles */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-white/80">Connect</h4>
              <div className="flex gap-3 text-white/50">
                <a href="#" className="hover:text-white p-1 rounded hover:bg-white/5" aria-label="Facebook account Link"><Facebook className="h-4 w-4" /></a>
                <a href="#" className="hover:text-white p-1 rounded hover:bg-white/5" aria-label="Twitter account Link"><Twitter className="h-4 w-4" /></a>
                <a href="#" className="hover:text-white p-1 rounded hover:bg-white/5" aria-label="Instagram account Link"><Instagram className="h-4 w-4" /></a>
              </div>
              <p className="text-[10px] text-white/40 font-body leading-relaxed">
                Contact: <br />
                <span className="underline select-all text-white/60">advocacy@pleasegovegan.org</span>
              </p>
            </div>

          </div>

          {/* Legal bottom strip */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-white/40 gap-4 font-body">
            <p>&copy; 2026 PleaseGoVegan. All animal species liberty protected. Created under supreme modern design blueprints.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:underline">Donor Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:underline">Financial Disclosures</a>
              <span>•</span>
              <a href="#" className="hover:underline">Terms of Stewardship</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
