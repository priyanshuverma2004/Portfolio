import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Education from "./components/Eductaion";

function App() {
  return (
    <div className="bg-neutral-950 text-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Education/>
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
