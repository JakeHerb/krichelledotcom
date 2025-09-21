"use client";

import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { useMemo } from "react";
import heroImage from "@assets/generated_images/Schweitzer_mountain_landscape_1511a02e.png";

export default function Hero() {
  // Generate stable particle configurations
  const particleConfigs = useMemo(() => {
    // Use larger counts and rely on CSS responsive classes to show/hide extras
    const heartCount = 8;
    const petalCount = 12; 
    const sparkleCount = 15;
    
    const configs = {
      // Snowflakes - delicate and graceful, staying well within viewport bounds
      snowflakes: Array.from({ length: heartCount }, (_, i) => ({
        left: 15 + Math.random() * 70,  // Keep 15% margin on each side
        top: 15 + Math.random() * 70,   // Keep 15% margin on top/bottom  
        duration: 8 + Math.random() * 4,
        delay: Math.random() * 5,
      })),
      // Flowers - romantic and beautiful, positioned safely
      flowers: Array.from({ length: petalCount }, (_, i) => ({
        left: 20 + Math.random() * 60,  // Even safer margins for flowers
        top: 20 + Math.random() * 60,
        duration: 12 + Math.random() * 6,
        delay: Math.random() * 8,
      })),
      // Light sparkles - tiny and magical, well contained
      sparkles: Array.from({ length: sparkleCount }, (_, i) => ({
        left: 15 + Math.random() * 70,  // Keep 15% margin on each side for consistency
        top: 15 + Math.random() * 70,
        duration: 6 + Math.random() * 4,
        delay: Math.random() * 6,
      })),
    };
    
    return configs;
  }, []);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Top decoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.5 : 1.5, delay: 0.2 }}
          className="text-primary/20"
        >
          <Sparkles className="w-8 h-8" />
        </motion.div>
      </div>
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          filter: 'brightness(0.5) saturate(1.3) contrast(1.1)'
        }}
      />
      
      {/* Dark overlay for text contrast - no white background bleeding */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />
      
      {/* Floating romantic elements - only if motion is not reduced */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none z-[5]">
          {/* Floating snowflakes */}
          {particleConfigs.snowflakes.map((config, i) => (
            <motion.div
              key={`hero-snowflake-${i}`}
              className={`absolute text-white/25 will-change-transform ${i >= 4 ? 'hidden md:block' : ''}`}
              style={{
                left: `${config.left}%`,
                top: `${config.top}%`,
              }}
              animate={{
                x: [0, 15, 0, -10, 0],    // Reduced movement to stay on screen
                y: [0, -20, 0, 10, 0],    // Gentle vertical drift
                rotate: [0, 60, -30, 90, 0],  // Snowflake rotation
                scale: [0.8, 1.1, 0.9, 1.2, 0.8],
                opacity: [0.3, 0.6, 0.4, 0.8, 0.3],
              }}
              transition={{
                duration: config.duration,
                repeat: Infinity,
                delay: config.delay,
                ease: "easeInOut",
              }}
            >
              {/* Beautiful CSS snowflake */}
              <div className="relative w-3 h-3 md:w-4 md:h-4">
                {/* Main cross */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-0.5 bg-current rounded-full"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-0.5 h-full bg-current rounded-full"></div>
                </div>
                {/* Diagonal cross */}
                <div className="absolute inset-0 flex items-center justify-center rotate-45">
                  <div className="w-full h-px bg-current rounded-full"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center rotate-45">
                  <div className="w-px h-full bg-current rounded-full"></div>
                </div>
                {/* Small decorative dots */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-0.5 bg-current rounded-full"></div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0.5 h-0.5 bg-current rounded-full"></div>
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-0.5 h-0.5 bg-current rounded-full"></div>
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0.5 h-0.5 bg-current rounded-full"></div>
              </div>
            </motion.div>
          ))}

          {/* Floating flowers */}
          {particleConfigs.flowers.map((config, i) => (
            <motion.div
              key={`hero-flower-${i}`}
              className={`absolute text-pink-200/40 will-change-transform ${i >= 6 ? 'hidden md:block' : ''}`}
              style={{
                left: `${config.left}%`,
                top: `${config.top}%`,
              }}
              animate={{
                x: [0, 20, -10, 15, 0],    // Reduced movement
                y: [0, -15, 5, -10, 0],    // Gentle sway
                rotate: [0, 45, -22, 67, 0], // Delicate rotation
                scale: [0.7, 1.1, 0.8, 1.2, 0.7],
                opacity: [0.4, 0.7, 0.3, 0.6, 0.4],
              }}
              transition={{
                duration: config.duration,
                repeat: Infinity,
                delay: config.delay,
                ease: "easeInOut",
              }}
            >
              {/* Beautiful CSS flower */}
              <div className="relative w-3 h-3 md:w-4 md:h-4">
                {/* Flower petals - 5 petals in a circle */}
                <div className="absolute inset-0">
                  {[0, 72, 144, 216, 288].map((rotation, petalIndex) => (
                    <div
                      key={petalIndex}
                      className="absolute top-0 left-1/2 origin-bottom transform -translate-x-1/2"
                      style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
                    >
                      <div 
                        className="w-1 h-2 bg-current rounded-full"
                        style={{ borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}
                      ></div>
                    </div>
                  ))}
                </div>
                {/* Flower center */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-yellow-200/60 rounded-full"></div>
              </div>
            </motion.div>
          ))}

          {/* Drifting sparkles */}
          {particleConfigs.sparkles.map((config, i) => (
            <motion.div
              key={`hero-sparkle-${i}`}
              className={`absolute text-white/30 will-change-transform ${i >= 8 ? 'hidden md:block' : ''}`}
              style={{
                left: `${config.left}%`,
                top: `${config.top}%`,
              }}
              animate={{
                x: [0, 12, -6, 8, 0],      // Much smaller movement
                y: [0, -18, 8, -12, 0],    // Contained vertical drift
                opacity: [0.2, 1, 0.4, 0.8, 0.2],
                scale: [0.3, 1, 0.6, 1.2, 0.3],
                rotate: [0, 90, 180, 270, 360],
              }}
              transition={{
                duration: config.duration,
                repeat: Infinity,
                delay: config.delay,
                ease: "easeInOut",
              }}
            >
              {/* Delicate CSS sparkle */}
              <div className="relative w-2 h-2 md:w-3 md:h-3">
                {/* Four-pointed star */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-px bg-current"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-px h-full bg-current"></div>
                </div>
                {/* Small center dot */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-0.5 h-0.5 bg-current rounded-full"></div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-12 md:px-4 w-full max-w-4xl mx-auto">
        {/* Decorative border frame */}
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 1 : 2, delay: 2 }}
        >
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-white/20 rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-white/20 rounded-tr-lg" />
          <div className="absolute bottom-16 left-0 w-16 h-16 border-l-2 border-b-2 border-white/20 rounded-bl-lg" />
          <div className="absolute bottom-16 right-0 w-16 h-16 border-r-2 border-b-2 border-white/20 rounded-br-lg" />
          
          {/* Side sparkles */}
          <motion.div 
            className="absolute top-1/2 -left-8 transform -translate-y-1/2"
            animate={prefersReducedMotion ? {} : { rotate: [0, 360] }}
            transition={prefersReducedMotion ? {} : { duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-6 h-6 text-white/30" />
          </motion.div>
          <motion.div 
            className="absolute top-1/2 -right-8 transform -translate-y-1/2"
            animate={prefersReducedMotion ? {} : { rotate: [360, 0] }}
            transition={prefersReducedMotion ? {} : { duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-6 h-6 text-white/30" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 50 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.5 : 1, delay: 0.5 }}
          className="space-y-8 relative"
        >
          {/* Broadway lights effect */}
          <motion.h1 
            className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold text-primary-foreground relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1 }}
            data-testid="hero-title"
          >
            {/* Text background glow */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-lg"
              animate={prefersReducedMotion ? {} : { opacity: [0, 0.3, 0] }}
              transition={prefersReducedMotion ? {} : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <motion.span
              className="inline-block relative z-10 hero-title-glow"
              animate={prefersReducedMotion ? {} : { 
                textShadow: [
                  "0 0 20px #4a7c59, 0 0 30px #4a7c59, 0 0 40px #4a7c59",
                  "0 0 10px #4a7c59, 0 0 20px #4a7c59, 0 0 30px #4a7c59",
                  "0 0 20px #4a7c59, 0 0 30px #4a7c59, 0 0 40px #4a7c59"
                ]
              }}
              transition={prefersReducedMotion ? {} : { 
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut"
              }}
              style={{
                textShadow: "0 0 20px #4a7c59, 0 0 30px #4a7c59, 0 0 40px #4a7c59"
              }}
            >
              Krichelle.com
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-primary-foreground/90 font-light relative"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.5 : 1, delay: 1.5 }}
            data-testid="hero-subtitle"
          >
            {/* Decorative flourishes - hidden on mobile to prevent off-screen positioning */}
            <motion.span 
              className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-white/40 hidden sm:block"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.5 : 1, delay: 2 }}
            >
              ❋
            </motion.span>
            <motion.span 
              className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-white/40 hidden sm:block"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.5 : 1, delay: 2 }}
            >
              ❋
            </motion.span>
            
            Mountain roots, musical soul, mother's heart.
          </motion.p>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={prefersReducedMotion ? {} : { y: [0, 10, 0] }}
        transition={prefersReducedMotion ? {} : { repeat: Infinity, duration: 2 }}
        data-testid="scroll-indicator"
      >
        <ChevronDown className="w-8 h-8 text-primary" />
      </motion.div>
    </section>
  );
}