import React, { useState, useMemo } from "react";
import { articles } from "../data/articles";
import { PageTransition } from "../components/PageTransition";
import { NewsletterCTA } from "../components/NewsletterCTA";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { Calendar, BookOpen, Clock, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const RitualGuide: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  // Categories list
  const categories = [
    { name: "All Topics", value: "" },
    { name: "Candle Rituals", value: "Candle Rituals" },
    { name: "Aura Cleansing", value: "Aura Cleansing" },
    { name: "Vastu Harmony", value: "Vastu Harmony" },
    { name: "Mindful Space", value: "Mindful Space" },
    { name: "Moon Phase", value: "Moon Phase" },
    { name: "Bath Rituals", value: "Bath Rituals" }
  ];

  // Filtered Articles
  const filteredArticles = useMemo(() => {
    if (!selectedCategory) return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  // Featured Article (always the first article in the array)
  const featuredArticle = articles[0];

  // Active Reading Article
  const readingArticle = useMemo(() => {
    return articles.find((a) => a.id === activeArticleId);
  }, [activeArticleId]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-16 text-left">
        
        {/* Header Block */}
        <div className="max-w-2xl mb-16 flex flex-col gap-2">
          <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
            Vibing Mantra Journal
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium">
            Learn the art of modern rituals
          </h1>
          <p className="font-body text-base text-cacao/65 leading-relaxed">
            Beautifully crafted, non-medical educational guides exploring candle therapy, Vastu spatial arrangements, bath mineral soaks, and lunar wellness calendars.
          </p>
        </div>

        {/* Featured Article Banner (Only visible if no filter is active) */}
        {!selectedCategory && featuredArticle && (
          <div className="group rounded-[3.5rem] bg-white border border-border/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow grid lg:grid-cols-12 mb-20 gap-0">
            
            {/* Left side: Large Graphic */}
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto bg-gradient-to-br from-moon via-sand to-lotus/20 relative overflow-hidden">
              <ImageWithFallback
                src={featuredArticle.image}
                alt={featuredArticle.title}
                category={featuredArticle.category}
                className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-700"
              />
              <span className="absolute top-6 left-6 rounded-full bg-white/95 backdrop-blur px-4 py-1.5 text-xs font-bold tracking-widest text-clay border border-border/40 shadow-sm uppercase z-15">
                Featured Ritual Guide
              </span>
            </div>

            {/* Right side: Summary Details */}
            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between items-start text-left gap-6 lg:border-l lg:border-border/40">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-xs font-semibold text-cacao/40 uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-rose-gold" />
                  <span>{featuredArticle.date}</span>
                  <span>•</span>
                  <Clock className="w-3.5 h-3.5 text-rose-gold" />
                  <span>{featuredArticle.readTime}</span>
                </div>
                
                <h2 className="font-heading text-3xl sm:text-4xl text-cacao font-semibold leading-tight mt-1 group-hover:text-rose-gold transition-colors duration-200">
                  {featuredArticle.title}
                </h2>

                <p className="font-body text-sm text-cacao/75 leading-relaxed mt-2">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <button
                onClick={() => setActiveArticleId(featuredArticle.id)}
                className="rounded-full bg-cacao text-ivory px-8 py-3.5 text-sm font-semibold hover:bg-clay transition flex items-center gap-2"
              >
                Read Featured Guide
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* Filter Pills row */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.value)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap transition-all border shrink-0 ${
                  isActive
                    ? "bg-cacao border-cacao text-ivory shadow-sm scale-102"
                    : "bg-white border-border/80 text-cacao/70 hover:border-sandalwood hover:text-cacao"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => setActiveArticleId(art.id)}
              className="group flex flex-col bg-white rounded-[2.5rem] border border-border/80 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* Fallback image */}
              <div className="aspect-[16/10] bg-gradient-to-br from-moon via-sand to-lotus/20 relative overflow-hidden shrink-0">
                <ImageWithFallback
                  src={art.image}
                  alt={art.title}
                  category={art.category}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 z-10 rounded-full bg-white/90 backdrop-blur px-3.5 py-1 text-[9px] uppercase font-bold tracking-widest text-clay border border-border/40">
                  {art.category}
                </span>
              </div>

              <div className="p-6 text-left flex flex-col justify-between flex-grow gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-cacao/40 uppercase tracking-wider">
                    {art.date} • {art.readTime}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-cacao group-hover:text-rose-gold transition-colors leading-snug line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="text-xs text-cacao/70 leading-relaxed font-body line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
                
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cacao group-hover:text-rose-gold transition-colors">
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Slide Over Reading Modal for full articles */}
      <AnimatePresence>
        {activeArticleId && readingArticle && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticleId(null)}
              className="fixed inset-0 bg-cacao"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.4 }}
              className="relative bg-ivory w-full max-w-3xl rounded-[3rem] shadow-2xl border border-white overflow-hidden max-h-[85vh] flex flex-col z-10"
            >
              
              {/* Sticky Modal Close */}
              <button
                onClick={() => setActiveArticleId(null)}
                className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-white/80 backdrop-blur border border-border/40 text-cacao hover:text-rose-gold hover:scale-105 active:scale-95 transition-all shadow-sm"
                aria-label="Close reader"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable content container */}
              <div className="overflow-y-auto p-6 md:p-10 text-left">
                
                {/* Visual Header */}
                <div className="aspect-[16/8] rounded-[2rem] overflow-hidden bg-gradient-to-br from-moon via-sand to-lotus/20 relative mb-8">
                  <ImageWithFallback
                    src={readingArticle.image}
                    alt={readingArticle.title}
                    category={readingArticle.category}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cacao/40 to-transparent" />
                  <span className="absolute bottom-5 left-5 rounded-full bg-white/95 px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-clay border border-border/40">
                    {readingArticle.category}
                  </span>
                </div>

                {/* Sub-header details */}
                <div className="flex items-center gap-4 text-xs font-semibold text-cacao/40 uppercase tracking-wider mb-3">
                  <span>{readingArticle.date}</span>
                  <span>•</span>
                  <span>{readingArticle.readTime}</span>
                </div>

                {/* Title */}
                <h2 className="font-heading text-3xl sm:text-4xl text-cacao font-bold leading-tight mb-6">
                  {readingArticle.title}
                </h2>

                {/* Main paragraphs */}
                <div className="flex flex-col gap-5 text-sm text-cacao/80 leading-relaxed font-body border-t border-border/30 pt-6">
                  {readingArticle.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* Disclaimer callout */}
                <div className="bg-white border border-border/80 rounded-2xl p-5 text-xs text-cacao/60 mt-8 shadow-sm flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-rose-gold shrink-0 mt-0.5" />
                  <p>
                    Vibing Mantra Journal is created exclusively for environmental, atmospheric, and home spatial wellness education. Statements are non-medical recommendations and do not replace professional advice.
                  </p>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Newsletter */}
      <NewsletterCTA />
    </PageTransition>
  );
};
