import type { Metadata } from "next";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import TechStack from "@/components/tech-stack/TechStack";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import Contact from "@/components/contact/Contact";
import JsonLd from "@/components/shared/JsonLd";
import { homeSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <main id="main">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
