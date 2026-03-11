import { useInView } from '../../../hooks/useInView';

export default function Pricing() {
  const { ref: titleRef, isInView: titleInView } = useInView();
  const { ref: gridRef, isInView: gridInView } = useInView();

  const services = [
    {
      name: 'Manicure',
      price: '$25',
      description: 'Classic nail shaping, cuticle care, and polish application',
      image: 'https://readdy.ai/api/search-image?query=Close-up%20of%20elegant%20classic%20manicure%20with%20natural%20pink%20polish%20on%20perfectly%20shaped%20nails%20hands%20resting%20on%20white%20marble%20surface%20in%20luxury%20spa%20setting%20soft%20natural%20lighting%20professional%20beauty%20photography%20clean%20minimalist%20aesthetic%20high%20end%20nail%20salon%20feminine%20and%20sophisticated%20cream%20background&width=400&height=300&seq=pricing001&orientation=landscape',
      color: 'bg-pink-50'
    },
    {
      name: 'Pedicure',
      price: '$35',
      description: 'Relaxing foot treatment with nail care and polish',
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20pedicure%20with%20coral%20polish%20on%20perfectly%20groomed%20toenails%20feet%20resting%20on%20soft%20white%20towel%20in%20luxury%20spa%20environment%20with%20rose%20petals%20and%20candles%20soft%20warm%20lighting%20professional%20beauty%20photography%20relaxing%20atmosphere%20high%20end%20nail%20salon%20clean%20elegant%20aesthetic%20cream%20background&width=400&height=300&seq=pricing002&orientation=landscape',
      color: 'bg-amber-50'
    },
    {
      name: 'Gel Manicure',
      price: '$40',
      description: 'Long-lasting gel polish with UV curing',
      image: 'https://readdy.ai/api/search-image?query=Stunning%20gel%20manicure%20with%20glossy%20rose%20gold%20polish%20on%20almond%20shaped%20nails%20hands%20positioned%20elegantly%20on%20white%20silk%20fabric%20in%20luxury%20spa%20setting%20with%20UV%20lamp%20in%20background%20soft%20natural%20lighting%20professional%20beauty%20photography%20high%20end%20nail%20salon%20sophisticated%20feminine%20aesthetic%20cream%20background&width=400&height=300&seq=pricing003&orientation=landscape',
      color: 'bg-rose-50',
      featured: true
    },
    {
      name: 'Acrylic Full Set',
      price: '$55',
      description: 'Complete acrylic nail extensions with shaping',
      image: 'https://readdy.ai/api/search-image?query=Gorgeous%20acrylic%20nail%20extensions%20with%20nude%20pink%20polish%20long%20coffin%20shaped%20nails%20perfectly%20sculpted%20hands%20on%20white%20marble%20surface%20in%20luxury%20spa%20setting%20with%20nail%20tools%20in%20background%20soft%20natural%20lighting%20professional%20beauty%20photography%20high%20end%20nail%20salon%20elegant%20aesthetic%20cream%20background&width=400&height=300&seq=pricing004&orientation=landscape',
      color: 'bg-purple-50'
    },
    {
      name: 'Custom Nail Art',
      price: 'Varies',
      description: 'Personalized designs for any occasion',
      image: 'https://readdy.ai/api/search-image?query=Creative%20custom%20nail%20art%20design%20with%20intricate%20floral%20patterns%20and%20gold%20accents%20on%20stiletto%20shaped%20nails%20hands%20positioned%20artistically%20on%20white%20background%20in%20luxury%20spa%20setting%20soft%20natural%20lighting%20professional%20beauty%20photography%20high%20end%20nail%20salon%20artistic%20feminine%20aesthetic%20cream%20background&width=400&height=300&seq=pricing005&orientation=landscape',
      color: 'bg-blue-50'
    }
  ];

  return (
    <section id="pricing" className="py-24 px-8 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div 
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-800 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-5xl font-light text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Transparent Pricing
          </h2>
          <p className="text-gray-600 text-sm">Starting prices for our most popular services</p>
        </div>

        <div 
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5"
        >
          {services.map((service, index) => (
            <div 
              key={index}
              className={`bg-white rounded-2xl overflow-hidden transition-all duration-800 hover:shadow-xl ${
                service.featured ? 'border-2 border-[#D4A574] shadow-lg scale-105' : 'border border-gray-200 shadow-md'
              } ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: gridInView ? `${index * 100}ms` : '0ms' }}
            >
              <div className="w-full h-32 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-medium text-gray-900 mb-2">{service.name}</h3>
                <p className="text-xs text-gray-500 mb-2">starting from</p>
                <p className="text-4xl font-bold text-[#D4A574] mb-4">{service.price}+</p>
                
                <div className="w-[60%] h-px bg-gray-200 mx-auto mb-4"></div>
                
                <p className="text-sm text-gray-600 leading-relaxed max-w-[200px] mx-auto mb-6">
                  {service.description}
                </p>

                <a href="#contact" className="inline-flex items-center gap-1 text-[#D4A574] text-xs font-medium hover:gap-2 transition-all cursor-pointer">
                  Book Service <i className="ri-arrow-right-line"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}