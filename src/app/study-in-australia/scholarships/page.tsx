"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { Globe, Award, Landmark } from "lucide-react";

export default function Scholarships() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Scholarships & Financial Aid" 
        subtitle="Studying in Australia can be more affordable than you think."
        breadcrumb="Study in Australia / Scholarships"
        bgImage="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2940&auto=format&fit=crop"
      />
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Award className="w-16 h-16 text-[var(--color-brand-primary)] mx-auto mb-6" />
          <h2 className="font-heading text-3xl font-bold mb-4">You Could Qualify For Up To 50% Off Tuition</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
            Many Australian universities offer generous scholarships to international students based on academic merit, diversity quotas, or chosen fields of study.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-[var(--color-background)] border border-[var(--color-border)] p-8 rounded-xl shadow-sm">
              <h3 className="font-bold text-xl mb-4 text-[var(--color-brand-primary)]">Academic Merit Scholarships</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Generally offer 10% to 30% off total tuition fees for high achievers.</p>
              <Button variant="outline" className="w-full">Check Eligibility</Button>
            </div>
            <div className="bg-[var(--color-background)] border border-[var(--color-border)] p-8 rounded-xl shadow-sm">
              <h3 className="font-bold text-xl mb-4 text-[var(--color-brand-primary)]">Destination Australia</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Government scholarships worth up to $15,000 per year for studying in regional areas.</p>
              <Button variant="outline" className="w-full">Explore Regional Unis</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
