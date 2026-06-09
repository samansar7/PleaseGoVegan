import React, { useState } from "react";
import { DONATION_TIERS } from "../data";
import { Heart, Activity, Check, Calendar, Sprout, Sparkles, Flame, Coins } from "lucide-react";

interface DonationCardProps {
  onDonationComplete: (amount: number, interval: "monthly" | "once", donorName: string, donorEmail: string) => void;
  currentRaisedAmount: number;
  campaignGoalAmount: number;
}

export default function DonationCard({ onDonationComplete, currentRaisedAmount, campaignGoalAmount }: DonationCardProps) {
  const [interval, setInterval] = useState<"monthly" | "once">("monthly");
  const [selectedTierId, setSelectedTierId] = useState<string>("tier-2"); // Default to $35 (Empathetic Anchor)
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustomActive, setIsCustomActive] = useState<boolean>(false);
  const [isDonating, setIsDonating] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [donationAmount, setDonationAmount] = useState<number>(35);
  
  // Checkout particulars
  const [donorName, setDonorName] = useState<string>("");
  const [donorEmail, setDonorEmail] = useState<string>("");
  const [checkoutError, setCheckoutError] = useState<string>("");

  const percentProgress = Math.min(100, Math.round((currentRaisedAmount / campaignGoalAmount) * 100));

  const handleTierSelect = (tierId: string, amount: number) => {
    setSelectedTierId(tierId);
    setIsCustomActive(false);
    setCustomAmount("");
    setDonationAmount(amount);
  };

  const handleCustomActive = () => {
    setIsCustomActive(true);
    setSelectedTierId("");
    setDonationAmount(0);
  };

  const handleCustomChange = (val: string) => {
    // strip non-numeric
    const cleanVal = val.replace(/[^0-9]/g, "");
    setCustomAmount(cleanVal);
    const numeric = parseInt(cleanVal, 10) || 0;
    setDonationAmount(numeric);
  };

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError("");

    if (donationAmount < 1) {
      setCheckoutError("Kindly nominate a contribution of $1 or more.");
      return;
    }

    if (!donorName.trim()) {
      setCheckoutError("Please enter your name for our ledger of appreciation.");
      return;
    }

    if (!donorEmail.trim()) {
      setCheckoutError("Please enter your email to receive tax-deductible receipts.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(donorEmail)) {
      setCheckoutError("Please enter a valid email format.");
      return;
    }

    setIsDonating(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsDonating(false);
      setIsSuccess(true);
      onDonationComplete(donationAmount, interval, donorName, donorEmail);
    }, 1200);
  };

  const getActiveImpactText = () => {
    if (isCustomActive) {
      if (donationAmount <= 0) {
        return "Select or enter an amount to view the tactile human impact of your advocacy.";
      }
      const supportPhrase = interval === "monthly" ? "every single month" : "for this project";
      if (donationAmount < 15) {
        return `Your valuable donation of $${donationAmount} ${supportPhrase} will directly buy crucial fresh organic fruit, grains, and diagnostic medical feeds for rehabilitated animals in partner sanctuary retreats.`;
      } else if (donationAmount < 50) {
        const booksCount = Math.floor(donationAmount / 3);
        const animalsFed = Math.floor(donationAmount / 10) || 1;
        return `Your critical donation of $${donationAmount} ${supportPhrase} directly funds organic food support for ${animalsFed} rescued farm animals, alongside sending ${booksCount} high-density print starter guides to curious students.`;
      } else {
        const kidsReached = Math.floor(donationAmount * 1.5);
        const acresSaved = Math.floor(donationAmount / 2);
        return `Your transformational contribution of $${donationAmount} ${supportPhrase} empowers us to reach up to ${kidsReached} secondary school children through sponsored educational assemblies on systemic health and animal ethics.`;
      }
    }

    const activeTier = DONATION_TIERS.find((t) => t.id === selectedTierId);
    if (!activeTier) return "";

    return interval === "monthly"
      ? `By donating $${activeTier.amount}/mo, you join the regular guardian pool. This specifically ${activeTier.monthlyImpact}`
      : `By donating a one-time gift of $${activeTier.amount}, you directly back the advocacy drive. This specifically ${activeTier.oneTimeImpact}`;
  };

  return (
    <div className="bg-cream-card rounded-2xl shadow-xl border border-emerald-deep/10 overflow-hidden relative transition-all duration-300 hover:shadow-2xl h-full flex flex-col justify-between" id="donation-card">
      {/* Visual Header */}
      <div className="bg-emerald-deep text-white p-5 relative overflow-hidden">
        {/* Background micro grid */}
        <div className="absolute inset-0 bg-radial-gradient from-emerald-deep-hover to-transparent opacity-60 pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-1.5 text-xs text-cream/95 font-semibold tracking-wider uppercase mb-1">
            <Coins className="h-4 w-4 text-terracotta" />
            <span>Advocacy Action Portal</span>
          </div>
          <h3 className="text-xl font-bold font-sans">Empower the Movement</h3>
          <p className="text-xs text-cream/80 mt-1 font-body"> Every transaction is 100% tax-deductible. Select monthly default to multiply your long-term organic leverage.</p>
        </div>
      </div>

      {/* Progress Tracker toward Goal */}
      <div className="px-6 pt-5 pb-2 bg-cream/40 border-b border-gray-100">
        <div className="flex justify-between items-baseline mb-1.5">
          <span className="text-xs text-charcoal-muted font-bold flex items-center gap-1">
            <Sprout className="h-3.5 w-3.5 text-emerald-deep animate-ping-once" />
            Campaign Progress Goal
          </span>
          <span className="text-xs font-mono font-bold text-emerald-deep bg-emerald-deep/10 px-2 py-0.5 rounded-full">
            ${currentRaisedAmount.toLocaleString()} / ${campaignGoalAmount.toLocaleString()} ({percentProgress}%)
          </span>
        </div>
        <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-emerald-deep h-2.5 rounded-full transition-all duration-1000 ease-out relative"
            style={{ width: `${percentProgress}%` }}
          >
            {/* Visual shine on loading bar */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
          </div>
        </div>
        <p className="text-[10px] text-charcoal-muted mt-1.5 italic text-center">
          Funds are used directly to subsidize digital media advertisements, coordinate free vegan distribution kit print runs, and support animal rescues.
        </p>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        {!isSuccess ? (
          <form onSubmit={handleDonationSubmit} className="space-y-4">
            
            {/* Interval Toggle Switch (Micro-Commitment / Default Bias Monthly) */}
            <div>
              <label className="sr-only">Donation Schedule Interval</label>
              <div className="grid grid-cols-2 bg-cream p-1 rounded-xl border border-gray-100">
                <button
                  id="donation-interval-monthly-btn"
                  type="button"
                  onClick={() => setInterval("monthly")}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    interval === "monthly"
                      ? "bg-white text-emerald-deep shadow-sm"
                      : "text-charcoal-muted hover:text-charcoal"
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Monthly Support (Default)</span>
                </button>
                <button
                  id="donation-interval-once-btn"
                  type="button"
                  onClick={() => setInterval("once")}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    interval === "once"
                      ? "bg-white text-emerald-deep shadow-sm"
                      : "text-charcoal-muted hover:text-charcoal"
                  }`}
                >
                  <span>One-Time Gift</span>
                </button>
              </div>
            </div>

            {/* Donation Preset Grid & Custom amount trigger */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-2">Select Donation Tier (USD)</label>
              <div className="grid grid-cols-4 gap-2">
                {DONATION_TIERS.map((tier) => {
                  const isActive = selectedTierId === tier.id && !isCustomActive;
                  return (
                    <button
                      key={tier.id}
                      id={`donation-tier-${tier.amount}`}
                      type="button"
                      onClick={() => handleTierSelect(tier.id, tier.amount)}
                      className={`py-2.5 px-1 text-center rounded-xl font-mono text-sm font-bold border-2 transition-all ${
                        isActive
                          ? "bg-emerald-deep text-white border-emerald-deep shadow-md"
                          : "bg-cream-card text-charcoal border-gray-200 hover:border-emerald-deep hover:bg-cream/40"
                      }`}
                    >
                      ${tier.amount}
                    </button>
                  );
                })}
              </div>

              {/* Custom Selector option */}
              <div className="mt-2.5">
                <button
                  id="donation-custom-tier-btn"
                  type="button"
                  onClick={handleCustomActive}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-between border ${
                    isCustomActive
                      ? "bg-emerald-deep/5 text-emerald-deep border-emerald-deep"
                      : "bg-cream-card text-charcoal-muted border-gray-200 hover:bg-cream/40"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-terracotta" />
                    Custom Amount
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider">{isCustomActive ? "Activated" : "Tap here"}</span>
                </button>

                {isCustomActive && (
                  <div className="mt-2 relative rounded-lg shadow-sm animate-[fadeIn_0.2s_ease-out]">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <span className="text-gray-500 font-mono text-sm">$</span>
                    </div>
                    <input
                      id="donation-custom-input"
                      type="text"
                      pattern="[0-9]*"
                      inputMode="numeric"
                      placeholder="Enter other value (e.g. 100)"
                      value={customAmount}
                      onChange={(e) => handleCustomChange(e.target.value)}
                      className="w-full rounded-lg border border-emerald-deep bg-white pl-8 pr-4 py-2.5 text-sm text-charcoal placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-emerald-deep font-mono font-bold"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Dynamic Value Hook explanation card */}
            <div className="bg-cream/50 border border-emerald-deep/5 p-4 rounded-xl min-h-[92px] flex items-start gap-2.5">
              <div className="p-1 rounded bg-white text-emerald-deep self-start shrink-0">
                <Activity className="h-4 w-4 text-emerald-deep" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-deep block">Tax-Deductible Impact</span>
                <p className="text-xs text-charcoal-muted mt-0.5 leading-relaxed font-body">
                  {getActiveImpactText()}
                </p>
              </div>
            </div>

            {/* Donor basic contact fields to generate real simulation ledger */}
            <div className="space-y-2 pt-1 border-t border-gray-100">
              <h4 className="text-xs font-bold text-charcoal">Donor Information</h4>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="donor-name-input" className="sr-only">Full Name</label>
                  <input
                    id="donor-name-input"
                    type="text"
                    placeholder="Your Full Name"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-cream/20 px-3 py-2 text-xs text-charcoal placeholder-gray-400 focus:bg-white focus:outline-none focus:border-emerald-deep"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="donor-email-input" className="sr-only">Email address</label>
                  <input
                    id="donor-email-input"
                    type="email"
                    placeholder="Email for Receipt"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-cream/20 px-3 py-2 text-xs text-charcoal placeholder-gray-400 focus:bg-white focus:outline-none focus:border-emerald-deep"
                    required
                  />
                </div>
              </div>
              {checkoutError && (
                <p className="text-[11px] font-semibold text-terracotta">{checkoutError}</p>
              )}
            </div>

            {/* Action Submit trigger */}
            <button
              id="donation-card-submit-btn"
              type="submit"
              disabled={isDonating || donationAmount <= 0}
              className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-sm tracking-wide text-white transition-all shadow-md relative overflow-hidden flex items-center justify-center gap-2 ${
                isDonating || donationAmount <= 0
                  ? "bg-gray-400 cursor-not-allowed shadow-none"
                  : "bg-terracotta hover:bg-terracotta-hover hover:shadow-lg active:scale-[0.99]"
              }`}
            >
              {isDonating ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>
                    Confirm {interval === "monthly" ? `$${donationAmount} Monthly Pledge` : `One-Time $${donationAmount} Gift`}
                  </span>
                  <Check className="h-4 w-4" />
                </>
              )}
            </button>

          </form>
        ) : (
          /* High Gratitude Success Card */
          <div className="space-y-5 text-center py-6 animate-[scaleUp_0.4s_ease-out]">
            <div className="h-16 w-16 mx-auto rounded-full bg-emerald-deep text-white flex items-center justify-center text-3xl shadow-lg relative">
              <span className="absolute -top-1 -right-1 text-xs bg-terracotta text-white rounded-full p-1 animate-pulse"><Sparkles className="h-3 w-3" /></span>
              🙏
            </div>
            
            <div className="space-y-2">
              <h4 className="text-xl font-bold text-charcoal font-sans">Heartfelt Thanksgiving, {donorName}!</h4>
              <p className="text-xs text-emerald-deep font-semibold">
                Your donation of <span className="underline font-mono font-extrabold text-sm">${donationAmount}</span> is confirmed.
              </p>
              <p className="text-xs text-charcoal-muted leading-relaxed font-body">
                We have registered your contribution into our campaign tracking and dispatched a valid PDF donation receipt to <strong>{donorEmail}</strong>. You are keeping our rescue initiatives and field operations actively powered.
              </p>
            </div>

            <div className="p-3 bg-emerald-deep/5 rounded-xl border border-emerald-deep/10 text-[11px] text-charcoal-muted max-w-sm mx-auto">
              <span className="font-bold text-emerald-deep block mb-0.5">YOUR CONTRIBUTION HAS MOVED OUR NEEDLE:</span>
              Our global public advocacy index is updated immediately. Continue sliding our calculator to inspect your compounded vegan environmental savings!
            </div>

            <button
              id="reset-donation-form-btn"
              type="button"
              onClick={() => {
                setIsSuccess(false);
                setDonorName("");
                setDonorEmail("");
                setCustomAmount("");
                setIsCustomActive(false);
                setDonationAmount(35);
                setSelectedTierId("tier-2");
              }}
              className="mt-2 text-xs text-emerald-deep font-semibold underline hover:text-emerald-deep-hover"
            >
              Make another donation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
