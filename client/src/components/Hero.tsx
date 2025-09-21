"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/Schweitzer_mountain_landscape_1511a02e.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          filter: 'brightness(0.5) saturate(1.3) contrast(1.1)'
        }}
      />
      
      {/* Overlay gradient - darker to prevent washout */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/50 to-background/70" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="space-y-8"
        >
          {/* Broadway lights effect */}
          <motion.h1 
            className="text-6xl md:text-8xl font-serif font-bold text-primary-foreground relative"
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