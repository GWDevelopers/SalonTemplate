import { useInView } from '../../../hooks/useInView';

export default function Services() {
  const { ref: titleRef, isInView: titleInView } = useInView();
  const { ref: gridRef, isInView: gridInView } = useInView();

  const services = [
    {
      title: 'Manicures',
      description: 'Classic manicures and gel manicures designed for clean, beautiful nails.',
      icon: 'ri-hand-heart-line',
      image: 'https://readdy.ai/api/search-image?query=Professional%20classic%20manicure%20service%20with%20nail%20technician%20applying%20polish%20to%20client%20hands%20in%20modern%20luxury%20nail%20salon%20with%20clean%20white%20surfaces%20and%20soft%20pink%20lighting%20elegant%20beauty%20treatment%20close-up%20with%20nail%20care%20tools%20and%20products%20minimal%20aesthetic%20high%20end%20spa%20atmosphere&width=600&height=800&seq=service001&orientation=portrait',
      overlay: 'from-pink-200/80 to-pink-300/60'
    },
    {
      title: 'Pedicures',
      description: 'Relaxing pedicure treatments including nail shaping, cuticle care, and polish.',
      icon: 'ri-footprint-line',
      image: 'https://readdy.ai/api/search-image?query=Luxury%20pedicure%20treatment%20in%20elegant%20spa%20chair%20with%20foot%20soaking%20in%20rose%20petal%20water%20bath%20clean%20modern%20nail%20salon%20interior%20with%20beige%20and%20white%20decor%20relaxing%20beauty%20service%20professional%20foot%20care%20with%20soft%20towels%20and%20natural%20lighting%20minimal%20sophisticated%20design&width=600&height=600&seq=service002&orientation=squarish',
      overlay: 'from-amber-100/80 to-amber-200/60'
    },
    {
      title: 'Acrylic & Gel Nails',
      description: 'Durable and stylish nail enhancements in a variety of colors and styles.',
      icon: 'ri-sparkling-line',
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20acrylic%20gel%20nail%20extensions%20with%20elegant%20almond%20shape%20in%20nude%20pink%20color%20displayed%20on%20white%20marble%20surface%20with%20rose%20gold%20accents%20professional%20nail%20enhancement%20service%20luxury%20beauty%20salon%20high%20quality%20artificial%20nails%20with%20glossy%20finish%20clean%20minimal%20background&width=600&height=600&seq=service003&orientation=squarish',
      overlay: 'from-gray-200/80 to-gray-300/60'
    },
    {
      title: 'Nail Art',
      description: 'Custom nail art designs for special occasions or everyday style.',
      icon: 'ri-palette-line',
      image: 'https://readdy.ai/api/search-image?query=Creative%20custom%20nail%20art%20designs%20featuring%20delicate%20floral%20patterns%20and%20geometric%20shapes%20on%20elegant%20manicured%20nails%20with%20soft%20pink%20and%20white%20colors%20artistic%20beauty%20work%20in%20luxury%20salon%20setting%20detailed%20hand-painted%20nail%20decoration%20with%20rose%20gold%20accents%20clean%20white%20background&width=600&height=600&seq=service004&orientation=squarish',
      overlay: 'from-rose-200/80 to-rose-300/60'
    }
  ];

  return (
    <section id="services" className="py-24 px-8 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-800 ${titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4A574] mb-4 font-medium">OUR SERVICES</p>
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 max-w-[40%]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Treatments We Offer
          </h2>
        </div>

        <div 
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => (
            <div 
              key={index}
              className={`relative rounded-[20px] overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-[1.02] ${index === 0 ? 'md:row-span-2' : ''} ${
                gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ 
                minHeight: index === 0 ? '700px' : '340px',
                transitionDelay: gridInView ? `${index * 150}ms` : '0ms'
              }}
            >
              <div className="absolute inset-0 w-full h-full">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover object-top"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.overlay} group-hover:opacity-90 transition-opacity`}></div>
              </div>

              <div className="relative h-full flex flex-col justify-between p-8">
                <i className={`${service.icon} text-4xl text-white`}></i>
                <div>
                  <h3 className="text-3xl font-light text-white mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {service.title}
                  </h3>
                  <p className="text-white/85 text-sm leading-relaxed max-w-[280px]">
                    {service.description}
                  </p>
                  <span className="inline-block mt-4 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More <i className="ri-arrow-right-line ml-1"></i>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}