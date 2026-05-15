"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";

export default function Universities() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Universities & Colleges" 
        subtitle="Explore top institutions and seamless diploma-to-degree pathways."
        breadcrumb="Study in Australia / Universities & Colleges"
        bgImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2940&auto=format&fit=crop"
      />
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container mx-auto px-4">
          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] max-w-5xl mx-auto">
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
          <div className="mt-12 text-center">
            <Button size="lg" variant="default">Find Your Perfect University</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
