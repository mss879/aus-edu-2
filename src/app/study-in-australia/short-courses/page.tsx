"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";

export default function ShortCourses() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Short & Specialized Courses" 
        subtitle="Upskill quickly with industry-recognized certifications."
        breadcrumb="Study in Australia / Short Courses"
      />
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="font-heading text-3xl font-bold mb-6">Micro-Credentials & Diplomas</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Looking for a faster pathway? Explore 6 to 12 month vocational programs in Hospitality, IT, and Business that lead directly to employment outcomes.
          </p>
          <Button size="lg" variant="accent">View Available Courses</Button>
        </div>
      </section>
    </div>
  );
}
