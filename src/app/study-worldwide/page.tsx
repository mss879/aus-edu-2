"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { countries } from "@/data/countries";
import Link from "next/link";
import { Globe2, Stethoscope, Map } from "lucide-react";

export default function StudyWorldwide() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Study Worldwide" 
        subtitle="Explore 21 Global Destinations with AEC"
        breadcrumb="Study Worldwide"
        bgImage="https://images.unsplash.com/photo-1526778548025-fa2fbf8b1bb3?q=80&w=2940&auto=format&fit=crop"
      />

      {/* MBBS Special Section */}
      <section className="py-16 bg-[var(--color-brand-primary)] text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-8 bg-white/10 p-8 rounded-2xl border border-white/20 backdrop-blur-sm">
            <div className="bg-[var(--color-brand-accent)] p-4 rounded-full text-[var(--color-brand-primary)] shrink-0">
              <Stethoscope className="w-10 h-10" />
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold mb-2">Looking to Study Medicine (MBBS)?</h3>
              <p className="text-white/80 mb-4">
                We have dedicated pathways for Sri Lankan students to study medicine in Belarus, Georgia, and Russia with WHO and AMC recognized degrees at affordable costs.
              </p>
              <div className="flex gap-4">
                <Link href="/study-worldwide/belarus">
                  <Button variant="accent" size="sm">Explore Belarus</Button>
                </Link>
                <Link href="/study-worldwide/georgia">
                  <Button variant="outline" size="sm" className="text-white border-white/40 hover:bg-white hover:text-[var(--color-brand-primary)]">Explore Georgia</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Choose Your Destination</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              From the historic universities of Europe to the fast-paced innovation hubs of Asia, we place students in top institutions across 21 countries.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country) => (
              <Link href={`/study-worldwide/${country.id}`} key={country.id}>
                <div className="group rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col cursor-pointer hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={country.image} 
                      alt={country.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-[var(--color-background)]/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[var(--color-foreground)]">
                      {country.region}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-bold text-2xl mb-2 group-hover:text-[var(--color-brand-primary)] transition-colors">{country.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">{country.tagline}</p>
                    <div className="pt-4 border-t border-[var(--color-border)] flex justify-between items-center text-sm font-medium text-[var(--color-brand-primary)]">
                      <span>Explore Programs</span>
                      <span>&rarr;</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Compare Tool Placeholder */}
      <section className="py-24 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Globe2 className="w-16 h-16 text-[var(--color-brand-primary)] mx-auto mb-6" />
          <h2 className="font-heading text-3xl font-bold mb-4">Can't Decide? Use Our Compare Tool</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Compare tuition fees, cost of living, post-study work rights, and PR pathways across multiple countries to find the best fit for your goals and budget.
          </p>
          <Button size="lg" variant="default">Compare Destinations (Coming Soon)</Button>
        </div>
      </section>
    </div>
  );
}
