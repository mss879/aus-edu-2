"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Accordion } from "@/components/ui/accordion";

export default function StudyFAQs() {
  const faqs = [
    { title: "Can I work while studying?", content: "Yes, you can work up to 48 hours per fortnight during the semester and full-time during official semester breaks." },
    { title: "Do I need IELTS or PTE?", content: "Most universities require proof of English proficiency (IELTS, PTE, or TOEFL). The exact score depends on the course and institution." },
    { title: "What is OSHC?", content: "Overseas Student Health Cover (OSHC) is mandatory health insurance that you must maintain for the duration of your student visa." },
    { title: "Can I bring my spouse/partner?", content: "Yes, you can include your partner on your student visa application. Their work rights will depend on the level of course you are studying." }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Frequently Asked Questions" 
        subtitle="Everything you need to know about studying in Australia."
        breadcrumb="Study in Australia / FAQs"
      />
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </section>
    </div>
  );
}
