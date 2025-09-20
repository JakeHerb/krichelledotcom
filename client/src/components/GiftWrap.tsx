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
                radial-gradient(circle at 25% 25%, #4a7c59 2px, transparent 2px),
                radial-gradient(circle at 75% 75%, #4a7c59 2px, transparent 2px),
                linear-gradient(135deg, #2d5a3d, #4a7c59, #2d5a3d)
              `,
              backgroundSize: '30px 30px, 30px 30px, 100% 100%',
              backgroundPosition: '0 0, 15px 15px, 0 0'
            }}
            animate={isUnwrapping ? { scale: 1.1, opacity: 0.8 } : {}}
            transition={{ duration: 0.6 }}
          />

          {/* Vertical ribbon */}
          <motion.div
            className="absolute top-0 left-1/2 w-16 h-full bg-primary shadow-2xl transform -translate-x-1/2"
            style={{
              background: 'linear-gradient(to right, #4a7c59, #5a8f69, #4a7c59)',
              filter: 'drop-shadow(0 0 20px rgba(74, 124, 89, 0.5))'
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
            className="absolute top-1/2 left-0 w-full h-16 bg-primary shadow-2xl transform -translate-y-1/2"
            style={{
              background: 'linear-gradient(to bottom, #4a7c59, #5a8f69, #4a7c59)',
              filter: 'drop-shadow(0 0 20px rgba(74, 124, 89, 0.5))'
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
              rotate: [-2, 2, -2]
            }}
            transition={isUnwrapping ? { 
              duration: 0.6,
              delay: 0.1
            } : {
              repeat: Infinity,
              duration: 3,
              ease: "easeInOut"
            }}
          >
            <div className="relative">
              {/* Bow center */}
              <div 
                className="w-12 h-8 rounded-lg shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, #5a8f69, #4a7c59)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))'
                }}
              />
              
              {/* Bow loops */}
              <div 
                className="absolute -left-6 top-0 w-6 h-8 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #5a8f69, #4a7c59)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  transform: 'perspective(100px) rotateY(-20deg)'
                }}
              />
              <div 
                className="absolute -right-6 top-0 w-6 h-8 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #5a8f69, #4a7c59)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  transform: 'perspective(100px) rotateY(20deg)'
                }}
              />
              
              {/* Bow tails */}
              <div 
                className="absolute -bottom-8 -left-4 w-4 h-12 rounded-b-full"
                style={{
                  background: 'linear-gradient(135deg, #5a8f69, #4a7c59)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  transform: 'rotate(-15deg)'
                }}
              />
              <div 
                className="absolute -bottom-8 -right-4 w-4 h-12 rounded-b-full"
                style={{
                  background: 'linear-gradient(135deg, #5a8f69, #4a7c59)',
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  transform: 'rotate(15deg)'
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
              <p className="font-serif text-xl text-primary font-bold">Krichelle</p>
              <div className="text-xs text-muted-foreground">
                🎵 💚 🐱 🌲
              </div>
            </div>
          </motion.div>

          {/* Click instruction */}
          {!isUnwrapping && (
            <motion.div
              className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-center"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <p className="text-primary-foreground/80 text-lg font-light">
                Tap anywhere to unwrap
              </p>
              <div className="mt-2 text-2xl">✨</div>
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
                    radial-gradient(circle at 25% 25%, #4a7c59 2px, transparent 2px),
                    radial-gradient(circle at 75% 75%, #4a7c59 2px, transparent 2px),
                    linear-gradient(135deg, #2d5a3d, #4a7c59, #2d5a3d)
                  `,
                  backgroundSize: '30px 30px, 30px 30px, 100% 100%',
                  backgroundPosition: '0 0, 15px 15px, 0 0',
                  clipPath: 'polygon(0 0, 100% 0, 95% 20%, 100% 40%, 90% 60%, 100% 80%, 95% 100%, 0 100%)'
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
                    radial-gradient(circle at 25% 25%, #4a7c59 2px, transparent 2px),
                    radial-gradient(circle at 75% 75%, #4a7c59 2px, transparent 2px),
                    linear-gradient(135deg, #2d5a3d, #4a7c59, #2d5a3d)
                  `,
                  backgroundSize: '30px 30px, 30px 30px, 100% 100%',
                  backgroundPosition: '0 0, 15px 15px, 0 0',
                  clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0 100%, 5% 80%, 0 60%, 10% 40%, 0 20%)'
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