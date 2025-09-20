"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import giftBoxImage from "@assets/generated_images/Elegant_gift_box_0650a573.png";

interface GiftWrapProps {
  onUnwrap?: () => void;
}

export default function GiftWrap({ onUnwrap }: GiftWrapProps) {
  const [isUnwrapped, setIsUnwrapped] = useState(false);

  const handleUnwrap = () => {
    setIsUnwrapped(true);
    setTimeout(() => {
      onUnwrap?.();
    }, 900);
  };

  return (
    <AnimatePresence>
      {!isUnwrapped && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          onClick={handleUnwrap}
          data-testid="gift-wrap"
        >
          <div className="text-center cursor-pointer">
            <motion.div
              initial={{ scale: 1 }}
              animate={isUnwrapped ? { scale: 0.9, opacity: 0 } : { scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src={giftBoxImage}
                alt="Gift box with golden ribbon"
                className="w-64 h-64 mx-auto mb-8"
              />
              
              {/* Bow animation */}
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: [-2, 2, -2] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2,
                  ease: "easeInOut"
                }}
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 opacity-80"
              >
                <div className="w-full h-full bg-primary rounded-full shadow-lg" />
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <div className="bg-primary text-primary-foreground px-6 py-2 rounded-lg inline-block transform rotate-2 shadow-lg">
                <span className="font-serif text-lg">To: Krichelle</span>
              </div>
              <p className="text-muted-foreground">Tap to unwrap</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}