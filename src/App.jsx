import ReactLenis from 'lenis/react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import ServiceSummary from './sections/ServiceSummary';
import Services from './sections/Services';
import About from './sections/About';
import Works from './sections/Works';
import ContactSummary from './sections/ContactSummary';
import Contact from './sections/Contact';

const App = () => {
  return (
    <ReactLenis root className="relative w-screen min-h-screen overflow-x-auto">
      <Navbar />
      <Hero />
      <ServiceSummary />
      <Services />
      <About />
      <Works />
      <ContactSummary />
      <Contact />
      <section id="home" className="h-screen bg-gray-500"></section>
      <section id="services" className="h-screen bg-indigo-500"></section>
      {/* <section id="about" className="h-screen bg-gray-500"></section> */}
    </ReactLenis>
  );
};

export default App;
