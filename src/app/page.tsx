import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

/* Recruiter-first order: proof (hero) → work → experience → about → skills → contact. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative z-[1]">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
