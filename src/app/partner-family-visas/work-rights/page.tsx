"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";

export default function WorkRights() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Partner's Work Rights" 
        subtitle="Understand what your partner is legally allowed to do."
        breadcrumb="Partner & Family / Work Rights"
      />
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] mb-8">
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
              </tbody>
            </table>
          </div>
          <Button variant="accent">Calculate Income Potential</Button>
        </div>
      </section>
    </div>
  );
}
