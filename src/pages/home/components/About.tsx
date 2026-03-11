import { useInView } from '../../../hooks/useInView';

export default function About() {
  const { ref: imageRef, isInView: imageInView } = useInView();
  const { ref: contentRef, isInView: contentInView } = useInView();

  const highlights = [
    'Licensed and certified nail technicians',
    'Sterilized tools and clean environment',
    'Premium nail care products'
  ];

  return (
    <section id="about" className="py-24 px-8 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-0">
          <div 
            ref={imageRef as React.RefObject<HTMLDivElement>}
            className={`w-full md:w-[60%] relative transition-all duration-800 ${
              imageInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="w-full h-[600px] rounded-3xl overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20nail%20technician%20working%20on%20client%20manicure%20in%20modern%20luxury%20salon%20close-up%20of%20hands%20applying%20gel%20polish%20with%20precision%20clean%20white%20workspace%20with%20organized%20nail%20tools%20and%20products%20soft%20natural%20lighting%20elegant%20beauty%20service%20atmosphere%20minimal%20aesthetic%20with%20rose%20gold%20accents&width=1000&height=1200&seq=about001&orientation=portrait" 
                alt="Nail Technician at Work" 
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-[#D4A574] rounded-lg"></div>
          </div>

          <div className="w-full md:w-[40%] md:-ml-20 mt-12 md:mt-0">
            <div 
              ref={contentRef as React.RefObject<HTMLDivElement>}
              className={`bg-white rounded-[20px] shadow-2xl p-16 relative z-10 transition-all duration-800 ${
                contentInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4A574] mb-4 font-medium">ABOUT US</p>
              <h2 className="text-4xl font-light text-gray-900 mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
                Your Relaxation Destination
              </h2>

              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Welcome to our nail salon, where beauty meets relaxation. We are dedicated to providing exceptional nail care services in a clean, comfortable, and welcoming environment.
                </p>
                <p>
                  Our experienced team of nail technicians is passionate about helping you achieve beautiful, healthy nails. We use only high-quality products and maintain the highest standards of cleanliness and sanitation.
                </p>
                <p>
                  Whether you're looking for a classic manicure, trendy nail art, or a relaxing pedicure, we're here to make your experience memorable. Your satisfaction and comfort are our top priorities.
                </p>
              </div>

              <div className="mt-10 space-y-5">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                      <i className="ri-checkbox-circle-fill text-base text-[#D4A574]"></i>
                    </div>
                    <p className="text-sm font-medium text-gray-700">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <svg width="200" height="40" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 20 Q 50 10, 100 20 T 200 20" stroke="#D4A574" strokeWidth="2" fill="none" opacity="0.3"/>
          </svg>
        </div>
      </div>
    </section>
  );
}