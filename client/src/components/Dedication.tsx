"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DEDICATION } from "../../../content/content";
import Section from "./Section";
import { X } from "lucide-react";

export default function Dedication() {
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const handleCoordinatesClick = () => {
    setClickCount(prev => {
      const newCount = prev + 1;
      if (newCount === 3) {
        setShowEasterEgg(true);
        return 0; // Reset counter
      }
      return newCount;
    });

    // Reset click count after 2 seconds if not completed
    setTimeout(() => {
      setClickCount(prev => prev > 0 ? 0 : prev);
    }, 2000);
  };

  return (
    <Section fullBleed className="relative min-h-screen flex items-center justify-center">
      {/* Background - using a gradient for now, could be replaced with a hero image */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/10" />
      
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-4xl px-4 space-y-8"
        data-testid="dedication-content"
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {DEDICATION.headline}
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {DEDICATION.body}
        </motion.p>
        
        {/* Easter egg coordinates */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="pt-8"
        >
          <button
            onClick={handleCoordinatesClick}
            className="text-sm text-muted-foreground/60 hover:text-primary transition-colors cursor-pointer font-mono tracking-wider"
            data-testid="coordinates-easter-egg"
          >
            {DEDICATION.coordinates}
          </button>
          
          {clickCount > 0 && clickCount < 3 && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-muted-foreground/40 mt-2"
            >
              {clickCount}/3
            </motion.p>
          )}
        </motion.div>
      </motion.div>

      {/* Easter egg modal */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setShowEasterEgg(false)}
            data-testid="easter-egg-modal"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-card border border-card-border rounded-lg p-8 max-w-md w-full text-center space-y-6 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowEasterEgg(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-background/80 transition-colors"
                data-testid="easter-egg-close"
              >
                <X className="w-4 h-4" />
              </button>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="text-4xl">💝</div>
                <p className="text-2xl font-serif font-medium text-card-foreground">
                  {DEDICATION.hiddenNote}
                </p>
                <p className="text-sm text-muted-foreground">
                  — Jake
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}