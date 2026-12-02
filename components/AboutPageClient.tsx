"use client";

import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ExperienceAreas } from "@/components/ExperienceAreas";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { PresalesRoles } from "@/components/PresalesRoles";

export function AboutPageClient() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <PresalesRoles />
        <ExperienceAreas />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
