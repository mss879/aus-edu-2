"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, MapPin, Briefcase, FileSignature, Home, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Pre-Departure Services",
      description: "University selection, visa application processing, and comprehensive pre-departure briefings to ensure you are fully prepared.",
      icon: <FileSignature className="w-8 h-8" />
    },
    {
      title: "Arrival & Settlement",
      description: "Airport pickup, temporary accommodation arranging, bank account setup, and obtaining your Tax File Number (TFN).",
      icon: <MapPin className="w-8 h-8" />
    },
    {
      title: "Post-Study Career Services",
      description: "Resume building, interview prep, and connecting graduates with employers for the 485 and 482 visas.",
      icon: <Briefcase className="w-8 h-8" />
    },
    {
      title: "IELTS / PTE Preparation",
      description: "In-house training and mock tests to help you achieve the required English proficiency scores for your visa and university.",
      icon: <BookOpen className="w-8 h-8" />
    },
    {
      title: "Partner & Family Visas",
      description: "Expert assistance with dependent visas, ensuring your loved ones can join you without administrative hurdles.",
      icon: <Home className="w-8 h-8" />
    },
    {
      title: "24/7 Student Support",
      description: "Our offices in Colombo, Melbourne, Adelaide, and Dubai ensure someone is always awake to assist you in an emergency.",
      icon: <PhoneCall className="w-8 h-8" />
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Our Comprehensive Services" 
        subtitle="Supporting You From Initial Consultation to Career Placement"
        breadcrumb="Services"
        bgImage="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">An End-to-End Solution</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Unlike traditional agents who stop caring once your visa is approved, AEC remains your partner throughout your entire international journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-brand-primary)]/50 transition-colors">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center mb-4">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Button size="lg" variant="accent">Book Your Free Assessment</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
