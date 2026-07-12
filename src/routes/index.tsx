import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Philosophy } from "@/components/landing/Philosophy";
import { Quality } from "@/components/landing/Quality";
import { Source } from "@/components/landing/Source";
import { Products } from "@/components/landing/Products";
import { Testimonials } from "@/components/landing/Testimonials";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { Process } from "@/components/landing/Process";
import { Service } from "@/components/landing/Service";
import { FAQ } from "@/components/landing/FAQ";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative bg-background text-foreground">
      <Nav />
      <Hero />
      <TrustStrip />
      <Philosophy />
      <Quality />
      <Process />
      <Source />
      <Products />
      <Service />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
