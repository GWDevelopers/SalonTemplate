import { useState } from 'react';
import { useInView } from '../../../hooks/useInView';

export default function Gallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { ref: titleRef, isInView: titleInView } = useInView();
  const { ref: gridRef, isInView: gridInView } = useInView();

  const images = [
    { url: 'https://readdy.ai/api/search-image?query=Elegant%20gel%20manicure%20with%20soft%20pink%20nude%20polish%20on%20almond%20shaped%20nails%20professional%20nail%20art%20photography%20with%20clean%20white%20background%20luxury%20beauty%20salon%20work%20high%20quality%20glossy%20finish%20minimal%20aesthetic%20rose%20gold%20jewelry%20accent&width=400&height=500&seq=gallery001&orientation=portrait', category: 'Gel Manicure' },
    { url: 'https://readdy.ai/api/search-image?query=Beautiful%20acrylic%20nail%20extensions%20with%20french%20tip%20design%20elegant%20square%20shape%20nails%20on%20white%20marble%20surface%20professional%20beauty%20photography%20luxury%20nail%20salon%20service%20clean%20minimal%20background%20with%20soft%20lighting&width=400&height=600&seq=gallery002&orientation=portrait', category: 'Acrylic Nails' },
    { url: 'https://readdy.ai/api/search-image?query=Seasonal%20autumn%20nail%20art%20with%20delicate%20leaf%20patterns%20and%20warm%20orange%20brown%20tones%20creative%20hand-painted%20design%20on%20elegant%20manicured%20nails%20artistic%20beauty%20work%20with%20rose%20gold%20accents%20clean%20white%20background&width=400&height=450&seq=gallery003&orientation=portrait', category: 'Seasonal Art' },
    { url: 'https://readdy.ai/api/search-image?query=Natural%20classic%20manicure%20with%20nude%20beige%20polish%20short%20rounded%20nails%20elegant%20and%20simple%20design%20professional%20nail%20care%20service%20clean%20hands%20on%20soft%20cream%20fabric%20minimal%20beauty%20photography%20luxury%20spa%20aesthetic&width=400&height=500&seq=gallery004&orientation=portrait', category: 'Natural Manicure' },
    { url: 'https://readdy.ai/api/search-image?query=Glamorous%20glitter%20gel%20nails%20with%20rose%20gold%20sparkle%20finish%20stiletto%20almond%20shape%20luxury%20nail%20design%20for%20special%20occasions%20professional%20beauty%20salon%20work%20elegant%20presentation%20on%20white%20background&width=400&height=550&seq=gallery005&orientation=portrait', category: 'Gel Manicure' },
    { url: 'https://readdy.ai/api/search-image?query=Minimalist%20geometric%20nail%20art%20with%20thin%20gold%20lines%20and%20negative%20space%20design%20modern%20abstract%20patterns%20on%20white%20and%20nude%20nails%20creative%20artistic%20manicure%20clean%20elegant%20aesthetic&width=400&height=480&seq=gallery006&orientation=portrait', category: 'Nail Art' },
    { url: 'https://readdy.ai/api/search-image?query=Romantic%20floral%20nail%20art%20with%20hand-painted%20pink%20roses%20and%20green%20leaves%20delicate%20spring%20design%20on%20soft%20pink%20base%20artistic%20beauty%20work%20elegant%20feminine%20manicure%20clean%20white%20background&width=400&height=520&seq=gallery007&orientation=portrait', category: 'Seasonal Art' },
    { url: 'https://readdy.ai/api/search-image?query=Luxury%20ombre%20gradient%20nails%20transitioning%20from%20soft%20pink%20to%20white%20smooth%20color%20blend%20on%20coffin%20shaped%20acrylic%20nails%20professional%20salon%20technique%20elegant%20beauty%20photography%20minimal%20background&width=400&height=500&seq=gallery008&orientation=portrait', category: 'Acrylic Nails' }
  ];

  return (
    <section id="gallery" className="py-24 px-8 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-800 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-5xl font-light text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Nail Art Gallery
          </h2>
          <p className="text-gray-600 text-base">Explore our latest nail designs and inspiration</p>
        </div>

        <div 
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="columns-1 md:columns-2 lg:columns-4 gap-4 space-y-4"
        >
          {images.map((image, index) => (
            <div 
              key={index}
              className={`relative break-inside-avoid rounded-xl overflow-hidden cursor-pointer group transition-all duration-800 ${
                gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: gridInView ? `${index * 100}ms` : '0ms' }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="w-full h-full">
                <img 
                  src={image.url} 
                  alt={image.category} 
                  className={`w-full h-auto object-cover transition-all duration-400 ${hoveredIndex === index ? 'scale-105 grayscale-0' : 'grayscale-[10%]'}`}
                />
              </div>
              
              {hoveredIndex === index && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                  <div className="p-5 w-full">
                    <span className="text-white text-sm font-medium">{image.category}</span>
                  </div>
                  <button className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center">
                    <i className="ri-heart-line text-white text-xl"></i>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div 
          className={`text-center mt-12 transition-all duration-800 delay-700 ${
            gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button className="px-10 py-3 border border-[#D4A574] text-[#D4A574] rounded-full text-sm font-medium hover:bg-[#D4A574] hover:text-white transition-all whitespace-nowrap cursor-pointer">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}