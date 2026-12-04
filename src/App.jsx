import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
// import Skills from "./components/Skills";

export default function App() {
  return (
    <>
      {/* Fixed navigation */}
      <Navbar />

      {/* HOME / HERO */}
      <div id="home">
        <Hero />
      </div>

      {/* ABOUT */}
      <div id="about">
        <About />
      </div>

      {/* SKILLS (build later) */}
      {/* <div id="skills"><Skills /></div> */}

      {/* PROJECTS (build later) */}
      <div id="projects">
        <Projects />
      </div>

      <div id="contact">
        <Contact />
      </div>
    </>
  );
}
