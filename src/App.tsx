import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import { Analytics } from "@vercel/analytics/next";

function App() {
  return (
    <div className="min-h-screen bg-[#1A1A2E] text-white overflow-x-hidden">
      <Analytics/>
      <Hero />
      <About />
      <Projects />
      <Achievements />
      <Certifications />
      <Contact />
    </div>
  );
}

export default App;
