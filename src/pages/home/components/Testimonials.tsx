import { useState } from 'react';
import { useInView } from '../../../hooks/useInView';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref: cardRef, isInView: cardInView } = useInView();

  const testimonials = [
    {
      text: "I've been coming here for over a year and I'm always impressed with the quality of service. The nail technicians are skilled, friendly, and really take their time to make sure everything is perfect. The salon is always clean and has such a relaxing atmosphere.",
      name: 'Sarah Mitchell',
      image: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20happy%20young%20woman%20with%20beautiful%20manicured%20nails%20smiling%20at%20camera%20natural%20beauty%20photography%20soft%20lighting%20clean%20white%20background%20elegant%20and%20friendly%20appearance&width=160&height=160&seq=testimonial001&orientation=squarish'
    },
    {
      text: "Best nail salon in town! I love how they always have the latest nail trends and colors. My gel manicure lasted for three weeks without chipping. The staff is professional and the prices are very reasonable for the quality you get.",
      name: 'Emily Rodriguez',
      image: 'https://readdy.ai/api/search-image?query=Portrait%20of%20satisfied%20female%20customer%20showing%20beautiful%20nail%20art%20happy%20expression%20professional%20beauty%20photography%20natural%20makeup%20soft%20background%20elegant%20and%20modern%20style&width=160&height=160&seq=testimonial002&orientation=squarish'
    },
    {
      text: "This is my go-to place for pedicures! The massage chairs are so comfortable and the foot massage is heavenly. I always leave feeling pampered and refreshed. The attention to detail and cleanliness standards are exceptional.",
      name: 'Jessica Chen',
      image: 'https://readdy.ai/api/search-image?query=Headshot%20of%20relaxed%20woman%20enjoying%20spa%20treatment%20peaceful%20expression%20professional%20portrait%20photography%20clean%20aesthetic%20soft%20natural%20lighting%20elegant%20beauty%20client&width=160&height=160&seq=testimonial003&orientation=squarish'
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-32 px-8 bg-gradient-to-b from-white to-[#F9F7F4]">
      <div className="max-w-[900px] mx-auto">
        <div 
          ref={cardRef as React.RefObject<HTMLDivElement>}
          className={`bg-white rounded-3xl shadow-xl p-20 relative transition-all duration-800 ${
            cardInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="absolute -top-6 -left-6 text-[72px] text-[#D4A574] leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>"</div>

          <div className="text-center">
            <p className="text-3xl font-light text-gray-800 leading-relaxed max-w-[700px] mx-auto mb-12" style={{ fontFamily: 'Playfair Display, serif' }}>
              {testimonials[currentIndex].text}
            </p>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].name} 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">{testimonials[currentIndex].name}</h4>
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-[#D4A574] text-sm"></i>
                ))}
              </div>
              <span className="inline-block px-4 py-1 bg-gray-100 rounded-full text-xs text-gray-600">Google Review</span>
            </div>
          </div>

          <button 
            onClick={handlePrev}
            className="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gray-100 hover:bg-[#D4A574] hover:text-white transition-all flex items-center justify-center cursor-pointer group"
          >
            <i className="ri-arrow-left-line text-xl text-gray-600 group-hover:text-white"></i>
          </button>

          <button 
            onClick={handleNext}
            className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gray-100 hover:bg-[#D4A574] hover:text-white transition-all flex items-center justify-center cursor-pointer group"
          >
            <i className="ri-arrow-right-line text-xl text-gray-600 group-hover:text-white"></i>
          </button>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer ${index === currentIndex ? 'bg-[#D4A574] w-8' : 'bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}