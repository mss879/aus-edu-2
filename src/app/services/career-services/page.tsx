"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";

export default function CareerServices() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Post-Study Career Services" 
        subtitle="We help you transition from student to professional."
        breadcrumb="Services / Career Services"
      />
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="font-heading text-3xl font-bold mb-6">Launch Your Australian Career</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Resume building, interview prep, and connecting graduates with employers for the 485 and 482 visas. We don't stop caring once you graduate.
          </p>
          <Button size="lg" variant="accent">Book Career Counseling</Button>
        </div>
      </section>
    </div>
  );
}
