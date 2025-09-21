"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
// No longer need the PNG import - using 3D CSS gift box

interface GiftWrapProps {
  onUnwrap?: () => void;
}

export default function GiftWrap({ onUnwrap }: GiftWrapProps) {
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Generate stable configurations for all animated elements
  const animationConfigs = useMemo(() => {
    // Use larger counts and rely on CSS responsive classes to show/hide extras
    const confettiCount = 60;
    const heartCount = 12;
    const sparkleCount = 20;
    
    const configs = {
      confetti: Array.from({ length: confettiCount }, (_, i) => {
        const confettiTypes = ['heart', 'petal', 'sparkle', 'tiny-heart'];
        const type = confettiTypes[i % 4];
        const colors = ['#ffffff', '#ff1744', '#ffcdd2', '#fff3e0', '#fce4ec'];
        const color = colors[i % colors.length];
        
        return {
          type,
          color,
          x: (Math.random() - 0.5) * 1000,
          y: (Math.random() - 0.5) * 1000,
          rotate: Math.random() * 1080,
          duration: 2 + Math.random() * 1,
          delay: Math.random() * 0.8,
        };
      }),
      hearts: Array.from({ length: heartCount }, (_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 3 + Math.random() * 2,
        delay: Math.random() * 2,
      })),
      sparkles: Array.from({ length: sparkleCount }, (_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 2 + Math.random(),
        delay: Math.random() * 3,
      })),
    };
    
    return configs;
  }, []);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;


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

          {/* Floating hearts - only if motion is not reduced */}
          {!prefersReducedMotion && animationConfigs.hearts.map((config, i) => (
            <motion.div
              key={i}
              className={`absolute text-primary/20 will-change-transform ${i >= 6 ? 'hidden md:block' : ''}`}
              style={{
                left: `${config.left}%`,
                top: `${config.top}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: config.duration,
                repeat: Infinity,
                delay: config.delay,
                ease: "easeInOut",
              }}
            >
              <Heart className="w-3 h-3 md:w-4 md:h-4 fill-current" />
            </motion.div>
          ))}

          {/* Sparkles - only if motion is not reduced */}
          {!prefersReducedMotion && animationConfigs.sparkles.map((config, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className={`absolute text-accent/40 will-change-transform ${i >= 10 ? 'hidden md:block' : ''}`}
              style={{
                left: `${config.left}%`,
                top: `${config.top}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                rotate: [0, 180],
              }}
              transition={{
                duration: config.duration,
                repeat: Infinity,
                delay: config.delay,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="w-2 h-2 md:w-3 md:h-3" />
            </motion.div>
          ))}

          {/* Main content container */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="text-center space-y-8"
              initial={prefersReducedMotion ? { opacity: 0 } : { scale: 0.8, opacity: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0.5 : 1, delay: 0.5, ease: "easeOut" }}
            >
              {/* Elegant gift box */}
              <motion.div
                className="relative mx-auto flex items-center justify-center"
                animate={isUnwrapping ? (prefersReducedMotion ? {
                  opacity: [1, 0],
                } : {
                  scale: [1, 1.1, 0],
                  rotate: [0, 5, -5, 360],
                }) : prefersReducedMotion ? {} : {
                  y: [-5, 5, -5],
                }}
                transition={isUnwrapping ? {
                  duration: prefersReducedMotion ? 1 : 1.5,
                  ease: "easeInOut",
                } : prefersReducedMotion ? {} : {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
{/* 3D CSS Gift Box */}
                <div 
                  className="w-48 h-48 md:w-56 md:h-56 relative preserve-3d"
                  style={{ 
                    perspective: '800px',
                    filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.3))'
                  }}
                  data-testid="gift-box-3d"
                >
                  {/* Gift Box Base */}
                  <div 
                    className="absolute inset-0 preserve-3d transition-transform duration-1000"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isUnwrapping ? 'rotateX(-15deg) rotateY(25deg)' : 'rotateX(5deg) rotateY(-5deg)'
                    }}
                  >
                    {/* Box Bottom */}
                    <div 
                      className="absolute w-32 h-32 md:w-40 md:h-40 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                      style={{
                        background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #1d4ed8 100%)',
                        transform: 'translateX(-50%) translateY(-50%) translateZ(-20px)',
                        borderRadius: '4px',
                        border: '2px solid #1e40af'
                      }}
                    ></div>
                    
                    {/* Box Top (lid) */}
                    <motion.div 
                      className="absolute w-32 h-32 md:w-40 md:h-40 left-1/2 top-1/2"
                      style={{
                        background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #1d4ed8 100%)',
                        transformOrigin: 'center bottom',
                        borderRadius: '4px',
                        border: '2px solid #1e40af'
                      }}
                      animate={isUnwrapping ? {
                        transform: 'translateX(-50%) translateY(-70%) translateZ(20px) rotateX(-120deg)',
                        opacity: 0.7
                      } : {
                        transform: 'translateX(-50%) translateY(-50%) translateZ(20px) rotateX(0deg)',
                        opacity: 1
                      }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    ></motion.div>
                    
                    {/* Box Front Face */}
                    <div 
                      className="absolute w-32 h-10 md:w-40 md:h-12 left-1/2 bottom-1/2"
                      style={{
                        background: 'linear-gradient(180deg, #1e40af 0%, #1e3a8a 100%)',
                        transform: 'translateX(-50%) translateY(50%) rotateX(90deg)',
                        transformOrigin: 'center bottom',
                        borderRadius: '0 0 4px 4px'
                      }}
                    ></div>
                    
                    {/* Box Back Face */}
                    <div 
                      className="absolute w-32 h-10 md:w-40 md:h-12 left-1/2 top-1/2"
                      style={{
                        background: 'linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)',
                        transform: 'translateX(-50%) translateY(-50%) translateZ(-40px) rotateX(90deg)',
                        transformOrigin: 'center bottom',
                        borderRadius: '0 0 4px 4px'
                      }}
                    ></div>
                    
                    {/* Box Left Face */}
                    <div 
                      className="absolute w-10 h-32 md:w-12 md:h-40 left-1/2 top-1/2"
                      style={{
                        background: 'linear-gradient(90deg, #1e3a8a 0%, #1e40af 100%)',
                        transform: 'translateX(-170%) translateY(-50%) translateZ(-10px) rotateY(90deg)',
                        transformOrigin: 'right center',
                        borderRadius: '4px 0 0 4px'
                      }}
                    ></div>
                    
                    {/* Box Right Face */}
                    <div 
                      className="absolute w-10 h-32 md:w-12 md:h-40 right-1/2 top-1/2"
                      style={{
                        background: 'linear-gradient(90deg, #1e40af 0%, #1e3a8a 100%)',
                        transform: 'translateX(170%) translateY(-50%) translateZ(-10px) rotateY(-90deg)',
                        transformOrigin: 'left center',
                        borderRadius: '0 4px 4px 0'
                      }}
                    ></div>
                    
                    {/* Golden Ribbon - Horizontal */}
                    <div 
                      className="absolute w-36 h-4 md:w-44 md:h-5 left-1/2 top-1/2"
                      style={{
                        background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 50%, #fbbf24 100%)',
                        transform: 'translateX(-50%) translateY(-50%) translateZ(25px)',
                        borderRadius: '2px',
                        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.3), 0 2px 4px rgba(0,0,0,0.2)'
                      }}
                    ></div>
                    
                    {/* Golden Ribbon - Vertical */}
                    <div 
                      className="absolute w-4 h-36 md:w-5 md:h-44 left-1/2 top-1/2"
                      style={{
                        background: 'linear-gradient(45deg, #ffd700 0%, #ffed4e 50%, #fbbf24 100%)',
                        transform: 'translateX(-50%) translateY(-50%) translateZ(26px)',
                        borderRadius: '2px',
                        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.3), 0 2px 4px rgba(0,0,0,0.2)'
                      }}
                    ></div>
                    
                    {/* Golden Bow */}
                    <motion.div 
                      className="absolute left-1/2 top-1/2 w-8 h-6 md:w-10 md:h-8"
                      style={{
                        transform: 'translateX(-50%) translateY(-50%) translateZ(30px)',
                      }}
                      animate={isUnwrapping ? {
                        scale: [1, 1.2, 0],
                        rotate: [0, 180, 360],
                        opacity: [1, 0.8, 0]
                      } : {
                        scale: 1,
                        rotate: 0,
                        opacity: 1
                      }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      {/* Bow left loop */}
                      <div 
                        className="absolute left-0 top-1/2 w-3 h-4 md:w-4 md:h-5"
                        style={{
                          background: 'linear-gradient(135deg, #ffd700 0%, #fbbf24 100%)',
                          borderRadius: '50% 20% 50% 20%',
                          transform: 'translateY(-50%) rotate(-20deg)',
                          boxShadow: 'inset 1px 1px 2px rgba(255,255,255,0.4)'
                        }}
                      ></div>
                      {/* Bow right loop */}
                      <div 
                        className="absolute right-0 top-1/2 w-3 h-4 md:w-4 md:h-5"
                        style={{
                          background: 'linear-gradient(135deg, #ffd700 0%, #fbbf24 100%)',
                          borderRadius: '20% 50% 20% 50%',
                          transform: 'translateY(-50%) rotate(20deg)',
                          boxShadow: 'inset 1px 1px 2px rgba(255,255,255,0.4)'
                        }}
                      ></div>
                      {/* Bow center knot */}
                      <div 
                        className="absolute left-1/2 top-1/2 w-2 h-3 md:w-3 md:h-4"
                        style={{
                          background: 'linear-gradient(90deg, #fbbf24 0%, #ffd700 100%)',
                          borderRadius: '20%',
                          transform: 'translateX(-50%) translateY(-50%)',
                          boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.5)'
                        }}
                      ></div>
                    </motion.div>
                  </div>
                </div>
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

          {/* Unwrap animation overlay */}
          <AnimatePresence>
            {isUnwrapping && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Beautiful shaped confetti burst - only if motion is not reduced */}
                {!prefersReducedMotion && animationConfigs.confetti.map((config, i) => (
                  <motion.div
                    key={`confetti-${i}`}
                    className={`absolute will-change-transform ${i >= 40 ? 'hidden md:block' : ''}`}
                    style={{
                      left: '50%',
                      top: '50%',
                    }}
                    animate={{
                      x: config.x,
                      y: config.y,
                      rotate: config.rotate,
                      opacity: [1, 1, 0.8, 0],
                      scale: [0.8, 1.2, 1, 0.6],
                    }}
                    transition={{
                      duration: config.duration,
                      ease: "easeOut",
                      delay: config.delay,
                    }}
                  >
                    {config.type === 'heart' && (
                      <div 
                        className="w-3 h-3 md:w-4 md:h-4 relative"
                        style={{ 
                          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                        }}
                      >
                        <div 
                          className="w-2 h-2 md:w-3 md:h-3 absolute"
                          style={{
                            backgroundColor: config.color,
                            transform: 'rotate(-45deg)',
                            borderRadius: '0 0 0 2px'
                          }}
                        />
                        <div 
                          className="w-1 h-1 md:w-2 md:h-2 rounded-full absolute -top-0.5 md:-top-1 left-0"
                          style={{ backgroundColor: config.color }}
                        />
                        <div 
                          className="w-1 h-1 md:w-2 md:h-2 rounded-full absolute top-0 left-0.5 md:left-1"
                          style={{ backgroundColor: config.color }}
                        />
                      </div>
                    )}
                    {config.type === 'petal' && (
                      <div 
                        className="w-2 h-4 md:w-3 md:h-6 relative"
                        style={{ 
                          backgroundColor: config.color,
                          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                          filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.1))'
                        }}
                      />
                    )}
                    {config.type === 'sparkle' && (
                      <div className="relative w-3 h-3 md:w-4 md:h-4">
                        <div 
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(45deg, transparent 30%, ${config.color} 50%, transparent 70%)`
                          }}
                        />
                        <div 
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(-45deg, transparent 30%, ${config.color} 50%, transparent 70%)`
                          }}
                        />
                      </div>
                    )}
                    {config.type === 'tiny-heart' && (
                      <div 
                        className="w-1 h-1 md:w-2 md:h-2 relative"
                        style={{ 
                          filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))'
                        }}
                      >
                        <div 
                          className="w-1 h-1 md:w-2 md:h-2 absolute"
                          style={{
                            backgroundColor: config.color,
                            transform: 'rotate(-45deg)',
                            borderRadius: '0 0 0 1px'
                          }}
                        />
                        <div 
                          className="w-0.5 h-0.5 md:w-1 md:h-1 rounded-full absolute -top-0.25 md:-top-0.5 left-0"
                          style={{ backgroundColor: config.color }}
                        />
                        <div 
                          className="w-0.5 h-0.5 md:w-1 md:h-1 rounded-full absolute top-0 left-0.25 md:left-0.5"
                          style={{ backgroundColor: config.color }}
                        />
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}