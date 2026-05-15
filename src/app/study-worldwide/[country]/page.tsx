import { countries } from "@/data/countries";
import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Wallet, GraduationCap, Building2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return countries.map((country) => ({
    country: country.id,
  }));
}

export default function CountryPage({ params }: { params: { country: string } }) {
  // Using unwrapped params directly works in client components if we don't await, but in latest Next.js it's better to await or just use the hook.
  // Actually, since we're using 'use client', generateStaticParams is not supported in client components.
  // I need to change this page to a server component or remove generateStaticParams.
  // Wait, I will just remove the 'use client' directive and make it a server component since we don't use hooks.
  const countryId = params.country;
  
  const country = countries.find(c => c.id === countryId);
  
  if (!country) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title={`Study in ${country.name}`} 
        subtitle={country.tagline}
        breadcrumb={`Study Worldwide / ${country.name}`}
        bgImage={country.image}
      />

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="font-heading text-3xl font-bold mb-6">Why Study in {country.name}?</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {country.description}
                </p>
                <div className="space-y-4">
                  {country.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start bg-[var(--color-surface)] p-4 rounded-xl border border-[var(--color-border)]">
                      <CheckCircle2 className="w-6 h-6 mr-4 text-[var(--color-brand-primary)] shrink-0" />
                      <span className="font-medium text-[var(--color-foreground)]">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-heading text-3xl font-bold mb-6 flex items-center">
                  <GraduationCap className="w-8 h-8 mr-3 text-[var(--color-brand-primary)]" />
                  Top Universities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {country.topUniversities.map((uni, i) => (
                    <div key={i} className="p-4 border border-[var(--color-border)] rounded-lg font-medium text-center hover:border-[var(--color-brand-primary)] transition-colors">
                      {uni}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar / Quick Facts */}
            <div className="space-y-8">
              <Card className="bg-[var(--color-surface)] border-[var(--color-border)] shadow-md">
                <CardHeader className="bg-[var(--color-brand-primary)] text-white rounded-t-xl">
                  <CardTitle className="text-xl">Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <div className="flex items-center text-sm text-gray-500 mb-1">
                      <Wallet className="w-4 h-4 mr-2" /> Tuition Fees (Approx)
                    </div>
                    <div className="font-bold text-lg">{country.tuitionFees}</div>
                  </div>
                  <div className="border-t border-[var(--color-border)] pt-4">
                    <div className="flex items-center text-sm text-gray-500 mb-1">
                      <Building2 className="w-4 h-4 mr-2" /> Cost of Living (Approx)
                    </div>
                    <div className="font-bold text-lg">{country.costOfLiving}</div>
                  </div>
                  <div className="border-t border-[var(--color-border)] pt-6">
                    <Button size="lg" className="w-full">Apply Now</Button>
                  </div>
                </CardContent>
              </Card>

              <div className="bg-gradient-to-br from-[var(--color-brand-primary)] to-blue-800 p-8 rounded-xl text-white text-center shadow-lg">
                <h3 className="font-bold text-2xl mb-4">Need help deciding?</h3>
                <p className="text-white/80 mb-6 text-sm">
                  Speak to our {country.name} education experts for a free profile evaluation.
                </p>
                <Link href="/contact">
                  <Button variant="accent" className="w-full">Book Consultation</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
