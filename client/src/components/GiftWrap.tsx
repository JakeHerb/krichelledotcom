"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Heart } from "lucide-react";

interface GiftWrapProps {
  onUnwrap?: () => void;
}

export default function GiftWrap({ onUnwrap }: GiftWrapProps) {
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const lottieRef = useRef<any>(null);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleUnwrap = useCallback(() => {
    if (!isUnwrapping && lottieRef.current) {
      setIsUnwrapping(true);
      // Play the animation once
      lottieRef.current.play();
    }
  }, [isUnwrapping]);

  const handleComplete = useCallback(() => {
    setIsComplete(true);
    onUnwrap?.();
  }, [onUnwrap]);

  const dotLottieRefCallback = useCallback((dotLottie: any) => {
    lottieRef.current = dotLottie;
    
    if (dotLottie) {
      // Start on first frame and pause
      dotLottie.pause();
      dotLottie.setFrame(0);
      
      // Add event listeners
      dotLottie.addEventListener('complete', handleComplete);
    }
  }, [handleComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-50 cursor-pointer overflow-hidden"
          onClick={handleUnwrap}
          data-testid="gift-wrap"
          initial={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Romantic gradient background */}
          <div 
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 20% 80%, rgba(255, 192, 203, 0.3) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(255, 182, 193, 0.2) 0%, transparent 50%),
                radial-gradient(circle at 40% 40%, rgba(255, 218, 185, 0.2) 0%, transparent 50%),
                linear-gradient(135deg, 
                  rgba(255, 240, 245, 1) 0%, 
                  rgba(255, 228, 225, 0.9) 30%,
                  rgba(255, 218, 185, 0.8) 60%,
                  rgba(255, 192, 203, 0.7) 100%
                )
              `
            }}
          />

          {/* Main content container */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="text-center space-y-8"
              initial={prefersReducedMotion ? { opacity: 0 } : { scale: 0.8, opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0.5 : 1, delay: 0.5, ease: "easeOut" }}
            >
              {/* Lottie Animation */}
              <motion.div
                className="relative mx-auto flex items-center justify-center"
                animate={!isUnwrapping && !prefersReducedMotion ? {
                  y: [-10, 10, -10],
                } : {}}
                transition={!isUnwrapping && !prefersReducedMotion ? {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                } : {}}
              >
                <DotLottieReact
                  src="/gift-animation.lottie"
                  style={{ 
                    width: '300px', 
                    height: '300px',
                    filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.3))'
                  }}
                  autoplay={false}
                  loop={false}
                  dotLottieRefCallback={dotLottieRefCallback}
                  data-testid="gift-lottie-animation"
                />
              </motion.div>

              {/* Title */}
              <motion.div
                className="space-y-4"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.5 : 0.8, delay: 1 }}
              >
                <motion.h1 
                  className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight"
                  animate={!isUnwrapping && !prefersReducedMotion ? {
                    textShadow: [
                      '0 0 0px rgba(0,0,0,0)',
                      '0 0 10px rgba(255,192,203,0.3)',
                      '0 0 0px rgba(0,0,0,0)',
                    ]
                  } : {}}
                  transition={prefersReducedMotion ? {} : {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  Krichelle Lately
                </motion.h1>
                
                <motion.p 
                  className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide"
                  animate={prefersReducedMotion ? {} : {
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={prefersReducedMotion ? {} : {
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={prefersReducedMotion ? { opacity: 0.85 } : {}}
                >
                  A Love Letter • 12 Years Strong
                </motion.p>
              </motion.div>

              {/* Click to reveal */}
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.5 }}
              >
                <motion.div
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/20"
                  animate={prefersReducedMotion ? {} : {
                    scale: [1, 1.05, 1],
                    borderColor: [
                      'hsl(var(--primary)/0.2)',
                      'hsl(var(--primary)/0.4)',
                      'hsl(var(--primary)/0.2)',
                    ]
                  }}
                  transition={prefersReducedMotion ? {} : {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={prefersReducedMotion ? {
                    borderColor: 'hsl(var(--primary)/0.3)'
                  } : {}}
                >
                  <Heart className="w-5 h-5 text-primary fill-current" />
                  <span className="text-primary font-medium">Click anywhere to unwrap</span>
                  <Heart className="w-5 h-5 text-primary fill-current" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}