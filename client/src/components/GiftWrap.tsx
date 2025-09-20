"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
      }, 1200);
    }
  };

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-50 cursor-pointer"
          onClick={handleUnwrap}
          data-testid="gift-wrap"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Gift wrapping paper background */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4) 1px, transparent 1px),
                radial-gradient(circle at 70% 60%, rgba(255,255,255,0.2) 1.5px, transparent 1.5px),
                linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.05) 75%),
                linear-gradient(135deg, #b91c1c, #dc2626, #ef4444, #dc2626, #b91c1c)
              `,
              backgroundSize: '40px 40px, 25px 25px, 60px 60px, 100% 100%',
              backgroundPosition: '0 0, 20px 30px, 0 0, 0 0',
              filter: 'brightness(1.1) contrast(1.05)',
              boxShadow: 'inset 0 0 100px rgba(255,255,255,0.1)'
            }}
            animate={isUnwrapping ? { scale: 1.1, opacity: 0.8 } : {}}
            transition={{ duration: 0.6 }}
          />

          {/* Vertical ribbon */}
          <motion.div
            className="absolute top-0 left-1/2 w-20 h-full shadow-2xl transform -translate-x-1/2"
            style={{
              background: `
                linear-gradient(to right, 
                  #16a34a, 
                  #22c55e, 
                  #4ade80, 
                  #22c55e, 
                  #16a34a
                ),
                linear-gradient(90deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)
              `,
              filter: 'drop-shadow(0 0 25px rgba(34, 197, 94, 0.4)) brightness(1.2)',
              boxShadow: 'inset 0 0 20px rgba(255,255,255,0.2)'
            }}
            animate={isUnwrapping ? { 
              x: '-100vw',
              rotate: -15,
              scale: 0.8
            } : {}}
            transition={{ 
              duration: 0.8, 
              ease: "easeInOut",
              delay: 0.2
            }}
          />

          {/* Horizontal ribbon */}
          <motion.div
            className="absolute top-1/2 left-0 w-full h-20 shadow-2xl transform -translate-y-1/2"
            style={{
              background: `
                linear-gradient(to bottom, 
                  #16a34a, 
                  #22c55e, 
                  #4ade80, 
                  #22c55e, 
                  #16a34a
                ),
                linear-gradient(0deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)
              `,
              filter: 'drop-shadow(0 0 25px rgba(34, 197, 94, 0.4)) brightness(1.2)',
              boxShadow: 'inset 0 0 20px rgba(255,255,255,0.2)'
            }}
            animate={isUnwrapping ? { 
              y: '100vh',
              rotate: 15,
              scale: 0.8
            } : {}}
            transition={{ 
              duration: 0.8, 
              ease: "easeInOut",
              delay: 0.3
            }}
          />

          {/* Bow */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            animate={isUnwrapping ? { 
              scale: 0,
              rotate: 360,
              opacity: 0
            } : {
              rotate: [-1, 1, -1]
            }}
            transition={isUnwrapping ? { 
              duration: 0.6,
              delay: 0.1
            } : {
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut"
            }}
          >
            <div className="relative">
              {/* Bow center knot */}
              <div 
                className="w-6 h-12 rounded-full shadow-xl relative z-10"
                style={{
                  background: `
                    linear-gradient(180deg, #16a34a, #22c55e, #16a34a),
                    radial-gradient(ellipse at center, rgba(255,255,255,0.3), transparent 70%)
                  `,
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.1)'
                }}
              />
              
              {/* Left bow loop */}
              <div 
                className="absolute -left-6 -top-2 w-16 h-16"
                style={{
                  background: `
                    linear-gradient(135deg, #16a34a, #22c55e, #4ade80, #22c55e, #15803d),
                    radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.4), transparent 60%)
                  `,
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  borderRadius: '50% 50% 50% 50% / 80% 80% 20% 20%',
                  transform: 'rotate(-20deg) scale(0.8, 1.2)',
                  boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -1px 2px rgba(0,0,0,0.1)'
                }}
              />
              
              {/* Right bow loop */}
              <div 
                className="absolute -right-6 -top-2 w-16 h-16"
                style={{
                  background: `
                    linear-gradient(45deg, #16a34a, #22c55e, #4ade80, #22c55e, #15803d),
                    radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.4), transparent 60%)
                  `,
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  borderRadius: '50% 50% 50% 50% / 80% 80% 20% 20%',
                  transform: 'rotate(20deg) scale(0.8, 1.2)',
                  boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -1px 2px rgba(0,0,0,0.1)'
                }}
              />
              
              {/* Left tail */}
              <div 
                className="absolute -bottom-8 -left-3 w-4 h-10"
                style={{
                  background: `
                    linear-gradient(160deg, #16a34a, #22c55e, #15803d),
                    linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)
                  `,
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  transform: 'rotate(-15deg)',
                  borderRadius: '20% 20% 40% 60%',
                  clipPath: 'polygon(0 0, 100% 0, 80% 100%, 20% 100%)',
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)'
                }}
              />
              
              {/* Right tail */}
              <div 
                className="absolute -bottom-8 -right-3 w-4 h-10"
                style={{
                  background: `
                    linear-gradient(20deg, #16a34a, #22c55e, #15803d),
                    linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)
                  `,
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  transform: 'rotate(15deg)',
                  borderRadius: '20% 20% 60% 40%',
                  clipPath: 'polygon(0 0, 100% 0, 80% 100%, 20% 100%)',
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)'
                }}
              />
            </div>
          </motion.div>

          {/* Gift tag */}
          <motion.div
            className="absolute top-1/3 right-1/4 bg-card border border-card-border rounded-lg p-4 shadow-xl transform rotate-12"
            animate={isUnwrapping ? { 
              scale: 0,
              rotate: 45,
              opacity: 0
            } : {
              y: [0, -5, 0]
            }}
            transition={isUnwrapping ? { 
              duration: 0.5,
              delay: 0.4
            } : {
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut"
            }}
          >
            <div className="text-center space-y-2">
              <p className="font-serif text-lg text-card-foreground font-medium">To:</p>
              <p className="font-serif text-xl text-primary font-bold">Krichelle Lately</p>
            </div>
          </motion.div>

          {/* Click instruction */}
          {!isUnwrapping && (
            <motion.div
              className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-center"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div 
                className="bg-background/90 backdrop-blur-sm px-6 py-3 rounded-full border border-primary/20 shadow-lg"
                style={{
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
              >
                <p className="text-foreground text-lg font-medium">
                  Tap anywhere to unwrap
                </p>
              </div>
            </motion.div>
          )}

          {/* Paper tear effects */}
          {isUnwrapping && (
            <>
              {/* Left paper */}
              <motion.div
                className="absolute inset-0 w-1/2"
                style={{
                  background: `
                    radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4) 1px, transparent 1px),
                    radial-gradient(circle at 70% 60%, rgba(255,255,255,0.2) 1.5px, transparent 1.5px),
                    linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.05) 75%),
                    linear-gradient(135deg, #b91c1c, #dc2626, #ef4444, #dc2626, #b91c1c)
                  `,
                  backgroundSize: '40px 40px, 25px 25px, 60px 60px, 100% 100%',
                  backgroundPosition: '0 0, 20px 30px, 0 0, 0 0',
                  clipPath: 'polygon(0 0, 100% 0, 95% 20%, 100% 40%, 90% 60%, 100% 80%, 95% 100%, 0 100%)',
                  filter: 'brightness(1.1) contrast(1.05)'
                }}
                animate={{
                  x: '-100%',
                  rotate: -5,
                  scale: 0.9
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              
              {/* Right paper */}
              <motion.div
                className="absolute inset-0 left-1/2 w-1/2"
                style={{
                  background: `
                    radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4) 1px, transparent 1px),
                    radial-gradient(circle at 70% 60%, rgba(255,255,255,0.2) 1.5px, transparent 1.5px),
                    linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.05) 75%),
                    linear-gradient(135deg, #b91c1c, #dc2626, #ef4444, #dc2626, #b91c1c)
                  `,
                  backgroundSize: '40px 40px, 25px 25px, 60px 60px, 100% 100%',
                  backgroundPosition: '0 0, 20px 30px, 0 0, 0 0',
                  clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0 100%, 5% 80%, 0 60%, 10% 40%, 0 20%)',
                  filter: 'brightness(1.1) contrast(1.05)'
                }}
                animate={{
                  x: '100%',
                  rotate: 5,
                  scale: 0.9
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}