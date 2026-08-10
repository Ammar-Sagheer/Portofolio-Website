import Hero from "@/app/_components/home/Hero";
import About from "@/app/_components/home/About";
import Skills from "@/app/_components/home/Skills";
import Projects from "@/app/_components/home/Projects";
import Contact from "@/app/_components/home/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </>
  );
}
