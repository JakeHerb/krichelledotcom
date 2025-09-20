"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SLIDES } from "../../../content/content";
import Section from "./Section";
// Removed useLockBodyScroll import - was causing scroll issues

export default function Slides() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Removed body scroll lock - was causing users to get stuck on the page

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.3, rootMargin: '0px 0px -20% 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (!isInView) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentSlide(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentSlide(prev => Math.min(SLIDES.length - 1, prev + 1));
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isInView]);

  // Touch/mouse swipe support
  const handleTouchStart = useRef<number>(0);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isInView) return;
    
    const touchEnd = e.changedTouches[0].clientX;
    const diff = handleTouchStart.current - touchEnd;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentSlide < SLIDES.length - 1) {
        setCurrentSlide(prev => prev + 1);
      } else if (diff < 0 && currentSlide > 0) {
        setCurrentSlide(prev => prev - 1);
      }
    }
  };

  const nextSlide = () => {
    setCurrentSlide(prev => Math.min(SLIDES.length - 1, prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => Math.max(0, prev - 1));
  };

  return (
    <Section fullBleed className="relative min-h-screen flex flex-col">
      <div 
        ref={sectionRef}
        className="flex-1 relative overflow-hidden"
        data-testid="slides-container"
      >
        {/* Header */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-4">
            Our Journey
          </h2>
          {isInView && (
            <p className="text-primary-foreground/80 text-sm">
              Use arrow keys or swipe to navigate
            </p>
          )}
        </div>

        {/* Slides container */}
        <div
          className="relative w-full h-full flex"
          onTouchStart={(e) => handleTouchStart.current = e.touches[0].clientX}
          onTouchEnd={handleTouchEnd}
        >
          {SLIDES.map((slide, index) => (
            <motion.div
              key={index}
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, x: 100 }}
              animate={{ 
                opacity: index === currentSlide ? 1 : 0,
                x: index === currentSlide ? 0 : (index < currentSlide ? -100 : 100)
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              data-testid={`slide-${index}`}
            >
              <div className="relative w-full h-full">
                {/* Background image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ 
                    backgroundImage: `url(${slide.src.startsWith('@assets') ? 
                      slide.src.replace('@assets', '/attached_assets') : 
                      slide.src})`,
                    filter: 'brightness(0.6)',
                    backgroundSize: 'cover',
                    backgroundAttachment: 'fixed'
                  }}
                  onError={(e) => {
                    console.log('Failed to load image:', slide.src);
                    // Set a fallback background color
                    (e.target as HTMLElement).style.background = 'linear-gradient(135deg, hsl(var(--primary)/0.3), hsl(var(--muted)/0.5))';
                  }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/60" />
                
                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-16">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="max-w-2xl space-y-4"
                  >
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground">
                      {slide.title}
                    </h3>
                    <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
                      {slide.caption}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation arrows */}
        {isInView && (
          <>
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-background/20 backdrop-blur-sm border border-primary/30 text-primary-foreground hover:bg-background/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              data-testid="slides-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextSlide}
              disabled={currentSlide === SLIDES.length - 1}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-background/20 backdrop-blur-sm border border-primary/30 text-primary-foreground hover:bg-background/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              data-testid="slides-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Progress dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-primary scale-125' 
                  : 'bg-primary-foreground/30 hover:bg-primary-foreground/50'
              }`}
              data-testid={`slide-dot-${index}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}