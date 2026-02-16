import Image from "next/image";
import { Check } from "lucide-react";

export default function MobilePatrolSection() {
  return (
    <section className="relative w-full bg-white py-24 overflow-hidden">

      {/* Decorative background */}
      <div className="absolute -left-20 top-40 w-72 h-72 bg-[#DA1A27]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Top Grid Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#DA1A27]/10 rounded-2xl blur-xl group-hover:bg-[#DA1A27]/20 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/services/mobile-patrol.jpg" // Replace with correct path
                alt="Wise-K9 Mobile Patrol"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-6">
              Strategic approach to mobile patrol security
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-black"></div>
              <div className="w-16 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 font-medium mb-6">
              Keep your property safe and secure with Wise-K9 mobile patrol
              services in London
            </p>

            <ul className="space-y-4">
              {[
                "Designed for vast areas",
                "Easily detect suspicious activity",
                "Providing mobile patrol services with dogs",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-700">
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#DA1A27]/10">
                    <Check size={16} className="text-[#DA1A27]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <button className="mt-8 px-6 py-3 bg-[#DA1A27] text-white rounded-xl shadow-lg hover:bg-[#b51620] transition duration-300">
              Book Mobile Patrol
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-24 border-t border-gray-200"></div>

        {/* Content Sections */}
        <div className="max-w-5xl space-y-16">

          {/* Section 1 */}
          <div>
            <h3 className="text-3xl font-semibold text-gray-900 mb-4">
              We address everything related to mobile patrol security services
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our security officers drive around the area to ensure everything
              runs smoothly and as usual. People forget to close their doors or
              windows. Our security guards check and inform the property owner.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Mobile patrol security is a useful security option, as guards move
              24/7 to protect the people they are assigned to keep safe.
              Wise-K9 Mobile Patrol security services prevent any trespassing,
              violence, or vandalism across the city they serve.
            </p>
          </div>

          {/* Section 2 */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Your right mobile patrol security partners
            </h3>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Mobile patrol security across the UK is among the best in the
              industry. It ranks as one of the top security services, offering
              coverage that manned guards alone cannot. Wise-K9 approach to
              Mobile Patrol, rooted in confidence and clarity, helps you secure
              valuable properties and reduce stress.
            </p>
          </div>

          {/* Section 3 */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Mobile patrol services with dogs are also available
            </h3>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 mb-6">
              We help you experience a sense of satisfaction and rigorously
              protect and prioritize security experiences that keep you relaxed
              and protected.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Random checks to prevent any potential intruders",
                "Monitoring unusual activity",
                "Inspect doors and windows, ensuring gates and fences are properly locked",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#DA1A27]/10 mt-1">
                    <Check size={16} className="text-[#DA1A27]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-gray-600 mb-4">
              We create a custom approach that suits each client’s unique
              security needs and bring extensive protection and safety
              experience with tested methods.
            </p>

            <ul className="space-y-4">
              {[
                "How can I take advantage of the most advanced security options?",
                "What are the appropriate measures and protective techniques?",
                "How can I better prepare for security risks?",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-700">
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#DA1A27]/10 mt-1">
                    <Check size={16} className="text-[#DA1A27]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
}
