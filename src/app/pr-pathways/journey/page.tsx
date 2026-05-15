"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Timeline } from "@/components/ui/timeline";

export default function JourneyToPR() {
  const journeySteps = [
    { title: "Study in Australia", timeframe: "2-4 Years", description: "Complete your degree at an Australian university." },
    { title: "485 Graduate Visa", timeframe: "2-4 Years", description: "Get post-study work rights after graduation." },
    { title: "Gain Experience", timeframe: "1-2 Years", description: "Participate in a Professional Year program." },
    { title: "Apply for PR", timeframe: "Processing varies", description: "Apply for visas like 189, 190, or 491." }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Your Step-by-Step Journey to PR" 
        subtitle="The roadmap from student to resident."
        breadcrumb="PR Pathways / Journey"
      />
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 max-w-4xl">
          <Timeline items={journeySteps} />
        </div>
      </section>
    </div>
  );
}
