// src/components/AdsSection.jsx
import React from "react";
import useActiveAds from "../hooks/useActiveAds";
import AdCard from "./AdCard";
import Skeleton from "./Skeleton";
import ErrorState from "./ErrorState";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function AdsSection() {
  const { ads, loading, error, retry } = useActiveAds();
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const amount = direction === "left" ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="mb-8" role="status" aria-label="Loading sponsored products">
        <Skeleton className="mb-3 h-6 w-48" />
        <div className="flex gap-4 overflow-hidden">
          {[0, 1, 2].map((item) => (
            <Skeleton key={item} className="h-52 w-64 shrink-0 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="mb-8">
        <ErrorState
          title="Sponsored products couldn't be loaded"
          message="Reload to try loading sponsored products again."
          onRetry={retry}
        />
      </div>
    );
  }
  if (ads.length === 0) return null; // Hide if no ads

  return (
    <div className="relative mb-8">
      <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
        <span className="text-yellow-500">✦</span> Sponsored Products
      </h3>
      <div className="relative group">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronLeft size={24} className="text-gray-600" />
        </button>
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 scrollbar-hide snap-x snap-mandatory pb-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {ads.map((ad) => (
            <div key={ad._id} className="snap-start">
              <AdCard ad={ad} />
            </div>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronRight size={24} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
}