'use client';

import Section1 from "@/components/features/Section1";
import Section2 from "@/components/features/Section2";
import { useSmoothScroll } from "./useSmoothScroll";

export default function Home() {
  const { currentSection, isScrolling, scrollToNext, scrollToPrevious } = useSmoothScroll();

  return (
    <div className="font-sans min-h-screen w-full">
      <Section1 />
      <Section2 />

      {/* Navigation buttons */}
      <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-4">
        <button
          onClick={scrollToPrevious}
          disabled={currentSection === 0 || isScrolling}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ↑
        </button>
        <button
          onClick={scrollToNext}
          disabled={currentSection === 1 || isScrolling}
          className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ↓
        </button>
      </div>

      {/* Section indicator */}
      <div className="fixed left-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-2">
        {[0, 1].map((index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSection === index
              ? 'bg-white scale-125'
              : 'bg-white/30 hover:bg-white/50'
              }`}
          />
        ))}
      </div>
    </div>
  );
}
