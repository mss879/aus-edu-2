"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import { Button } from "@/components/ui/button";
import { Book, GraduationCap, Home, HeartHandshake, ShieldCheck, CheckCircle2, Users } from "lucide-react";

export default function AustralianSchoolSector() {
  const applicationProcess = [
    { title: "Initial Consultation", description: "Discuss your child's needs, academic background, and preferred location." },
    { title: "School Selection", description: "Shortlist suitable schools based on curriculum, facilities, and budget." },
    { title: "Application Submission", description: "Prepare and submit required documents including school transcripts and English proficiency tests." },
    { title: "Interview / Assessment", description: "Some schools may require an interview or entry assessment test." },
    { title: "Offer & Acceptance", description: "Receive the Letter of Offer, pay initial fees, and get the Confirmation of Enrolment (CoE)." },
    { title: "Welfare Arrangements", description: "Organize homestay, boarding, or parent guardian visa arrangements." },
    { title: "Visa Application", description: "Lodge the Student Visa (Subclass 500) and Guardian Visa (if applicable)." }
  ];

  const entryPoints = [
    { title: "Primary School", timeframe: "Ages 5-11 (Years 1-6)", description: "Focuses on foundational skills in literacy, numeracy, and social development." },
    { title: "Junior Secondary", timeframe: "Ages 12-13 (Years 7-8)", description: "Introduction to specialized subjects and broader curriculum." },
    { title: "Senior Secondary", timeframe: "Ages 14-15 (Years 9-10)", description: "Preparation for final years with elective subject choices." },
    { title: "Final Years", timeframe: "Ages 16-17 (Years 11-12)", description: "Specialized study leading to the Senior Secondary Certificate of Education (e.g., VCE, HSC) and ATAR for university entry." }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="World-Class Education for Your Child" 
        subtitle="From Primary to Year 12 - Setting the Foundation for Success"
        breadcrumb="Australian School Sector"
        bgImage="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Book className="w-16 h-16 text-[var(--color-brand-primary)] mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">What Makes Australian Schools Special</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
            Australia offers one of the best school education systems in the world, renowned for its modern facilities, high teaching standards, and holistic approach to student development.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <Card className="bg-[var(--color-surface)] border-[var(--color-border)] shadow-sm">
              <CardContent className="p-6">
                <ShieldCheck className="w-8 h-8 text-emerald-500 mb-4" />
                <h3 className="font-bold text-lg mb-2">Safe Environment</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Strict national frameworks ensure the safety, welfare, and high-quality education of all international students.</p>
              </CardContent>
            </Card>
            <Card className="bg-[var(--color-surface)] border-[var(--color-border)] shadow-sm">
              <CardContent className="p-6">
                <GraduationCap className="w-8 h-8 text-[var(--color-brand-accent)] mb-4" />
                <h3 className="font-bold text-lg mb-2">Global Recognition</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Australian Year 12 certificates are recognized by top universities worldwide, including the US and UK.</p>
              </CardContent>
            </Card>
            <Card className="bg-[var(--color-surface)] border-[var(--color-border)] shadow-sm">
              <CardContent className="p-6">
                <HeartHandshake className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="font-bold text-lg mb-2">Holistic Development</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Strong emphasis on sports, arts, technology, and leadership, not just academics.</p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-12">
             <Button size="lg" variant="accent">Find the Right School for Your Child</Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">School Types & Programs</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Understanding your options in the Australian education system.</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] max-w-5xl mx-auto">
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
              <thead className="bg-[var(--color-surface-hover)] text-[var(--color-foreground)] uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">School Type</th>
                  <th className="px-6 py-4">Average Annual Fees (AUD)</th>
                  <th className="px-6 py-4">Key Characteristics</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Government (Public) Schools</td>
                  <td className="px-6 py-4">$10,000 - $15,000</td>
                  <td className="px-6 py-4">Secular education, strong community focus, excellent facilities funded by the state.</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Independent (Private) Schools</td>
                  <td className="px-6 py-4">$20,000 - $40,000+</td>
                  <td className="px-6 py-4">Premium facilities, smaller class sizes, extensive extracurricular programs, often offer IB.</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Catholic Schools</td>
                  <td className="px-6 py-4">$15,000 - $25,000</td>
                  <td className="px-6 py-4">Faith-based education, strong pastoral care, disciplined environment.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Age-Appropriate Entry Points</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                The Australian school system is divided into clear stages. Knowing the right time to enroll your child is crucial for their integration and academic success.
              </p>
              
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 mb-8">
                <h3 className="font-bold text-xl mb-4 text-[var(--color-brand-primary)]">Popular Entry Points</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  We highly recommend enrolling students at the start of Junior Secondary (Year 7) or the start of Senior Secondary (Year 9/10). Entering mid-way through Year 11 or 12 is generally not permitted as it disrupts the final certificate grading.
                </p>
              </div>
            </div>
            <div>
              <Timeline items={entryPoints} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-brand-primary)] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white">Accommodation & Welfare</h2>
            <p className="text-lg text-white/80">If your child is under 18, strict welfare arrangements must be approved before a visa is granted.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-xl text-center">
              <Home className="w-12 h-12 mx-auto mb-4 text-[var(--color-brand-accent)]" />
              <h3 className="text-xl font-bold mb-4">Homestay</h3>
              <p className="text-white/80 text-sm mb-4">Living with a carefully vetted Australian family. Excellent for language immersion and cultural exchange.</p>
              <span className="font-bold text-lg">$250 - $350 / week</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-xl text-center">
              <Book className="w-12 h-12 mx-auto mb-4 text-[var(--color-brand-accent)]" />
              <h3 className="text-xl font-bold mb-4">Boarding Schools</h3>
              <p className="text-white/80 text-sm mb-4">Living on-campus with other students. Provides structured study times and strong peer networks.</p>
              <span className="font-bold text-lg">$15,000 - $30,000 / year</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 rounded-xl text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-[var(--color-brand-accent)]" />
              <h3 className="text-xl font-bold mb-4">Parent Guardian Visa</h3>
              <p className="text-white/80 text-sm mb-4">One parent can apply for a Student Guardian Visa (Subclass 590) to accompany and care for the child.</p>
              <Button variant="accent" className="mt-4 w-full text-black hover:text-black">Learn More</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-12 text-center">The Application Process</h2>
          <Timeline items={applicationProcess} />
          
          <div className="mt-16 text-center">
             <Button size="lg" variant="default">Start Your Child's Application Today</Button>
          </div>
        </div>
      </section>

    </div>
  );
}
