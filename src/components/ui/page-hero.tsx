"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb: string;
  bgImage?: string;
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export function PageHero({ title, subtitle, breadcrumb, bgImage = "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2940&auto=format&fit=crop" }: PageHeroProps) {
  return (
    <section className="relative w-full min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden bg-[var(--color-surface)]">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 dark:opacity-20 mix-blend-multiply" 
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-background)]" />
      
      <div className="container relative z-10 px-4 mx-auto text-center pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto space-y-6"
        >
          <motion.div variants={fadeIn} className="flex items-center justify-center gap-2 text-sm font-medium text-[var(--color-brand-primary)] mb-4 uppercase tracking-wider">
            <Link href="/" className="hover:text-[var(--color-brand-accent)] transition-colors">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="text-[var(--color-foreground)]">{breadcrumb}</span>
          </motion.div>
          <motion.h1 
            variants={fadeIn}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-foreground)]"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.h2 
              variants={fadeIn}
              className="text-xl md:text-2xl font-medium text-[var(--color-brand-accent)]"
            >
              {subtitle}
            </motion.h2>
          )}
        </motion.div>
      </div>
    </section>
  );
}
