"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface GiftWrapProps {
  onUnwrap?: () => void;
}

export default function GiftWrap({ onUnwrap }: GiftWrapProps) {
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleUnwrap = () => {
    if (!isUnwrapping) {
      setIsUnwrapping(true);
      setTimeout(() => {
        setIsComplete(true);
        onUnwrap?.();
      }, 2000);
    }
  };

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-50 cursor-pointer overflow-hidden"
          onClick={handleUnwrap}
          data-testid="gift-wrap"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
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

          {/* Floating hearts */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-primary/20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            >
              <Heart className="w-4 h-4 fill-current" />
            </motion.div>
          ))}

          {/* Sparkles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute text-accent/40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                rotate: [0, 180],
              }}
              transition={{
                duration: 2 + Math.random(),
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="w-3 h-3" />
            </motion.div>
          ))}

          {/* Main content container */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="text-center space-y-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            >
              {/* Elegant gift box */}
              <motion.div
                className="relative mx-auto flex items-center justify-center"
                animate={isUnwrapping ? {
                  scale: [1, 1.1, 0],
                  rotate: [0, 5, -5, 360],
                } : {
                  y: [-5, 5, -5],
                }}
                transition={isUnwrapping ? {
                  duration: 1.5,
                  ease: "easeInOut",
                } : {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Gift box base */}
                <div 
                  className="w-40 h-28 rounded-xl shadow-2xl relative overflow-hidden border-2 border-primary/20"
                  style={{
                    background: `
                      linear-gradient(135deg, 
                        #ff6b9d 0%, 
                        #ffa726 50%,
                        #ff8a65 100%
                      )
                    `,
                  }}
                >
                  {/* Box shine effect */}
                  <div 
                    className="absolute inset-0 opacity-40"
                    style={{
                      background: `
                        linear-gradient(135deg, 
                          transparent 20%, 
                          rgba(255,255,255,0.9) 40%, 
                          rgba(255,255,255,0.6) 60%,
                          transparent 80%
                        )
                      `
                    }}
                  />
                  
                  {/* Box pattern */}
                  <div 
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: `
                        repeating-linear-gradient(45deg, 
                          transparent, 
                          transparent 4px, 
                          rgba(255,255,255,0.2) 4px, 
                          rgba(255,255,255,0.2) 8px
                        )
                      `
                    }}
                  />
                </div>

                {/* Horizontal ribbon - constrained to box width */}
                <div 
                  className="absolute w-40 left-1/2 transform -translate-x-1/2 top-1/2 h-8 -translate-y-1/2 shadow-xl border-y border-white/20"
                  style={{
                    background: `
                      linear-gradient(to bottom, 
                        #4a90e2 0%, 
                        #357abd 50%,
                        #2868a8 100%
                      )
                    `,
                  }}
                />
                
                {/* Vertical ribbon - forms cross pattern */}
                <div 
                  className="absolute h-28 left-1/2 transform -translate-x-1/2 top-1/2 -translate-y-1/2 w-8 shadow-xl border-x border-white/20"
                  data-testid="vertical-ribbon"
                  style={{
                    background: `
                      linear-gradient(to right, 
                        #4a90e2 0%, 
                        #357abd 50%,
                        #2868a8 100%
                      )
                    `,
                  }}
                />

                {/* Beautiful bow */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="relative">
                    {/* Bow left loop */}
                    <div 
                      className="absolute -left-5 w-8 h-10 rounded-full shadow-xl transform -rotate-12 border border-white/20"
                      style={{
                        background: `
                          radial-gradient(ellipse at center, 
                            #4a90e2 0%, 
                            #357abd 70%,
                            #2868a8 100%
                          )
                        `,
                        clipPath: 'ellipse(75% 90% at 50% 50%)',
                      }}
                    />
                    
                    {/* Bow right loop */}
                    <div 
                      className="absolute -right-5 w-8 h-10 rounded-full shadow-xl transform rotate-12 border border-white/20"
                      style={{
                        background: `
                          radial-gradient(ellipse at center, 
                            #4a90e2 0%, 
                            #357abd 70%,
                            #2868a8 100%
                          )
                        `,
                        clipPath: 'ellipse(75% 90% at 50% 50%)',
                      }}
                    />
                    
                    {/* Bow center knot */}
                    <div 
                      className="w-4 h-6 rounded-lg shadow-xl relative z-10 border border-white/30"
                      style={{
                        background: `
                          linear-gradient(to bottom, 
                            #2868a8 0%, 
                            #1e5397 50%,
                            #164080 100%
                          )
                        `,
                      }}
                    />
                    
                    {/* Bow tails */}
                    <div className="absolute top-4 -left-1 w-2 h-6 bg-accent/70 rounded-b transform rotate-15 shadow-sm" />
                    <div className="absolute top-4 -right-1 w-2 h-6 bg-accent/70 rounded-b transform -rotate-15 shadow-sm" />
                  </div>
                </div>
              </motion.div>

              {/* Title */}
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <motion.h1 
                  className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight"
                  animate={!isUnwrapping ? {
                    textShadow: [
                      '0 0 0px rgba(0,0,0,0)',
                      '0 0 10px rgba(255,192,203,0.3)',
                      '0 0 0px rgba(0,0,0,0)',
                    ]
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  Krichelle Lately
                </motion.h1>
                
                <motion.p 
                  className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide"
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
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
                  animate={{
                    scale: [1, 1.05, 1],
                    borderColor: [
                      'hsl(var(--primary)/0.2)',
                      'hsl(var(--primary)/0.4)',
                      'hsl(var(--primary)/0.2)',
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Heart className="w-5 h-5 text-primary fill-current" />
                  <span className="text-primary font-medium">Click anywhere to unwrap</span>
                  <Heart className="w-5 h-5 text-primary fill-current" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Unwrap animation overlay */}
          <AnimatePresence>
            {isUnwrapping && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Beautiful shaped confetti burst */}
                {[...Array(60)].map((_, i) => {
                  const confettiTypes = ['heart', 'petal', 'sparkle', 'tiny-heart'];
                  const type = confettiTypes[i % 4];
                  const colors = ['#ffffff', '#ff1744', '#ffcdd2', '#fff3e0', '#fce4ec'];
                  const color = colors[i % colors.length];
                  
                  return (
                    <motion.div
                      key={`confetti-${i}`}
                      className="absolute"
                      style={{
                        left: '50%',
                        top: '50%',
                      }}
                      animate={{
                        x: (Math.random() - 0.5) * 1000,
                        y: (Math.random() - 0.5) * 1000,
                        rotate: Math.random() * 1080,
                        opacity: [1, 1, 0.8, 0],
                        scale: [0.8, 1.2, 1, 0.6],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 1,
                        ease: "easeOut",
                        delay: Math.random() * 0.8,
                      }}
                    >
                      {type === 'heart' && (
                        <div 
                          className="w-4 h-4 relative"
                          style={{ 
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                          }}
                        >
                          <div 
                            className="w-3 h-3 absolute"
                            style={{
                              backgroundColor: color,
                              transform: 'rotate(-45deg)',
                              borderRadius: '0 0 0 2px'
                            }}
                          />
                          <div 
                            className="w-2 h-2 rounded-full absolute -top-1 left-0"
                            style={{ backgroundColor: color }}
                          />
                          <div 
                            className="w-2 h-2 rounded-full absolute top-0 left-1"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                      )}
                      {type === 'petal' && (
                        <div 
                          className="w-3 h-6 relative"
                          style={{ 
                            backgroundColor: color,
                            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                            filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.1))'
                          }}
                        />
                      )}
                      {type === 'sparkle' && (
                        <div className="relative w-4 h-4">
                          <div 
                            className="absolute inset-0"
                            style={{
                              background: `linear-gradient(45deg, transparent 30%, ${color} 50%, transparent 70%)`
                            }}
                          />
                          <div 
                            className="absolute inset-0"
                            style={{
                              background: `linear-gradient(-45deg, transparent 30%, ${color} 50%, transparent 70%)`
                            }}
                          />
                        </div>
                      )}
                      {type === 'tiny-heart' && (
                        <div 
                          className="w-2 h-2 relative"
                          style={{ 
                            filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))'
                          }}
                        >
                          <div 
                            className="w-2 h-2 absolute"
                            style={{
                              backgroundColor: color,
                              transform: 'rotate(-45deg)',
                              borderRadius: '0 0 0 1px'
                            }}
                          />
                          <div 
                            className="w-1 h-1 rounded-full absolute -top-0.5 left-0"
                            style={{ backgroundColor: color }}
                          />
                          <div 
                            className="w-1 h-1 rounded-full absolute top-0 left-0.5"
                            style={{ backgroundColor: color }}
                          />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}