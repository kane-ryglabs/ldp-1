'use client';

import { lazy, Suspense } from 'react';
import Section1 from "@/components/features/Section1";
import Section2 from "@/components/features/Section2";
import { useSmoothScroll } from "./useSmoothScroll";
import StarField from '@/components/ui/StarField';

// Lazy load heavy components
const Section3 = lazy(() => import("@/components/features/Section3"));
const Section4 = lazy(() => import("@/components/features/Section4"));

export default function Home() {
  const { currentSection, isScrolling, scrollToNext, scrollToPrevious } = useSmoothScroll();

  return (
    <div className="font-sans min-h-screen w-full overflow-x-hidden">
      <StarField />
      <Section1 />
      <Section2 />
      <Suspense fallback={
        <div className="h-screen flex items-center justify-center bg-gray-900">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-400"></div>
        </div>
      }>
        <Section3 />
      </Suspense>
      <Suspense fallback={
        <div className="h-screen flex items-center justify-center bg-gray-900">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-400"></div>
        </div>
      }>
        <Section4 />
      </Suspense>

      {/* Navigation buttons */}
      <div className="fixed right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-2 md:gap-4">
        <button
          onClick={scrollToPrevious}
          disabled={currentSection === 0 || isScrolling}
          className="w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          ↑
        </button>
        <button
          onClick={scrollToNext}
          disabled={currentSection === 3 || isScrolling}
          className="w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        >
          ↓
        </button>
      </div>

      {/* Section indicator */}
      <div className="fixed left-4 md:left-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-1 md:gap-2">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 cursor-pointer ${currentSection === index
              ? 'bg-green-400 scale-125 shadow-lg shadow-green-400/50'
              : 'bg-white/30 hover:bg-white/50'
              }`}
            onClick={() => {
              if (index === 0) scrollToPrevious();
              else if (index === 3) scrollToNext();
            }}
          />
        ))}
      </div>
    </div>
  );
}
