"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, ExternalLink } from "lucide-react";
import { ARTICLES } from "../../../content/content";
import Section from "./Section";
import ArticleModal from "./ArticleModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Articles() {
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);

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
            Recent Articles
          </h2>
          <p className="text-muted-foreground text-lg">
            What the world is saying about Krichelle
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card 
                className="cursor-pointer hover-elevate group transition-all duration-300"
                onClick={() => setSelectedArticle(article.id)}
                data-testid={`article-card-${article.id}`}
              >
                <CardHeader className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <Badge variant="secondary" className="text-xs w-fit">
                      {article.outlet}
                    </Badge>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Calendar className="w-4 h-4 mr-1 flex-shrink-0" />
                      <span className="truncate">{article.date}</span>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl font-serif leading-tight group-hover:text-primary transition-colors">
                    {article.headline}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {article.preview}
                  </p>
                  
                  <div className="flex items-center text-primary text-sm font-medium">
                    Read more 
                    <ExternalLink className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <ArticleModal 
        articleId={selectedArticle} 
        onClose={() => setSelectedArticle(null)} 
      />
    </Section>
  );
}