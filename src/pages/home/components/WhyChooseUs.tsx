import { useInView } from '../../../hooks/useInView';

export default function WhyChooseUs() {
  const { ref: imageRef, isInView: imageInView } = useInView();
  const { ref: contentRef, isInView: contentInView } = useInView();

  const features = [
    { icon: 'ri-user-star-line', text: 'Experienced nail technicians' },
    { icon: 'ri-home-smile-line', text: 'Clean and relaxing salon environment' },
    { icon: 'ri-award-line', text: 'High quality nail products' },
    { icon: 'ri-palette-line', text: 'Wide variety of nail colors and styles' },
    { icon: 'ri-customer-service-2-line', text: 'Friendly and professional service' }
  ];

  return (
    <section className="py-32 px-8 bg-[#F9F7F4]">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-16">
        <div 
          ref={imageRef as React.RefObject<HTMLDivElement>}
          className={`w-full md:w-[40%] transition-all duration-800 ${
            imageInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}
        >
          <div className="w-full h-[500px] rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="https://readdy.ai/api/search-image?query=Modern%20luxury%20nail%20salon%20interior%20with%20clean%20white%20manicure%20stations%20and%20comfortable%20chairs%20elegant%20minimalist%20design%20with%20soft%20beige%20and%20pink%20accents%20bright%20natural%20lighting%20through%20large%20windows%20professional%20beauty%20spa%20atmosphere%20with%20organized%20nail%20polish%20displays%20and%20rose%20gold%20fixtures%20welcoming%20and%20relaxing%20environment&width=800&height=1000&seq=whychoose001&orientation=portrait" 
              alt="Salon Interior" 
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="w-full md:w-[55%] relative">
          <div className="absolute -left-20 top-0 text-[240px] text-[#D4A574] opacity-[0.08] leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>"</div>
          
          <div 
            ref={contentRef as React.RefObject<HTMLDivElement>}
            className="relative z-10"
          >
            <p 
              className={`text-xs uppercase tracking-[0.2em] text-[#D4A574] mb-4 font-medium transition-all duration-800 ${
                contentInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              WHY CHOOSE US
            </p>
            <h2 
              className={`text-4xl md:text-5xl font-light text-gray-900 mb-12 transition-all duration-800 delay-100 ${
                contentInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Your Relaxation Destination
            </h2>

            <div className="space-y-10">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className={`flex items-center gap-5 transition-all duration-800 ${
                    contentInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ transitionDelay: contentInView ? `${200 + index * 100}ms` : '0ms' }}
                >
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <i className={`${feature.icon} text-2xl text-[#D4A574]`}></i>
                  </div>
                  <p className="text-lg text-gray-700 font-medium">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}