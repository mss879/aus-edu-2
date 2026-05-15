"use client";

import { PageHero } from "@/components/ui/page-hero";

export default function PRCategories() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Permanent Residency Categories" 
        subtitle="Understand the different subclasses for skilled migration."
        breadcrumb="PR Pathways / Categories"
      />
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container mx-auto px-4">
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
                  <td className="px-6 py-4">65+</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Skilled Nominated (190)</td>
                  <td className="px-6 py-4">State/Territory Gov</td>
                  <td className="px-6 py-4">Live in nominating state</td>
                  <td className="px-6 py-4">65+</td>
                </tr>
                <tr className="hover:bg-[var(--color-surface)]/50">
                  <td className="px-6 py-4 font-bold text-[var(--color-brand-primary)] dark:text-white">Skilled Regional (491)</td>
                  <td className="px-6 py-4">State or Family</td>
                  <td className="px-6 py-4">Designated regional areas</td>
                  <td className="px-6 py-4">65+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
