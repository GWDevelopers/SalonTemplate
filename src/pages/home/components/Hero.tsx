import { useState, useEffect } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxScale = 1 + scrollY * 0.0003;

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://readdy.ai/api/search-image?query=Close-up%20of%20perfectly%20manicured%20hands%20with%20soft%20pink%20gel%20polish%20nails%20resting%20on%20cream%20colored%20silk%20fabric%20in%20a%20luxury%20spa%20setting%20with%20soft%20natural%20lighting%20and%20elegant%20minimalist%20aesthetic%20professional%20beauty%20photography%20high%20end%20nail%20salon%20atmosphere%20with%20rose%20gold%20accents%20and%20clean%20white%20background%20ultra%20detailed%20feminine%20and%20sophisticated&width=1920&height=1080&seq=hero001&orientation=landscape" 
          alt="Beautiful manicured nails" 
          className="w-full h-full object-cover object-top transition-transform duration-100"
          style={{ transform: `scale(${parallaxScale})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/25 to-black/30"></div>
      </div>

      <div className="relative h-full max-w-[1400px] mx-auto px-8 flex items-center">
        <div className="w-full md:w-[45%] text-white">
          <h1 
            className="text-6xl md:text-7xl font-light leading-[1.4] mb-8 animate-fade-in-up" 
            style={{ 
              fontFamily: 'Playfair Display, serif',
              animationDelay: '0.2s',
              opacity: 0,
              animationFillMode: 'forwards'
            }}
          >
            Beautiful Nails.<br />Relaxing Experience.
          </h1>
          <p 
            className="text-lg text-white/90 mb-12 max-w-[480px] leading-relaxed animate-fade-in-up"
            style={{
              animationDelay: '0.4s',
              opacity: 0,
              animationFillMode: 'forwards'
            }}
          >
            Professional manicures, pedicures, and nail art designed to help you look and feel your best.
          </p>
          <div 
            className="flex gap-4 animate-fade-in-up"
            style={{
              animationDelay: '0.6s',
              opacity: 0,
              animationFillMode: 'forwards'
            }}
          >
            <a 
              href="#contact" 
              className="px-10 py-4 bg-[#D4A574] text-white rounded-full text-sm font-medium hover:shadow-lg hover:scale-105 transition-all whitespace-nowrap cursor-pointer"
            >
              Book Appointment
            </a>
            <a 
              href="#services" 
              className="px-10 py-4 border-[1.5px] border-white text-white rounded-full text-sm font-medium hover:bg-white hover:text-[#D4A574] transition-all whitespace-nowrap cursor-pointer"
            >
              View Services
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white text-xs font-light">Scroll to explore</span>
        <i className="ri-arrow-down-line text-white text-xl"></i>
      </div>
    </section>
  );
}