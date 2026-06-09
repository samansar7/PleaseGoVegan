import React, { useState } from "react";
import { PLANT_BASED_DAILY_SAVINGS } from "../data";
import { Droplet, Wind, Trees, Heart, Sparkles, Scale, Info } from "lucide-react";

export default function ImpactCalculator() {
  const [months, setMonths] = useState<number>(3); // Default to 3 months

  // Constants
  const DaysPerMonth = 30;
  const activeDays = months * DaysPerMonth;

  // Real-time calculated savings
  const animalsSaved = activeDays * PLANT_BASED_DAILY_SAVINGS.animals;
  const co2SavedLbs = activeDays * PLANT_BASED_DAILY_SAVINGS.co2Lbs;
  const waterSavedGallons = activeDays * PLANT_BASED_DAILY_SAVINGS.waterGallons;
  const forestSqFt = activeDays * PLANT_BASED_DAILY_SAVINGS.forestSqFt;

  // Tangible human analogies (CRO triggers to make stats memorable)
  const showerEquivalents = Math.round(waterSavedGallons / 17.2); // avg 8 min shower uses 17.2 gallons
  const drivingMilesCo2 = Math.round(co2SavedLbs / 0.77); // avg passenger car emits 0.77 lbs co2 per mile
  const tennisCourtsLand = Math.round(forestSqFt / 2800); // tennis court is ~2800 sq ft

  return (
    <div className="bg-cream-card rounded-2xl shadow-xl border border-emerald-deep/10 p-6 sm:p-8 relative overflow-hidden transition-all duration-300 hover:shadow-2xl" id="impact-calculator">
      
      {/* Decorative top strip */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-deep via-emerald-deep/60 to-terracotta" />

      {/* Header and Explanation */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 text-xs text-emerald-deep font-bold tracking-wider uppercase mb-1">
          <Scale className="h-4 w-4" />
          <span>Real-time Ecological Benefit Matrix</span>
        </div>
        <h3 className="text-2xl font-extrabold text-charcoal font-sans tracking-tight">
          Behold your collective compounded power.
        </h3>
        <p className="text-xs text-charcoal-muted mt-1 leading-relaxed font-body">
          We aggregate peer-reviewed data from environmental research institutes. Drag the interactive range selector to see the immediate mathematical relief your dietary shift brings to the planet.
        </p>
      </div>

      {/* Slider Interactive Area */}
      <div className="bg-cream p-5 sm:p-6 rounded-2xl border border-gray-100 mb-8 space-y-4">
        <div className="flex justify-between items-baseline">
          <span className="text-sm font-bold text-charcoal-muted">Time Frame Selective Span:</span>
          <span className="text-xl font-black font-sans text-emerald-deep bg-emerald-deep/10 px-4 py-1.5 rounded-xl border border-emerald-deep/10">
            {months === 12 ? "1 Year / 12 Months" : `${months} Full Months`}
          </span>
        </div>

        <div className="space-y-2 pt-2">
          <label htmlFor="months-slider" className="sr-only">Months eating plant-based</label>
          <input
            id="months-slider"
            type="range"
            min="1"
            max="12"
            step="1"
            value={months}
            onChange={(e) => setMonths(parseInt(e.target.value, 10))}
            className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-deep focus:outline-none"
          />
          <div className="flex justify-between px-1.5 font-mono text-xs text-charcoal-muted font-bold">
            <span>1 Mo</span>
            <span>3 Mo</span>
            <span>6 Mo</span>
            <span>9 Mo</span>
            <span>12 Mo</span>
          </div>
        </div>

        <p className="text-[10px] text-charcoal-muted italic text-center">
          *Calculated for exactly <span className="font-bold text-charcoal">{activeDays} days</span> using weighted per-diem footprint reports.
        </p>
      </div>

      {/* 4-Bento Grid Output Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Metric 1: Animals Spared */}
        <div className="bg-cream-card rounded-xl p-4 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-2 right-2 opacity-5 font-bold text-3xl">❤️</div>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-[#fde8e8] text-terracotta flex items-center justify-center">
              <Heart className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-charcoal-muted">Animal Sanctuary</p>
              <h4 className="text-2xl font-black font-sans text-charcoal mt-0.5">
                {animalsSaved} Spared
              </h4>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-charcoal-muted pt-2 border-t border-gray-50 leading-relaxed font-body">
            Individual animal lives spared directly from systemic crates, artificial confinement, and terminal slaughterhouses.
          </div>
        </div>

        {/* Metric 2: Carbon dioxide emissions */}
        <div className="bg-cream-card rounded-xl p-4 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-2 right-2 opacity-5 font-bold text-3xl">☁️</div>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-emerald-deep/10 text-emerald-deep flex items-center justify-center">
              <Wind className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-charcoal-muted">CO2 Abatement</p>
              <h4 className="text-2xl font-black font-sans text-emerald-deep mt-0.5">
                {co2SavedLbs.toLocaleString()} lbs
              </h4>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-charcoal-muted pt-2 border-t border-gray-50 leading-relaxed font-body">
            Greenhouse gas output avoided. Equal to preserving about <strong>{drivingMilesCo2.toLocaleString()} miles</strong> of standard passenger vehicle travel.
          </div>
        </div>

        {/* Metric 3: Fresh Water savings */}
        <div className="bg-cream-card rounded-xl p-4 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-2 right-2 opacity-5 font-bold text-3xl">💧</div>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <Droplet className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-charcoal-muted">Aquifer Relief</p>
              <h4 className="text-2xl font-black font-sans text-blue-800 mt-0.5">
                {waterSavedGallons.toLocaleString()} Gal
              </h4>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-charcoal-muted pt-2 border-t border-gray-50 leading-relaxed font-body">
            Pristine water saved. Matches the ecological equivalent of taking <strong>{showerEquivalents.toLocaleString()} long hot showers</strong> off the grid.
          </div>
        </div>

        {/* Metric 4: Deforestation prevented */}
        <div className="bg-cream-card rounded-xl p-4 border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-2 right-2 opacity-5 font-bold text-3xl">🌳</div>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
              <Trees className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-charcoal-muted">Forest Canopy</p>
              <h4 className="text-2xl font-black font-sans text-amber-900 mt-0.5">
                {forestSqFt.toLocaleString()} sq ft
              </h4>
            </div>
          </div>
          <div className="mt-3 text-[11px] text-charcoal-muted pt-2 border-t border-gray-50 leading-relaxed font-body">
            Wild forest protected. Roughly equal to protecting about <strong>{(forestSqFt / 2800).toFixed(2)}</strong> standard tennis courts of natural growth.
          </div>
        </div>

      </div>

      {/* Immediate conversion link block */}
      <div className="mt-6 p-4 rounded-xl bg-emerald-deep/5 border border-emerald-deep/15 flex items-center gap-3">
        <Info className="h-4 w-4 text-emerald-deep shrink-0 sm:block hidden" />
        <div className="text-xs">
          <span className="font-bold text-emerald-deep">Compounding Action Multiplier:</span>
          {" "}By joining the 30-Day Vegan Challenge or donating to key advocate flyers, you help scale these savings mathematically by guiding more families onto plant-based menus!
        </div>
      </div>

    </div>
  );
}
