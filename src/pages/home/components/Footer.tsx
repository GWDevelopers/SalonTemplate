export default function Footer() {
  return (
    <footer className="bg-[#F9F7F4] border-t border-gray-200 py-16 px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="text-center md:text-left">
            <img 
              src="https://static.readdy.ai/image/8054a7de0b572fc3037c5f8704bad458/f8f581e1d5693e461ec98086e54b9a1d.jpeg" 
              alt="Nail Salon Logo" 
              className="h-10 w-auto object-contain mx-auto md:mx-0 mb-2"
            />
            <p className="text-xs text-gray-500">Beautiful nails, beautiful you</p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-gray-600 hover:text-[#D4A574] transition-colors">Privacy Policy</a>
            <span className="w-px h-4 bg-gray-300"></span>
            <a href="#" className="text-xs text-gray-600 hover:text-[#D4A574] transition-colors">Terms</a>
            <span className="w-px h-4 bg-gray-300"></span>
            <a href="#" className="text-xs text-gray-600 hover:text-[#D4A574] transition-colors">Careers</a>
            <span className="w-px h-4 bg-gray-300"></span>
            <a href="#" className="text-xs text-gray-600 hover:text-[#D4A574] transition-colors">Press</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="w-6 h-6 rounded-full bg-[#D4A574] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
              <i className="ri-instagram-line text-white text-sm"></i>
            </a>
            <a href="#" className="w-6 h-6 rounded-full bg-[#D4A574] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
              <i className="ri-facebook-fill text-white text-sm"></i>
            </a>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-gray-300">
          <p className="text-xs text-gray-500">© 2025 Nail Salon & Beauty Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}