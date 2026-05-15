"use client";

import { PageHero } from "@/components/ui/page-hero";

export default function SchoolTypes() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="School Types & Programs" 
        subtitle="Government, Independent, and Catholic Schools."
        breadcrumb="Schools / School Types"
      />
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 max-w-4xl">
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
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
