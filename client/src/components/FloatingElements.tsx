"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Flower, Flower2, Leaf, Sparkles } from "lucide-react";

interface FloatingElement {
  id: number;
  x: number;
  delay: number;
  duration: number;
  icon: string;
  size: number;
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const icons = ["flower", "flower2", "leaf", "sparkles"];
    const newElements: FloatingElement[] = [];
    
    for (let i = 0; i < 15; i++) {
      newElements.push({
        id: i,
        x: 10 + Math.random() * 80, // Keep 10% margin on each side for mobile safety
        delay: Math.random() * 12,
        duration: 20 + Math.random() * 15,
        icon: icons[Math.floor(Math.random() * icons.length)],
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
          className="absolute opacity-40 text-primary/60"
          style={{
            left: `${element.x}%`,
            top: "-5%",
            transform: `scale(${element.size})`,
            filter: 'blur(0.5px)',
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, Math.sin(element.id) * 6, -Math.sin(element.id) * 4, 0], // Much smaller horizontal movement to stay on screen
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {element.icon === 'flower' && <Flower className="w-5 h-5" />}
          {element.icon === 'flower2' && <Flower2 className="w-5 h-5" />}
          {element.icon === 'leaf' && <Leaf className="w-5 h-5" />}
          {element.icon === 'sparkles' && <Sparkles className="w-4 h-4" />}
        </motion.div>
      ))}
    </div>
  );
}