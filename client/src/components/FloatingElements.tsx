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
    const flowers = ["🌸", "🌺", "🌻", "🍃"];
    const newElements: FloatingElement[] = [];
    
    for (let i = 0; i < 8; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 20 + Math.random() * 15,
        emoji: flowers[Math.floor(Math.random() * flowers.length)],
        size: 0.6 + Math.random() * 0.3,
      });
    }
    
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute text-xl opacity-30"
          style={{
            left: `${element.x}%`,
            top: "-5%",
            transform: `scale(${element.size})`,
            filter: 'blur(0.5px)',
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.sin(element.id) * 20, -Math.sin(element.id) * 15, 0],
            rotate: [0, 90, 180],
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