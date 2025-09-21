"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SLIDES } from "../../../content/content";
import Section from "./Section";

export default function Slides() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <Section className="bg-gradient-to-br from-primary/10 to-accent/10">
      <div className="space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Our Journey
          </h2>
          <p className="text-muted-foreground text-lg">
            Twelve years of love, laughter, and growing together
          </p>
        </motion.div>

        {/* Slideshow Container */}
        <div className="relative bg-card rounded-2xl overflow-hidden shadow-lg border border-card-border">
          {/* Main slide display */}
          <div className="relative aspect-[16/10] md:aspect-[16/9]">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <img
                  src={SLIDES[currentSlide].src.replace('@assets', '/attached_assets')}
                  alt={SLIDES[currentSlide].alt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback gradient if image fails
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
                {/* Fallback gradient background */}
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/30"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle at 30% 20%, hsl(var(--primary)/0.1) 0%, transparent 50%),
                      radial-gradient(circle at 70% 80%, hsl(var(--accent)/0.15) 0%, transparent 50%),
                      linear-gradient(135deg, hsl(var(--primary)/0.08), hsl(var(--accent)/0.12))
                    `
                  }}
                />
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>

              {/* Slide content */}
              <div className="absolute inset-0 flex items-end p-6 md:p-8">
                <div className="w-full space-y-4">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl md:text-3xl font-serif font-bold text-white"
                    data-testid={`slide-title-${currentSlide}`}
                  >
                    {SLIDES[currentSlide].title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-white/90 max-w-2xl"
                    data-testid={`slide-caption-${currentSlide}`}
                  >
                    {SLIDES[currentSlide].caption}
                  </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Navigation arrows - better positioned for mobile */}
            <button
              onClick={prevSlide}
              className="absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 z-20 p-1.5 md:p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all"
              data-testid="slides-prev"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 z-20 p-1.5 md:p-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all"
              data-testid="slides-next"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

          {/* Progress dots */}
          <div className="flex items-center justify-center space-x-2 p-4 bg-card/50 backdrop-blur-sm">
            {SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-primary scale-125' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                data-testid={`slide-dot-${index}`}
              />
            ))}
          </div>

          {/* Slide counter */}
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white text-sm font-medium">
            {currentSlide + 1} / {SLIDES.length}
          </div>
        </div>
      </div>
    </Section>
  );
}