"use client";

import { useState } from "react";
import GiftWrap from "@/components/GiftWrap";
import Hero from "@/components/Hero";
import QuoteTrio from "@/components/QuoteTrio";
import Articles from "@/components/Articles";
import SocialFeed from "@/components/SocialFeed";
import Slides from "@/components/Slides";
import Dedication from "@/components/Dedication";
import FloatingElements from "@/components/FloatingElements";

export default function Home() {
  const [showGift, setShowGift] = useState(true);

  const handleUnwrap = () => {
    // Add a slight delay to allow the unwrapping animation to complete
    setTimeout(() => {
      setShowGift(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {showGift && <GiftWrap onUnwrap={handleUnwrap} />}
      
      {!showGift && (
        <main className="relative">
          <FloatingElements />
          <Hero />
          <QuoteTrio />
          <Articles />
          <SocialFeed />
          <Slides />
          <Dedication />
        </main>
      )}
    </div>
  );
}