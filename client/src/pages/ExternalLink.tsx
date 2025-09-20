import { motion } from "framer-motion";
import { Heart, ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";

export default function ExternalLinkPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-2xl mx-auto text-center space-y-8"
      >
        {/* Decorative hearts */}
        <div className="relative">
          <motion.div
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1] 
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="text-primary/30 mx-auto w-fit"
          >
            <Heart className="w-16 h-16 fill-current" />
          </motion.div>
        </div>

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            This isn't a real link
          </h1>
          
          <div className="space-y-4">
            <p className="text-xl text-muted-foreground leading-relaxed">
              This is just a special gift website created with love for{" "}
              <span className="text-primary font-medium">Krichelle</span>
            </p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-card border border-card-border rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center justify-center space-x-2 text-primary">
                <Heart className="w-5 h-5 fill-current" />
                <ExternalLink className="w-5 h-5" />
                <Heart className="w-5 h-5 fill-current" />
              </div>
              
              <p className="text-muted-foreground">
                All the articles, tweets, and links on this site are lovingly crafted fiction, 
                designed to make you smile and celebrate twelve amazing years together.
              </p>
              
              <p className="text-sm text-muted-foreground/80 italic">
                Every fake headline, every imaginary quote, every made-up social media post 
                was written with all the love in the world.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Navigation back */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg"
              data-testid="button-back-home"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to your love letter</span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Floating hearts decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-primary/10"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut",
              }}
            >
              <Heart className="w-6 h-6 fill-current" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}