"use client";

import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import heroImage from "@assets/generated_images/Schweitzer_mountain_landscape_1511a02e.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Top decoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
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
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-4 w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="space-y-8"
        >
          {/* Broadway lights effect */}
          <motion.h1 
            className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold text-primary-foreground relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1 }}
            data-testid="hero-title"
          >
            <motion.span
              className="inline-block"
              animate={{ 
                textShadow: [
                  "0 0 20px #4a7c59, 0 0 30px #4a7c59, 0 0 40px #4a7c59",
                  "0 0 10px #4a7c59, 0 0 20px #4a7c59, 0 0 30px #4a7c59",
                  "0 0 20px #4a7c59, 0 0 30px #4a7c59, 0 0 40px #4a7c59"
                ]
              }}
              transition={{ 
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut"
              }}
            >
              Krichelle.com
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-primary-foreground/90 font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            data-testid="hero-subtitle"
          >
            Mountain roots, musical soul, mother's heart.
          </motion.p>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        data-testid="scroll-indicator"
      >
        <ChevronDown className="w-8 h-8 text-primary" />
      </motion.div>
    </section>
  );
}