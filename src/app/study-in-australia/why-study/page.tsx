"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark, GraduationCap, Clock, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyStudy() {
  const reasons = [
    { title: "World-Class Education System", desc: "Globally ranked universities regulated under strict quality frameworks (TEQSA).", icon: <Landmark className="w-8 h-8" /> },
    { title: "Wide Course & Career Choices", desc: "Thousands of programs across IT, Business, Health, Engineering, and more.", icon: <GraduationCap className="w-8 h-8" /> },
    { title: "Work While You Study", desc: "International students can work up to 48 hours per fortnight during studies to support living expenses.", icon: <Clock className="w-8 h-8" /> },
    { title: "Post-Study Work & PR", desc: "Attractive post-study work options and skilled migration pathways for graduates.", icon: <Briefcase className="w-8 h-8" /> }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Why Study in Australia?" 
        subtitle="Discover why half a million international students choose Australia every year."
        breadcrumb="Study in Australia / Why Study"
        bgImage="https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2940&auto=format&fit=crop"
      />
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full bg-[var(--color-surface)] border-[var(--color-border)] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-[var(--color-brand-accent)]/20 text-[var(--color-brand-accent-dark)] flex items-center justify-center mb-4">
                      {reason.icon}
                    </div>
                    <CardTitle className="text-xl">{reason.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{reason.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
