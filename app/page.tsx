import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";

const Projects = dynamic(() => import("@/components/Projects"));
const CompetitiveProgramming = dynamic(
  () => import("@/components/CompetitiveProgramming")
);
const Experience = dynamic(() => import("@/components/Experience"));
const Achievements = dynamic(() => import("@/components/Achievements"));
const GithubStats = dynamic(() => import("@/components/GithubStats"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <CompetitiveProgramming />
      <Experience />
      <Achievements />
      <GithubStats />
      <Testimonials />
      <Contact />
    </>
  );
}
