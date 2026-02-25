"use client";
import { motion } from "framer-motion";

const achievements = [
  {
    title: "Experienced Guards",
    description:
      "All our mobile patrol officers are SIA-certified and experienced in site security.",
    icon: "/whyus/icons-1.png", // Dummy PNG
    color: "from-[#ED1D2B] to-[#c01522]",
  },
  {
    title: "Swift Action",
    description:
      "Wise-K9 teams are trained to respond quickly and effectively to any security situation.",
    icon: "/whyus/icons-2.png",
    color: "from-[#ED1D2B] to-[#c01522]",
  },
  {
    title: "Custom Solutions",
    description:
      "We understand that every client has unique security needs, which is why we offer flexible services.",
    icon: "/whyus/icons-3.png",
    color: "from-[#ED1D2B] to-[#c01522]",
  },
  {
    title: "24/7 Assurance",
    description:
      "Security threats don’t follow a schedule, and neither do we. Wise-K9 operates around the clock, ensuring your property, assets, and people are protected at all times.",
    icon: "/whyus/icons-4.png",
    color: "from-[#ED1D2B] to-[#c01522]",
  },
];

export default function WhyUS() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="excellence"
      className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50 py-16"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-white opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
            <span className="mx-4 text-[#ED1D2B] text-sm font-semibold tracking-widest uppercase">
              Why Us?
            </span>
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Why Choose Our <span className="text-[#ED1D2B]">Mobile Patrol?</span>
          </h2>

          <p className="text-md text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every Wise-K9 mobile patrol deployment begins with a comprehensive site assessment, ensuring our SIA-licensed officers are strategically positioned where they are needed most. We combine detailed operational planning with experienced personnel, marked vehicles, and GPS-monitored patrol routes to deliver a mobile patrol service that is structured, fully compliant, and consistently reliable.</p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#ED1D2B]/30"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#ED1D2B] to-[#c01522] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>

              <div className="h-full p-6 text-center">
                {/* PNG Image Circle */}
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${achievement.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl`}
                >
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <img
                      src={achievement.icon}
                      alt={achievement.title}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#ED1D2B] transition-colors duration-300">
                  {achievement.title}
                </h3>

                <p className="text-gray-600 text-xs leading-relaxed">
                  {achievement.description}
                </p>

                <div className="mt-4 h-0.5 bg-gradient-to-r from-transparent via-[#ED1D2B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}