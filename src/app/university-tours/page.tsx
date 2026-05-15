"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaneTakeoff, Map, CheckCircle2, Star, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function UniversityTours() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Experience Australian Universities First-Hand" 
        subtitle="Guided Campus Tours - Make Informed Decisions Before You Apply"
        breadcrumb="University Tours"
        bgImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <PlaneTakeoff className="w-16 h-16 text-[var(--color-brand-primary)] mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">See It Before You Choose It</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Our exclusive University Exploration Tours offer students and parents a unique opportunity to experience Australian education first-hand. Meet academics, tour facilities, and explore the cities you might call home.
          </p>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 md:p-8 max-w-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left">
              <h3 className="font-bold text-xl mb-1">Next Upcoming Tour: Melbourne & Sydney</h3>
              <p className="text-sm text-gray-500">Dates: Oct 15 - Oct 25, 2026</p>
            </div>
            <Button variant="accent">Register for Next Tour</Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">What's Included in the Package?</h2>
              <ul className="space-y-4">
                {[
                  "Round-trip airfare and internal flights",
                  "Premium accommodation in city centers",
                  "Guided campus tours of top universities (Go8)",
                  "Meetings with international student advisors",
                  "City orientation and transport familiarization",
                  "Visa processing for the tour (Visitor Visa)",
                  "Dedicated AEC Tour Guide available 24/7"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-3 text-[var(--color-brand-primary)] shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2940&auto=format&fit=crop" alt="Melbourne" className="rounded-xl object-cover h-48 w-full shadow-md" />
              <img src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2940&auto=format&fit=crop" alt="Sydney" className="rounded-xl object-cover h-48 w-full shadow-md mt-8" />
              <img src="https://images.unsplash.com/photo-1498656020558-71e54cc6827d?q=80&w=2940&auto=format&fit=crop" alt="Campus" className="rounded-xl object-cover h-48 w-full shadow-md -mt-8" />
              <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2940&auto=format&fit=crop" alt="Students" className="rounded-xl object-cover h-48 w-full shadow-md" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-brand-primary)] text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-white">What Our Participants Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
              <div className="flex text-[var(--color-brand-accent)] mb-4">
                <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
              </div>
              <p className="italic text-white/90 mb-6">"Going on the tour helped me realize that Monash was the perfect fit for me. I wouldn't have known about their specific IT facilities if I hadn't seen them myself."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold text-xl">R</div>
                <div>
                  <h4 className="font-bold">Rahul P.</h4>
                  <p className="text-sm text-white/60">Now studying at Monash University</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
              <div className="flex text-[var(--color-brand-accent)] mb-4">
                <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
              </div>
              <p className="italic text-white/90 mb-6">"As a parent, I was anxious about sending my daughter so far away. Seeing the safety of the campuses and the student accommodation gave me total peace of mind."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center font-bold text-xl">S</div>
                <div>
                  <h4 className="font-bold">Mrs. Silva</h4>
                  <p className="text-sm text-white/60">Parent of a current student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
