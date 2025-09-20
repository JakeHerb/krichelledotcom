"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { ARTICLES } from "../../../content/content";

interface ArticleModalProps {
  articleId: string | null;
  onClose: () => void;
}

export default function ArticleModal({ articleId, onClose }: ArticleModalProps) {
  const article = ARTICLES.find(a => a.id === articleId);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (articleId) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [articleId, onClose]);

  if (!article) return null;

  return (
    <AnimatePresence>
      {articleId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
          data-testid="article-modal-backdrop"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          
          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-card border border-card-border rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            data-testid="article-modal"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
              data-testid="article-modal-close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 space-y-6">
              {/* Outlet badge */}
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {article.outlet}
              </div>

              {/* Headline */}
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-card-foreground leading-tight">
                {article.headline}
              </h1>

              {/* Date */}
              <p className="text-muted-foreground text-sm">
                Published {article.date}
              </p>

              {/* Body */}
              <div className="prose prose-lg max-w-none text-card-foreground">
                <p className="text-lg leading-relaxed whitespace-pre-line">
                  {article.body}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}