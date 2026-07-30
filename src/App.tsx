import About from "./components/About";
import Contact from "./components/Contact";
import EducationList from "./components/EducationList";
import ExperienceList from "./components/ExperienceList";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950 text-slate-200 antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceList />
        <EducationList />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
