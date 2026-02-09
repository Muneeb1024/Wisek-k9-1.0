import {  FaPhoneAlt, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

export default function TopBar() {

  return (
    <div className="bg-black text-white py-2 border-b-[0.5px] border-b-[#fa939a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden md:flex justify-between items-center">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
  
              <FaPhoneAlt className="text-[#ED1C2B] mr-2" />
              <span>Phone No: <a href="tel:03300434152" className="hover:text-[#ED1C2B] transition-colors">0330 043 4152</a></span>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <FaWhatsapp className="text-[#ED1C2B] mr-2 text-lg" />
              <span>WhatsApp: <a href="https://wa.me/447415274698" target="_blank" rel="noopener noreferrer" className="hover:text-[#ED1C2B] transition-colors">+44 7415 274698</a></span>
            </div>
          </div>

          <div className="flex items-center">
            <FaEnvelope className="text-[#ED1C2B] mr-2" />
            <span>Email: <a href="mailto:info@wisek9.co.uk" className="hover:text-[#ED1C2B] transition-colors">info@wisek9.co.uk</a></span>
          </div>
        </div>
        
        {/* Mobile: Show only Email */}
        <div className="md:hidden flex justify-center items-center">
          <div className="flex items-center">
            <FaEnvelope className="text-[#ED1C2B] mr-2" />
            <span>Email: <a href="mailto:info@wisek9.co.uk" className="hover:text-[#ED1C2B] transition-colors">info@wisek9.co.uk</a></span>
          </div>
        </div>
      </div>
    </div>
  );
}