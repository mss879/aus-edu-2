"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Briefcase, Globe, Landmark, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function StudyInAustralia() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden bg-[var(--color-surface)]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-30 dark:opacity-20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-background)]" />
        
        <div className="container relative z-10 px-4 mx-auto text-center pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-6"
          >
            <motion.div variants={fadeIn} className="flex items-center justify-center gap-2 text-sm font-medium text-[var(--color-brand-primary)] mb-4">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="text-[var(--color-foreground)]">Study in Australia</span>
            </motion.div>
            <motion.h1 
              variants={fadeIn}
              className="font-heading text-4xl md:text-6xl font-bold tracking-tight text-[var(--color-foreground)]"
            >
              Study in Australia
            </motion.h1>
            <motion.h2 
              variants={fadeIn}
              className="text-2xl md:text-3xl font-medium text-[var(--color-brand-accent)]"
            >
              Your Gateway to World-Class Education
            </motion.h2>
          </motion.div>
        </div>
      </section>

      {/* Why Study in Australia */}
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Why Study in Australia?</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">Australia attracts over half a million international students each year for excellent reasons.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { title: "World-Class Education System", desc: "Globally ranked universities regulated under strict quality frameworks.", icon: <Landmark className="w-8 h-8" /> },
              { title: "Wide Course & Career Choices", desc: "Thousands of programs across IT, Business, Health, Engineering, and more.", icon: <GraduationCap className="w-8 h-8" /> },
              { title: "Work While You Study", desc: "International students can work part-time during studies to support living expenses.", icon: <Clock className="w-8 h-8" /> },
              { title: "Post-Study Work & PR", desc: "Attractive post-study work options and skilled migration pathways for graduates.", icon: <Briefcase className="w-8 h-8" /> }
            ].map((reason, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="h-full bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)] border-[var(--color-border)] shadow-none hover:shadow-md transition-all duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-[var(--color-brand-accent)]/20 text-[var(--color-brand-accent-dark)] flex items-center justify-center mb-4">
                      {reason.icon}
                    </div>
                    <CardTitle className="text-xl">{reason.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{reason.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pathway Providers Table */}
      <section className="py-24 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Colleges & Pathway Providers</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">We work with top institutes offering diploma-to-degree pathways, giving you a smooth transition into the 2nd year of university.</p>
            </div>
            <Button size="lg" variant="default">Find Your Pathway</Button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-background)]">
            <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
              <thead className="bg-[var(--color-surface-hover)] text-[var(--color-foreground)] uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Pathway Program</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Typical Entry</th>
                  <th className="px-6 py-4">University Progression</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {[
                  { prog: "Diploma of Information Technology", dur: "8 - 12 Months", entry: "A/L Passes", next: "2nd Year Bachelor of IT" },
                  { prog: "Diploma of Business", dur: "8 - 12 Months", entry: "A/L Passes", next: "2nd Year Bachelor of Business" },
                  { prog: "Diploma of Engineering", dur: "12 Months", entry: "A/L Math/Science", next: "2nd Year Bachelor of Engineering" },
                  { prog: "Foundation Studies", dur: "8 - 12 Months", entry: "O/L Passes", next: "1st Year Bachelor Degree" }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-[var(--color-surface)]/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-[var(--color-brand-primary)] dark:text-[var(--color-brand-primary-light)]">{row.prog}</td>
                    <td className="px-6 py-4">{row.dur}</td>
                    <td className="px-6 py-4">{row.entry}</td>
                    <td className="px-6 py-4">{row.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="py-24 bg-[var(--color-brand-primary)] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-32 opacity-10 pointer-events-none">
          <Globe className="w-96 h-96" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white">Scholarships & Financial Aid</h2>
            <p className="text-xl text-white/80">Studying in Australia can be more affordable than you think. Many universities offer partial tuition fee waivers and merit scholarships.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2">Academic Merit</h3>
              <p className="text-white/70 text-sm">Up to 30% fee reductions for high-achieving students based on previous academic results.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2">Regional Scholarships</h3>
              <p className="text-white/70 text-sm">Destination Australia scholarships worth up to $15,000 per year for studying in regional areas.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl flex flex-col justify-center items-center text-center">
              <h3 className="text-lg font-semibold mb-4">Want to know what you qualify for?</h3>
              <Button variant="accent" className="w-full">Check Eligibility</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
