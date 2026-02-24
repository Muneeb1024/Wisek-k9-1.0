import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

export default function CanineSecuritySection() {
  return (
    <section className="relative w-full bg-white py-16 overflow-hidden">
      {/* Decorative Accent */}
      <div className="absolute -left-24 top-52 w-80 h-80 bg-[#DA1A27]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ================= HERO GRID ================= */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#DA1A27]/10 rounded-2xl blur-xl group-hover:bg-[#DA1A27]/20 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/services/canine.jpg" // Replace with actual path
                alt="Wise-K9 Canine Security"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Professional Canine Security Services
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-black"></div>
              <div className="w-16 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <div className="max-w-5xl space-y-16 mb-10">
              {/* Section 1 */}
              <div>
                {/* <h3 className="text-3xl font-semibold text-gray-900 mb-4">
                  Our Canine Security Services are leading the way
                </h3> */}

                {/* <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[3px] bg-black"></div>
                  <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
                </div> */}

                <p className="text-gray-600 leading-relaxed">
                  Wise-K9 provides professional canine security services across
                  multiple sectors. Our SIA-licensed handlers work alongside
                  trained dogs to deliver effective patrol and guarding
                  services. The visible presence of our K9 teams helps deter
                  unauthorised activity and reduce risk on site.
                </p>

                <p className="text-gray-600 leading-relaxed mt-4">
                  We operate in industrial facilities, construction sites,
                  retail premises, and residential properties. Our teams manage
                  access control, monitor site activity, and allow entry only to
                  authorised personnel.
                </p>

                <p className="text-gray-600 leading-relaxed mt-4">
                  We understand that each client has different security
                  requirements. That is why we offer solutions based on the
                  specific risks of your property or operation. Whether you
                  require regular patrols, on-site guarding, or rapid response
                  support, our K9 units are prepared to carry out the task with
                  professionalism and control.
                </p>
              </div>
            </div>

            <ul className="space-y-4">
              {[
                "Highly trained professional dog handlers",
                "Enhanced detection and deterrence capabilities",
                "Rapid response and proactive threat prevention",
                "Ideal for high-risk and large premises",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#DA1A27]/10">
                    <Check size={16} className="text-[#DA1A27]" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <button className="mt-8 px-6 py-3 bg-[#DA1A27] text-white rounded-xl shadow-lg hover:bg-[#b51620] transition duration-300">
               <Link href={"/contact-us"}>Request Canine Security</Link>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
