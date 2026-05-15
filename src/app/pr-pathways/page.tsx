"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FileText, Briefcase, Award, TrendingUp, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function PRPathways() {
  const journeySteps = [
    {
      title: "Study in Australia",
      timeframe: "2-4 Years",
      description: "Complete your degree at an Australian university or college. Ensure your course aligns with the skilled occupation list if targeting independent migration."
    },
    {
      title: "485 Graduate Visa",
      timeframe: "2-4 Years",
      description: "Get post-study work rights after graduation depending on your qualification. Gain valuable Australian work experience."
    },
    {
      title: "Gain Experience",
      timeframe: "1-2 Years",
      description: "Participate in a Professional Year program (if applicable), accumulate Australian work experience, and build your PR points."
    },
    {
      title: "Apply for Permanent Residency",
      timeframe: "Processing varies",
      description: "Apply for visas like the Skilled Work Regional (Subclass 491), Skilled Independent (Subclass 189), or Employer Nomination Scheme (Subclass 186)."
    }
  ];

  const faqs = [
    {
      title: "Is Permanent Residency guaranteed if I study in Australia?",
      content: "No, Permanent Residency is not guaranteed. It depends on your qualifications, points score, state nomination availability, and changes to immigration policies."
    },
    {
      title: "What is the Subclass 485 visa?",
      content: "The Subclass 485 Temporary Graduate visa allows international students who have recently graduated from an Australian institution to live, study and work in Australia temporarily."
    },
    {
      title: "How many points do I need for PR?",
      content: "Currently, the minimum points requirement is 65 points. However, due to high competition, you may need significantly more points depending on your occupation and the visa subclass."
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Your Pathway to Permanent Residency" 
        subtitle="From Student to PR - We Guide You Every Step"
        breadcrumb="PR Pathways"
        bgImage="https://images.unsplash.com/photo-1525413725615-11e7baea450d?q=80&w=2940&auto=format&fit=crop"
      />

      {/* Overview */}
      <section className="py-16 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="font-heading text-3xl font-bold mb-6">Navigating the Australian Immigration System</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Transitioning from a student visa to permanent residency is a multi-year journey. With our 95% visa success rate and dedicated MARA-registered agents, we ensure your pathway is clear, legal, and optimized for success.
          </p>
          <div className="inline-flex items-center justify-center p-4 bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] rounded-xl font-bold text-xl border border-[var(--color-brand-primary)]/20">
            <Award className="w-6 h-6 mr-3" />
            95% Visa Success Rate
          </div>
        </div>
      </section>

      {/* Temporary Visa Options */}
      <section className="py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Post-Study Visa Options</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">The stepping stones to building your Australian career and gaining PR points.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <CardTitle>Subclass 485</CardTitle>
                <CardDescription>Temporary Graduate Visa</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-primary)] shrink-0 mt-0.5"/> 2-4 years work rights</li>
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-primary)] shrink-0 mt-0.5"/> Work in any field (Post-Study stream)</li>
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-primary)] shrink-0 mt-0.5"/> Bring partner and children</li>
                </ul>
                <Button variant="outline" className="w-full mt-4">Check Eligibility</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <CardTitle>Subclass 407</CardTitle>
                <CardDescription>Training Visa</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-accent)] shrink-0 mt-0.5"/> Up to 2 years duration</li>
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-accent)] shrink-0 mt-0.5"/> Workplace-based training</li>
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-accent)] shrink-0 mt-0.5"/> Direct pathway to 482 visa</li>
                </ul>
                <Button variant="outline" className="w-full mt-4">Explore Opportunities</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center mb-4">
                  <Briefcase className="w-6 h-6" />
                </div>
                <CardTitle>Subclass 482</CardTitle>
                <CardDescription>Temporary Skill Shortage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-primary)] shrink-0 mt-0.5"/> 2 to 4 years duration</li>
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-primary)] shrink-0 mt-0.5"/> Requires employer sponsor</li>
                  <li className="flex items-start"><CheckCircle2 className="w-4 h-4 mr-2 text-[var(--color-brand-primary)] shrink-0 mt-0.5"/> Eligible for PR after 3 years</li>
                </ul>
                <Button variant="outline" className="w-full mt-4">Find Employers</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Step by Step Journey */}
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Your Step-by-Step Journey to PR</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                The average timeline from arriving as a student to receiving permanent residency spans 5 to 7 years. Preparation is key at every stage.
              </p>
              <Button size="lg" variant="accent">Download PR Pathway Guide</Button>
            </div>
            <div>
              <Timeline items={journeySteps} />
            </div>
          </div>
        </div>
      </section>

      {/* PR Categories */}
      <section className="py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Permanent Residency Categories</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">The final destinations for your skilled migration journey.</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]">
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
              <thead className="bg-[var(--color-surface-hover)] text-[var(--color-foreground)] uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Visa Subclass</th>
                  <th className="px-6 py-4">Sponsorship</th>
                  <th className="px-6 py-4">Location Rules</th>
                  <th className="px-6 py-4">Points Required</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Skilled Independent (189)</td>
                  <td className="px-6 py-4">None Required</td>
                  <td className="px-6 py-4">Anywhere in Australia</td>
                  <td className="px-6 py-4">65+ (Highly Competitive)</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Skilled Nominated (190)</td>
                  <td className="px-6 py-4">State/Territory Gov</td>
                  <td className="px-6 py-4">Live in nominating state</td>
                  <td className="px-6 py-4">65+ (Includes state points)</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Skilled Regional (491)</td>
                  <td className="px-6 py-4">State or Family</td>
                  <td className="px-6 py-4">Designated regional areas</td>
                  <td className="px-6 py-4">65+ (Includes 15 extra points)</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Employer Nomination (186)</td>
                  <td className="px-6 py-4">Employer Sponsor</td>
                  <td className="px-6 py-4">Bound to employer</td>
                  <td className="px-6 py-4">N/A</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-12 text-center">
            <Button size="lg" variant="default">Get Your PR Assessment</Button>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
