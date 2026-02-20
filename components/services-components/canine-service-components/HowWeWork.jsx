import {
  FaComments,
  FaClipboardList,
  FaUserShield,
  FaEye,
  FaBolt,
} from "react-icons/fa";

const services = [
  {
    icon: <FaComments />,
    title: "Consultation",
    description:
      "We begin by understanding your specific security challenges and operational requirements.",
  },
  {
    icon: <FaClipboardList />,
    title: "Planning",
    description:
      "A detailed site assessment allows us to develop a strategic and structured security plan.",
  },
  {
    icon: <FaUserShield />,
    title: "Deployment",
    description:
      "Our skilled professional and trained canine security teams are deployed to ensure effective protection.",
  },
  {
    icon: <FaEye />,
    title: "Deterrence",
    description:
      "Highly visible patrols create a strong preventive presence, reducing risks before incidents occur.",
  },
  {
    icon: <FaBolt />,
    title: "Swift Response",
    description:
      "In critical situations, our rapid response teams act immediately to secure and manage the environment.",
  },
];

function ServiceCard({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4 bg-white border border-gray-200 rounded-2xl px-5 py-5 hover:shadow-md hover:border-[#ED1D2B]/20 transition-all duration-200 group">
      {/* Icon */}
      <div
        className="text-[#ED1D2B] text-xl mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-200"
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* Text */}
      <div>
        <h3 className="font-bold text-gray-900 text-base mb-1">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-snug">
          {description}
        </p>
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
          How Our Canine Service Works?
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