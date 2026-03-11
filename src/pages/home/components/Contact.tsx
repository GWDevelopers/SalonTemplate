import { useState, FormEvent } from 'react';
import { useInView } from '../../../hooks/useInView';

export default function Contact() {
  const { ref: infoRef, isInView: infoInView } = useInView();
  const { ref: formRef, isInView: formInView } = useInView();
  const { ref: mapRef, isInView: mapInView } = useInView();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formBody = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        formBody.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d6oc2eblgirdouph2p10', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString()
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          date: '',
          time: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-8 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="w-full md:w-1/2">
            <h2 
              className={`text-5xl font-light text-gray-900 mb-4 transition-all duration-800 ${
                infoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Visit Our Salon
            </h2>
            <p 
              className={`text-gray-600 mb-12 transition-all duration-800 delay-100 ${
                infoInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              We'd love to see you
            </p>

            <div 
              ref={infoRef as React.RefObject<HTMLDivElement>}
              className="space-y-10"
            >
              {[
                { icon: 'ri-map-pin-line', delay: 200 },
                { icon: 'ri-phone-line', delay: 300 },
                { icon: 'ri-time-line', delay: 400 }
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`flex gap-5 transition-all duration-800 ${
                    infoInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${item.delay}ms` }}
                >
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <i className={`${item.icon} text-2xl text-[#D4A574]`}></i>
                  </div>
                  {index === 0 && (
                    <div>
                      <p className="text-lg font-medium text-gray-800 mb-2">123 Beauty Lane, Suite 100<br />Los Angeles, CA 90028</p>
                      <a href="#" className="text-sm text-[#D4A574] hover:underline inline-flex items-center gap-1">
                        Get Directions <i className="ri-arrow-right-line"></i>
                      </a>
                    </div>
                  )}
                  {index === 1 && (
                    <div>
                      <p className="text-lg font-medium text-gray-800 mb-2">(555) 123-4567</p>
                      <a href="tel:5551234567" className="text-sm text-[#D4A574] hover:underline">Call Now</a>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="space-y-2">
                      <div className="flex justify-between gap-8">
                        <span className="text-base font-medium text-gray-800">Monday - Friday</span>
                        <span className="text-base text-gray-600">9:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span className="text-base font-medium text-gray-800">Saturday</span>
                        <span className="text-base text-gray-600">10:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span className="text-base font-medium text-gray-800">Sunday</span>
                        <span className="text-base text-gray-600">11:00 AM - 5:00 PM</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form 
              ref={formRef as React.RefObject<HTMLFormElement>}
              id="bookingForm" 
              data-readdy-form 
              onSubmit={handleSubmit} 
              className={`mt-12 space-y-6 transition-all duration-800 delay-500 ${
                formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                />
                <select
                  name="service"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                >
                  <option value="">Select Service</option>
                  <option value="Manicure">Manicure</option>
                  <option value="Pedicure">Pedicure</option>
                  <option value="Gel Manicure">Gel Manicure</option>
                  <option value="Acrylic Full Set">Acrylic Full Set</option>
                  <option value="Nail Art">Nail Art</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                />
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#D4A574] transition-colors"
                />
              </div>

              <textarea
                name="message"
                placeholder="Special requests or notes (optional)"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                maxLength={500}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#D4A574] transition-colors resize-none"
              ></textarea>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-12 py-5 bg-[#D4A574] text-white rounded-full text-sm font-medium hover:shadow-lg hover:scale-[1.02] transition-all whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Book Appointment'}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm text-center">
                  Thank you! Your appointment request has been submitted. We'll contact you shortly to confirm.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm text-center">
                  Something went wrong. Please try again or call us directly.
                </div>
              )}
            </form>
          </div>

          <div 
            ref={mapRef as React.RefObject<HTMLDivElement>}
            className={`w-full md:w-1/2 transition-all duration-800 ${
              mapInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="w-full h-[800px] rounded-[20px] overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.4537!2d-118.3287!3d34.0979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA1JzUyLjQiTiAxMTjCsDE5JzQzLjMiVw!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}