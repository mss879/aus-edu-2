"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import { Award, ShieldCheck, Globe2, Lightbulb } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="About AEC" 
        subtitle="Over 20 Years of Excellence in International Education"
        breadcrumb="About Us"
        bgImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                Founded over two decades ago, the Australian Education Centre (AEC) was born from a vision to provide genuine, ethical, and highly professional education consultancy to Sri Lankan students.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                As the <strong>first MARA-registered agent in Sri Lanka</strong>, we set the benchmark for industry standards. Today, we operate 4 global offices, helping thousands of students achieve their dreams of studying, working, and living abroad.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-4 border-[var(--color-brand-primary)] pl-4">
                  <h4 className="text-3xl font-bold text-[var(--color-foreground)]">20+</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Years Experience</p>
                </div>
                <div className="border-l-4 border-[var(--color-brand-accent)] pl-4">
                  <h4 className="text-3xl font-bold text-[var(--color-foreground)]">10k+</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Successful Visas</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-brand-primary)] to-[var(--color-brand-accent)] rounded-2xl transform rotate-3 scale-105 opacity-20"></div>
              <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2940&auto=format&fit=crop" alt="AEC Team" className="relative rounded-2xl shadow-xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Our Mission & Values</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-transparent border-none shadow-none">
              <CardContent className="p-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center text-[var(--color-brand-primary)]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Integrity First</h3>
                    <p className="text-gray-600 dark:text-gray-400">We provide honest assessments. If you are not eligible, we will tell you upfront rather than giving false hope.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-transparent border-none shadow-none">
              <CardContent className="p-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center text-[var(--color-brand-primary)]">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Professional Excellence</h3>
                    <p className="text-gray-600 dark:text-gray-400">Our counselors are PIER-qualified and MARA-registered, ensuring our advice is legally sound and accurate.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-transparent border-none shadow-none">
              <CardContent className="p-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center text-[var(--color-brand-primary)]">
                    <Globe2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Global Perspective</h3>
                    <p className="text-gray-600 dark:text-gray-400">With physical presence in multiple countries, we understand the global landscape of education and migration.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-transparent border-none shadow-none">
              <CardContent className="p-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center text-[var(--color-brand-primary)]">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Student-Centric</h3>
                    <p className="text-gray-600 dark:text-gray-400">Your career goals dictate our recommendations, not university commission rates.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
