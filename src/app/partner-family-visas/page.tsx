"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Users, Heart, Baby, BookOpen, ShieldCheck, CheckSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function PartnerFamilyVisas() {
  const applicationSteps = [
    { title: "Initial Consultation", description: "Assess eligibility and relationship evidence requirements." },
    { title: "Gather Documentation", description: "Collect joint bank accounts, lease agreements, and stat decs." },
    { title: "Health & Character Checks", description: "Complete medical exams and obtain police clearances." },
    { title: "Lodge Application", description: "Submit the combined visa application and pay the required fees." },
    { title: "Visa Grant", description: "Receive your visa and start planning your life in Australia together." }
  ];

  const faqs = [
    { title: "Can my partner work in Australia?", content: "Yes, depending on your primary visa type. If you are studying a Master's degree or higher, your partner typically gets full work rights." },
    { title: "How long do we need to prove we've been in a relationship?", content: "Generally, you need to prove a 12-month de facto relationship, unless you are married or have registered your relationship in an Australian state." },
    { title: "Can my children attend public schools?", content: "Yes, children of international students can attend public schools, though tuition fees generally apply depending on the state and your visa subclass." }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Bring Your Partner & Family to Australia" 
        subtitle="Expert Guidance on Dependent Visas and Family Pathways"
        breadcrumb="Partner & Family Visas"
        bgImage="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Heart className="w-16 h-16 text-rose-500 mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Why Family Unity Matters</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
            Studying abroad shouldn't mean leaving your loved ones behind. The Australian immigration system provides robust pathways to bring your spouse, de facto partner, and dependent children with you.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <Card className="bg-[var(--color-surface)] border-none shadow-sm">
              <CardContent className="p-6">
                <Users className="w-8 h-8 text-[var(--color-brand-primary)] mb-4" />
                <h3 className="font-bold text-lg mb-2">Dual Income</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Partners often gain work rights, allowing them to support the family financially while you study.</p>
              </CardContent>
            </Card>
            <Card className="bg-[var(--color-surface)] border-none shadow-sm">
              <CardContent className="p-6">
                <Baby className="w-8 h-8 text-[var(--color-brand-primary)] mb-4" />
                <h3 className="font-bold text-lg mb-2">Education for Kids</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Your children can access Australia's world-class primary and secondary education systems.</p>
              </CardContent>
            </Card>
            <Card className="bg-[var(--color-surface)] border-none shadow-sm">
              <CardContent className="p-6">
                <ShieldCheck className="w-8 h-8 text-[var(--color-brand-primary)] mb-4" />
                <h3 className="font-bold text-lg mb-2">PR Together</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">When you qualify for Permanent Residency, your dependents can be included in your application.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Your Partner's Work Rights</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Understanding what your partner is legally allowed to do.</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] max-w-4xl mx-auto">
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
              <thead className="bg-[var(--color-surface-hover)] text-[var(--color-foreground)] uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Your Visa Type</th>
                  <th className="px-6 py-4">Partner's Work Rights</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Bachelor Degree (Subclass 500)</td>
                  <td className="px-6 py-4">Up to 48 hours per fortnight</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Master's Degree (Subclass 500)</td>
                  <td className="px-6 py-4 font-semibold text-emerald-600 dark:text-emerald-400">Full-time unlimited work rights</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">PhD / Doctorate (Subclass 500)</td>
                  <td className="px-6 py-4 font-semibold text-emerald-600 dark:text-emerald-400">Full-time unlimited work rights</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Temporary Graduate (Subclass 485)</td>
                  <td className="px-6 py-4 font-semibold text-emerald-600 dark:text-emerald-400">Full-time unlimited work rights</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 text-center">
            <Button variant="accent">Calculate Your Family's Total Income Potential</Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">How to Include Your Partner</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                The process of applying for a subsequent entrant visa or a partner visa requires meticulous documentation.
              </p>
              
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 mb-8">
                <h3 className="font-bold text-xl mb-4 flex items-center"><CheckSquare className="w-5 h-5 mr-2 text-[var(--color-brand-accent)]" /> Proof of Relationship Checklist</h3>
                <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <li>• Marriage certificate or relationship registration</li>
                  <li>• Joint bank account statements</li>
                  <li>• Joint lease agreements or utility bills</li>
                  <li>• Photographic evidence spanning the relationship</li>
                  <li>• Statutory declarations from friends and family</li>
                </ul>
              </div>
              
              <Button size="lg" variant="default">Download Partner Visa Checklist</Button>
            </div>
            <div>
              <Timeline items={applicationSteps} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <Accordion items={faqs} />
          
          <div className="mt-12 text-center">
             <Button size="lg" variant="outline">Get Personalized Family Visa Advice</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
