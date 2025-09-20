"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface FloatingElement {
  id: number;
  x: number;
  delay: number;
  duration: number;
  emoji: string;
  size: number;
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const petals = ["🌸", "🌺", "🌻", "🍃", "✨", "💚"];
    const newElements: FloatingElement[] = [];
    
    for (let i = 0; i < 15; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 15 + Math.random() * 10,
        emoji: petals[Math.floor(Math.random() * petals.length)],
        size: 0.8 + Math.random() * 0.4,
      });
    }
    
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute text-2xl opacity-60"
          style={{
            left: `${element.x}%`,
            top: "-5%",
            transform: `scale(${element.size})`,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.sin(element.id) * 30, -Math.sin(element.id) * 20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {element.emoji}
        </motion.div>
      ))}
    </div>
  );
}