"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share, MoreHorizontal, CheckCircle } from "lucide-react";
import { SOCIAL_POSTS } from "../../../content/content";
import Section from "./Section";

export default function SocialFeed() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % SOCIAL_POSTS.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentPost = SOCIAL_POSTS[currentIndex];

  const handleInteraction = () => {
    setIsAutoPlaying(false);
  };

  const generateRandomCount = (base: number, range: number) => {
    return Math.floor(Math.random() * range) + base;
  };

  return (
    <Section>
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            What People Are Saying
          </h2>
          <p className="text-muted-foreground text-lg">
            Live from the timeline
          </p>
        </motion.div>

        {/* Twitter-like horizontal carousel */}
        <div className="max-w-lg mx-auto">
          <div 
            className="relative overflow-hidden"
            onMouseEnter={handleInteraction}
            onTouchStart={handleInteraction}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="bg-card border border-card-border rounded-2xl p-4 shadow-sm hover-elevate"
                data-testid={`tweet-${currentIndex}`}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {/* Avatar */}
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-primary font-medium text-sm">
                        {currentPost.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    
                    {/* Name and handle */}
                    <div className="flex flex-col">
                      <div className="flex items-center space-x-1">
                        <span className="font-semibold text-card-foreground text-sm">
                          {currentPost.name}
                        </span>
                        {currentPost.verified && (
                          <CheckCircle className="w-4 h-4 text-blue-500 fill-current" />
                        )}
                      </div>
                      <span className="text-muted-foreground text-sm">
                        {currentPost.handle}
                      </span>
                    </div>
                  </div>
                  
                  {/* More button */}
                  <button className="text-muted-foreground hover:text-foreground p-1 rounded-full hover:bg-muted transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                {/* Tweet content */}
                <p className="text-card-foreground leading-relaxed mb-4 text-sm">
                  {currentPost.text}
                </p>

                {/* Time */}
                <div className="text-muted-foreground text-xs mb-3">
                  {currentPost.ts}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <button 
                    className="flex items-center space-x-2 text-muted-foreground hover:text-red-500 transition-colors group"
                    onClick={handleInteraction}
                    data-testid={`like-tweet-${currentIndex}`}
                  >
                    <Heart className="w-4 h-4 group-hover:fill-current" />
                    <span className="text-xs">{generateRandomCount(15, 40)}</span>
                  </button>
                  
                  <button 
                    className="flex items-center space-x-2 text-muted-foreground hover:text-blue-500 transition-colors"
                    onClick={handleInteraction}
                    data-testid={`comment-tweet-${currentIndex}`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs">{generateRandomCount(5, 15)}</span>
                  </button>
                  
                  <button 
                    className="flex items-center space-x-2 text-muted-foreground hover:text-green-500 transition-colors"
                    onClick={handleInteraction}
                    data-testid={`share-tweet-${currentIndex}`}
                  >
                    <Share className="w-4 h-4" />
                    <span className="text-xs">{generateRandomCount(2, 8)}</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress indicators */}
            <div className="flex justify-center space-x-2 mt-4">
              {SOCIAL_POSTS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    handleInteraction();
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex 
                      ? 'bg-primary scale-110' 
                      : 'bg-muted hover:bg-muted-foreground/50'
                  }`}
                  data-testid={`tweet-indicator-${index}`}
                />
              ))}
            </div>
          </div>

          {/* Auto-play status */}
          <div className="text-center mt-4">
            <div className="flex items-center justify-center space-x-2">
              <button 
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                title={isAutoPlaying ? 'Pause auto-play' : 'Resume auto-play'}
                data-testid="autoplay-toggle"
              >
                {isAutoPlaying ? (
                  <div className="w-2 h-2 bg-primary rounded-sm" />
                ) : (
                  <div className="w-0 h-0 border-l-[4px] border-l-primary border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent ml-0.5" />
                )}
              </button>
              <p className="text-muted-foreground text-xs">
                {isAutoPlaying ? 'Auto-switching every 6 seconds' : 'Auto-play paused'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}