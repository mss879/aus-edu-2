"use client";

import { PageHero } from "@/components/ui/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const offices = [
    {
      city: "Colombo (Head Office)",
      address: "Level 2, Access Tower, 278 Union Place",
      phone: "+94 11 234 5678",
      email: "colombo@aec.com.lk"
    },
    {
      city: "Melbourne",
      address: "Suite 405, 343 Little Collins Street, VIC 3000",
      phone: "+61 3 9654 3210",
      email: "melbourne@aec.com.au"
    },
    {
      city: "Adelaide",
      address: "Level 1, 55 Gawler Place, SA 5000",
      phone: "+61 8 8234 5678",
      email: "adelaide@aec.com.au"
    },
    {
      city: "Dubai",
      address: "Office 112, Block 4, Knowledge Village",
      phone: "+971 4 367 8901",
      email: "dubai@aec.ae"
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Contact Us" 
        subtitle="Book Your Free Consultation Today"
        breadcrumb="Contact Us"
        bgImage="https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-24 bg-[var(--color-background)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="font-heading text-3xl font-bold mb-4">Send Us a Message</h2>
                <p className="text-gray-600 dark:text-gray-400">Fill out the form below and one of our education counselors will get back to you within 24 hours.</p>
              </div>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                    <input id="firstName" className="w-full h-12 px-4 rounded-md border border-[var(--color-border)] bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                    <input id="lastName" className="w-full h-12 px-4 rounded-md border border-[var(--color-border)] bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                  <input id="email" type="email" className="w-full h-12 px-4 rounded-md border border-[var(--color-border)] bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]" placeholder="john@example.com" />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="interest" className="text-sm font-medium">I am interested in</label>
                  <select id="interest" className="w-full h-12 px-4 rounded-md border border-[var(--color-border)] bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]">
                    <option value="">Select an option</option>
                    <option value="study">Studying in Australia</option>
                    <option value="pr">PR Pathways</option>
                    <option value="family">Partner/Family Visas</option>
                    <option value="tours">University Tours</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <textarea id="message" rows={5} className="w-full p-4 rounded-md border border-[var(--color-border)] bg-transparent focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]" placeholder="How can we help you?"></textarea>
                </div>
                
                <Button size="lg" className="w-full" type="submit">Submit Request</Button>
              </form>
            </div>
            
            {/* Global Offices */}
            <div>
              <div className="mb-8">
                <h2 className="font-heading text-3xl font-bold mb-4">Our Global Offices</h2>
                <p className="text-gray-600 dark:text-gray-400">With 4 locations worldwide, we provide seamless support from your home country to your destination.</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {offices.map((office, i) => (
                  <Card key={i} className="bg-[var(--color-surface)] border-[var(--color-border)]">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-4 text-[var(--color-brand-primary)] flex items-center">
                        <Globe className="w-5 h-5 mr-2" />
                        {office.city}
                      </h3>
                      <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                        <li className="flex items-start">
                          <MapPin className="w-4 h-4 mr-2 shrink-0 mt-0.5 text-[var(--color-brand-accent)]" />
                          {office.address}
                        </li>
                        <li className="flex items-center">
                          <Phone className="w-4 h-4 mr-2 shrink-0 text-[var(--color-brand-accent)]" />
                          {office.phone}
                        </li>
                        <li className="flex items-center">
                          <Mail className="w-4 h-4 mr-2 shrink-0 text-[var(--color-brand-accent)]" />
                          {office.email}
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-[var(--color-brand-primary)]" />
                  Business Hours (Colombo)
                </h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex justify-between border-b border-[var(--color-border)] pb-2">
                    <span>Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 5:30 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-[var(--color-border)] pb-2 pt-2">
                    <span>Saturday</span>
                    <span className="font-medium">9:00 AM - 1:00 PM</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span>Sunday & Public Holidays</span>
                    <span className="font-medium text-rose-500">Closed</span>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
