"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { QUOTES } from "../../../content/content";
import Section from "./Section";

export default function QuoteTrio() {
  return (
    <div className="space-y-0">
      {QUOTES.map((quote, index) => (
        <QuotePanel key={index} quote={quote} index={index} />
      ))}
    </div>
  );
}

function QuotePanel({ quote, index }: { quote: typeof QUOTES[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <Section className="py-16 md:py-24 flex items-center justify-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.9 }}
        transition={{ 
          duration: 0.6, 
          delay: index * 0.2,
          ease: "easeOut"
        }}
        className="text-center max-w-4xl space-y-8"
        data-testid={`quote-${index}`}
      >
        <blockquote className="text-3xl md:text-5xl font-serif text-foreground leading-relaxed">
          "{quote.text}"
        </blockquote>
        <cite className="block text-lg md:text-xl text-primary font-medium">
          — {quote.source}
        </cite>
      </motion.div>
    </Section>
  );
}