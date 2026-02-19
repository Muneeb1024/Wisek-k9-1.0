import {
  FaShieldAlt,
  FaBuilding,
  FaCar,
  FaHome,
  FaUsers,
  FaBroom,
} from "react-icons/fa";

const services = [
  {
    icon: <FaShieldAlt />,
    title: "Consultation",
    description: "We begin by understanding your specific security challenges.",
  },
  {
    icon: <FaBuilding />,
    title: "Planning",
    description: "A detailed site assessment helps us create a comprehensive security strategy.",
  },
  {
    icon: <FaBuilding />,
    title: "Deployment",
    description: "Our skilled proffesional and trained guards are deployed to ensure effective protection.",
  },
  {
    icon: <FaUsers />,
    title: "Deterrence",
    description: "Our teams patrol your site, creating a strong barrier against situations before they happen.",
  },
  {
    icon: <FaCar />,
    title: "Swift Response",
    description: "In emergencies, our teams act quickly to secure and manage any situation.",
  }
];

export default function ServicesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-[74.5rem] mx-auto">
        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#ED1D2B] mb-8">
          How Our Canine Service Works?

        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex items-start gap-4 bg-white border border-gray-200 rounded-2xl px-5 py-5 hover:shadow-md hover:border-[#ED1D2B]/20 transition-all duration-200 cursor-pointer group"
            >
              {/* Icon */}
              <div className="text-[#ED1D2B] text-xl mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                {service.icon}
              </div>

              {/* Text */}
              <div>
                <h3 className="font-bold text-gray-900 text-base mb-1">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-snug">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}