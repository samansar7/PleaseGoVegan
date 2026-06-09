import React, { useState } from "react";
import { TESTIMONIALS_DATA } from "../data";
import { ChevronLeft, ChevronRight, Star, Heart, Quote } from "lucide-react";

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = TESTIMONIALS_DATA[currentIndex];

  return (
    <div className="bg-cream-dark py-12 px-4 sm:px-6 lg:px-8 rounded-3xl border border-emerald-deep/5 relative overflow-hidden" id="testimonials-carousel">
      {/* Visual Quote mark backdrops */}
      <div className="absolute top-6 left-6 text-emerald-deep/5 font-serif text-[180px] leading-none pointer-events-none select-none">
        “
      </div>

      <div className="mx-auto max-w-4xl relative z-10">
        
        {/* Section title inside container */}
        <div className="text-center mb-8">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#d9534f] bg-white border border-[#d9534f]/10 px-3 py-1 rounded-full inline-block">
            Social Proof & Easy Swaps
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-charcoal font-sans mt-2 tracking-tight">
            “It was easier than I ever thought.”
          </h3>
          <p className="text-xs text-charcoal-muted mt-1 max-w-md mx-auto font-body">
            Real stories of people who took the challenge. Read how uncomplicated food swaps can unlock premium vitality.
          </p>
        </div>

        {/* Carousel Slide Card container */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg shadow-charcoal/5 border border-gray-100 flex flex-col md:flex-row gap-6 items-center transition-all duration-300">
          
          {/* Left portion: Rounded headshot + details */}
          <div className="text-center md:text-left md:w-1/3 shrink-0 flex flex-col items-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-emerald-deep/20 scale-105" />
              <img
                src={activeTestimonial.image}
                alt={activeTestimonial.name}
                className="h-24 w-24 rounded-full object-cover relative z-10 border-4 border-white shadow-md"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <h4 className="text-md font-bold text-charcoal mt-3.5 leading-none">
              {activeTestimonial.name}
            </h4>
            <div className="text-xs text-charcoal-muted mt-1 inline-flex items-center gap-1.5 justify-center md:justify-start">
              <span>Age {activeTestimonial.age}</span>
              <span>•</span>
              <span>{activeTestimonial.location}</span>
            </div>

            {/* Motivational details row */}
            <div className="mt-3.5 space-y-1.5 w-full text-xs">
              <div className="bg-cream p-1.5 rounded-md flex justify-between items-center px-2.5">
                <span className="text-[10px] text-charcoal-muted uppercase font-semibold">Motivation:</span>
                <span className="font-bold text-emerald-deep text-[11px]">{activeTestimonial.primaryMotivation}</span>
              </div>
              <div className="bg-cream p-1.5 rounded-md flex justify-between items-center px-2.5">
                <span className="text-[10px] text-charcoal-muted uppercase font-semibold">Transition:</span>
                <span className="font-mono font-bold text-charcoal text-[11px]">{activeTestimonial.timeToTransition}</span>
              </div>
            </div>
          </div>

          {/* Right portion: Narrative and Ratings */}
          <div className="md:w-2/3 flex flex-col justify-between h-full">
            
            {/* Hard-coded quote bubble */}
            <div className="relative">
              <p className="text-sm text-charcoal-muted italic leading-relaxed font-body">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </p>
            </div>

            {/* Ease Rating Meter */}
            <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-muted block">Subjective Ease Rating</span>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(10)].map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-4 w-1.5 rounded-sm ${
                        i < activeTestimonial.easyScale 
                          ? "bg-emerald-deep" 
                          : "bg-gray-200"
                      }`} 
                    />
                  ))}
                  <span className="text-xs font-black text-emerald-deep font-sans ml-1.5">
                    {activeTestimonial.easyScale}/10 Ease
                  </span>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="inline-flex items-center gap-1.5 bg-emerald-deep/5 text-emerald-deep px-2.5 py-1 rounded text-[11px] font-bold border border-emerald-deep/10">
                <Star className="h-3 w-3 fill-current" />
                <span>Verified Challenge Participant</span>
              </div>
            </div>

          </div>

        </div>

        {/* Carousel Controls */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex gap-1">
            {TESTIMONIALS_DATA.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentIndex ? "w-6 bg-emerald-deep" : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              id="testimonial-prev-btn"
              onClick={prevSlide}
              className="p-2 rounded-full border border-gray-300 bg-white hover:bg-gray-100 hover:border-emerald-deep text-charcoal-muted hover:text-emerald-deep transition-all shadow-sm"
              aria-label="Previous story slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              id="testimonial-next-btn"
              onClick={nextSlide}
              className="p-2 rounded-full border border-gray-300 bg-white hover:bg-gray-100 hover:border-emerald-deep text-charcoal-muted hover:text-emerald-deep transition-all shadow-sm"
              aria-label="Next story slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
