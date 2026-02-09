'use client';  // ← Very important! This makes it a Client Component

import { useEffect } from 'react';

export default function InstagramFeed() {
  useEffect(() => {
    // Load the Common Ninja script dynamically (only once)
    const script = document.createElement('script');
    script.src = 'https://cdn.commoninja.com/sdk/latest/commonninja.js';
    script.defer = true;
    script.async = true;

    // Only add if not already present (prevents duplicates)
    if (!document.querySelector(`script[src="${script.src}"]`)) {
      document.body.appendChild(script);
    }

    // Optional: cleanup when component unmounts
    return () => {
      // You can remove it if you want, but usually not necessary
      // document.body.removeChild(script);
    };
  }, []);  // Empty array = runs only once on mount

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-10">
      {/* Your heading - customize with Tailwind */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">
        Follow Us on Instagram
      </h2>

      {/* Paste YOUR div here – this is where the feed appears */}
      <div className="commonninja_component pid-89ec07aa-a491-45df-95ca-ad961338b2b1">



        HI
      </div>

    </div>
  );
}