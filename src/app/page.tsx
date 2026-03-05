import { Suspense } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import ProjectGrid from "./components/ProjectGrid";
import GlobalArchitectureSection from "./components/GlobalArchitectureSection";
import Timeline from "./components/Timeline";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Chatbot from "./components/Chatbot";
import Terminal from "./components/Terminal";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Hero />
      <About />

      {/* GitHub Projects Section */}
      <section id="projects" className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 font-outfit">
          Featured Projects
        </h2>
        <Suspense fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="h-64 rounded-2xl glass animate-pulse"></div>
            <div className="h-64 rounded-2xl glass animate-pulse"></div>
            <div className="h-64 rounded-2xl glass animate-pulse"></div>
          </div>
        }>
          <ProjectGrid />
        </Suspense>
      </section>

      <GlobalArchitectureSection />

      {/* Timeline Section */}
      <section id="experience" className="py-20 bg-zinc-950/50 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 font-outfit">
            My Journey
          </h2>
          <Timeline />
        </div>
      </section>

      <Education />
      <Contact />

      <Chatbot />
      <Terminal />
    </main>
  );
}
