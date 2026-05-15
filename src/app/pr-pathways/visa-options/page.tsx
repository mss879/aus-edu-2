"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, TrendingUp, Briefcase, CheckCircle2 } from "lucide-react";

export default function VisaOptions() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Post-Study Visa Options" 
        subtitle="Temporary visas to kickstart your career in Australia"
        breadcrumb="PR Pathways / Visa Options"
      />
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container mx-auto px-4">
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
    </div>
  );
}
