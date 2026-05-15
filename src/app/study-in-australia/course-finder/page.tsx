"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function CourseFinder() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Course Finder" 
        subtitle="Search thousands of degrees across all Australian Universities"
        breadcrumb="Study in Australia / Course Finder"
      />
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <div className="bg-[var(--color-background)] p-8 rounded-xl border border-[var(--color-border)] shadow-md">
            <h2 className="font-heading text-3xl font-bold mb-6">Find Your Perfect Course</h2>
            <div className="flex gap-4 mb-4">
              <input type="text" placeholder="E.g., Bachelor of Computer Science" className="flex-1 h-12 px-4 rounded-md border border-[var(--color-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]" />
              <Button size="lg" className="px-8"><Search className="w-5 h-5 mr-2" /> Search</Button>
            </div>
            <p className="text-sm text-gray-500">Advanced filters (coming soon)</p>
          </div>
        </div>
      </section>
    </div>
  );
}
