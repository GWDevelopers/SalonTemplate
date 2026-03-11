import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-[1400px] mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center">
            {/* Logo Placeholder - Replace this div with your actual logo image or SVG */}
            <div className={`h-12 px-6 flex items-center justify-center border-2 border-dashed rounded-md transition-colors ${scrolled ? 'border-gray-300 text-gray-400' : 'border-white/40 text-white/60'}`}>
              <span className="text-sm font-medium whitespace-nowrap">YOUR LOGO</span>
            </div>
            {/* Example: <img src="/your-logo.png" alt="Nail Salon Logo" className="h-12 w-auto object-contain" /> */}
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a href="#services" className={`text-sm font-medium transition-colors ${scrolled ? 'text-gray-600 hover:text-[#D4A574]' : 'text-white/90 hover:text-white'}`}>Services</a>
            <a href="#gallery" className={`text-sm font-medium transition-colors ${scrolled ? 'text-gray-600 hover:text-[#D4A574]' : 'text-white/90 hover:text-white'}`}>Gallery</a>
            <a href="#pricing" className={`text-sm font-medium transition-colors ${scrolled ? 'text-gray-600 hover:text-[#D4A574]' : 'text-white/90 hover:text-white'}`}>Pricing</a>
            <a href="#about" className={`text-sm font-medium transition-colors ${scrolled ? 'text-gray-600 hover:text-[#D4A574]' : 'text-white/90 hover:text-white'}`}>About</a>
          </div>
          <a 
            href="#contact" 
            className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${scrolled ? 'border border-[#D4A574] text-[#D4A574] hover:bg-[#D4A574] hover:text-white' : 'border border-white text-white hover:bg-white hover:text-[#D4A574]'}`}
          >
            Book Now
          </a>
        </div>
      </nav>

      <Hero />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Pricing />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}