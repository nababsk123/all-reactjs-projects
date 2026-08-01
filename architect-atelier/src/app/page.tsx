import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Approach } from "@/components/Approach";
import { Studio } from "@/components/Studio";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <Navigation />
      <main className="flex-1">
        <Hero />
        <Work />
        <Approach />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
