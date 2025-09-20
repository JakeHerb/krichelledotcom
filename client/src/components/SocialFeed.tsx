"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share } from "lucide-react";
import { SOCIAL_POSTS } from "../../../content/content";
import Section from "./Section";

export default function SocialFeed() {
  const [visiblePosts, setVisiblePosts] = useState(4);
  const [posts, setPosts] = useState(SOCIAL_POSTS.slice(0, 4));

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000) {
        loadMorePosts();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visiblePosts]);

  const loadMorePosts = () => {
    if (visiblePosts < 20) {
      const newPostCount = Math.min(visiblePosts + 4, 20);
      
      // Cycle through posts if we need more than we have
      const additionalPosts: typeof SOCIAL_POSTS = [];
      for (let i = visiblePosts; i < newPostCount; i++) {
        additionalPosts.push(SOCIAL_POSTS[i % SOCIAL_POSTS.length]);
      }
      
      setPosts(prev => [...prev, ...additionalPosts]);
      setVisiblePosts(newPostCount);
    }
  };

  return (
    <Section>
      <div className="space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            What People Are Saying
          </h2>
          <p className="text-muted-foreground text-lg">
            Live from the timeline
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-4">
          <AnimatePresence>
            {posts.map((post, index) => (
              <motion.div
                key={`${post.handle}-${index}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-card-border rounded-lg p-6 hover-elevate"
                data-testid={`social-post-${index}`}
              >
                <div className="flex items-start space-x-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-medium text-lg">
                      {post.handle.charAt(1).toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-card-foreground">
                        {post.handle}
                      </span>
                      <span className="text-muted-foreground text-sm">
                        {post.ts}
                      </span>
                    </div>
                    
                    <p className="text-card-foreground leading-relaxed">
                      {post.text}
                    </p>
                    
                    {/* Actions */}
                    <div className="flex items-center space-x-6 pt-2">
                      <button 
                        className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => console.log('Like clicked')}
                        data-testid={`like-post-${index}`}
                      >
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">{Math.floor(Math.random() * 50) + 10}</span>
                      </button>
                      
                      <button 
                        className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => console.log('Comment clicked')}
                        data-testid={`comment-post-${index}`}
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{Math.floor(Math.random() * 20) + 2}</span>
                      </button>
                      
                      <button 
                        className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => console.log('Share clicked')}
                        data-testid={`share-post-${index}`}
                      >
                        <Share className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {visiblePosts < 20 && (
            <div className="text-center py-8">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-muted-foreground text-sm mt-2">Loading more posts...</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}