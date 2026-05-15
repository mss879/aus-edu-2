"use client";

import { PageHero } from "@/components/ui/page-hero";

export default function OurStory() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Our Story" 
        subtitle="Two decades of empowering Sri Lankan students."
        breadcrumb="About Us / Our Story"
        bgImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2940&auto=format&fit=crop"
      />
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-3xl font-bold mb-6">Pioneering Education Consultancy</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Founded over two decades ago, the Australian Education Centre (AEC) was born from a vision to provide genuine, ethical, and highly professional education consultancy to Sri Lankan students.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            As the first MARA-registered agent in Sri Lanka, we set the benchmark for industry standards. Today, we operate 4 global offices, helping thousands of students achieve their dreams.
          </p>
        </div>
      </section>
    </div>
  );
}
