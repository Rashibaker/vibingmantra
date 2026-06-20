import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";
import { motion } from "framer-motion";

interface CollectionCardProps {
  title: string;
  slug: string;
  description: string;
  image: string;
}

export const CollectionCard: React.FC<CollectionCardProps> = ({
  title,
  slug,
  description,
  image
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative overflow-hidden rounded-[2.5rem] h-[420px] bg-white border border-border/80 shadow-[0_20px_60px_rgba(80,50,30,0.06)] hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(80,50,30,0.12)] transition-all duration-500 flex flex-col justify-end"
    >
      <Link to={`/category/${slug}`} className="absolute inset-0 z-0">
        <ImageWithFallback
          src={image}
          alt={title}
          category={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Soft elegant gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-cacao via-cacao/40 to-transparent z-10 opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
      </Link>

      {/* Content Area */}
      <div className="relative z-20 p-8 text-white flex flex-col gap-3">
        <span className="font-logo text-5xl text-rose-gold select-none block mb-1">
          {title}
        </span>
        <h3 className="font-heading text-3xl font-semibold leading-none tracking-wide text-ivory">
          {title} Collection
        </h3>
        <p className="font-body text-sm text-sand/80 max-w-xs leading-relaxed">
          {description}
        </p>
        <Link
          to={`/category/${slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-rose-gold group/link mt-2 self-start"
        >
          Explore Collection
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform duration-300" />
        </Link>
      </div>
    </motion.div>
  );
};
