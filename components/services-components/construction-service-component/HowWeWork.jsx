const services = [
  {
    icon: "/howwe/icons-1.png",
    title: "Consultation",
    description: "We begin by understanding your specific security challenges.",
  },
  {
    icon: "/howwe/icons-2.png",
    title: "Planning",
    description:
      "A detailed site assessment helps us create a comprehensive security strategy.",
  },
  {
    icon: "/howwe/icons-3.png",
    title: "Deployment",
    description:
      "Our skilled professional and trained guards are deployed to ensure effective protection.",
  },
  {
    icon: "/howwe/icons-4.png",
    title: "Deterrence",
    description:
      "Our teams patrol your site, creating a strong barrier against situations before they happen.",
  },
  {
    icon: "/howwe/icons-5.png",
    title: "Swift Response",
    description:
      "In emergencies, our teams act quickly to secure and manage any situation.",
  },
];

function ServiceCard({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4 bg-white border border-gray-200 rounded-2xl px-5 py-5 hover:shadow-md hover:border-[#ED1D2B]/20 transition-all duration-200 group">
      {/* PNG Icon */}
      <div className="flex-shrink-0 mt-0.5">
        <div className="w-10 h-10 bg-[#ED1D2B] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
          <img src={icon} alt={title} className="w-7 h-7 object-contain" />
        </div>
      </div>

      {/* Text */}
      <div>
        <h3 className="font-bold text-gray-900 text-base mb-1">{title}</h3>
        <p className="text-gray-500 text-sm leading-snug">{description}</p>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-[74.5rem] mx-auto">
        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#ED1D2B] mb-8">
          How Our Construction Site Security Works?
        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
