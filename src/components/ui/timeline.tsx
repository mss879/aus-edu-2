"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface TimelineItem {
  title: string;
  description: string;
  timeframe?: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative border-l-2 border-[var(--color-brand-primary)]/20 ml-6 md:ml-12 my-8">
      {items.map((item, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="mb-10 ml-8 relative"
        >
          <span className="absolute -left-[43px] flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-brand-primary)] text-white ring-4 ring-[var(--color-background)]">
            <span className="text-sm font-bold">{index + 1}</span>
          </span>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="flex items-center text-lg font-bold text-[var(--color-foreground)] mb-2">
              {item.title}
            </h3>
            {item.timeframe && (
              <span className="inline-block px-3 py-1 bg-[var(--color-brand-accent)]/10 text-[var(--color-brand-accent-dark)] dark:text-[var(--color-brand-accent)] text-sm font-medium rounded-full mb-3">
                {item.timeframe}
              </span>
            )}
            <p className="text-gray-600 dark:text-gray-400">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
