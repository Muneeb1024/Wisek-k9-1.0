import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Shield,
  Users,
  MessageCircle,
  Award,
  Globe,
} from "lucide-react";

export default function MannedGuardingSection() {
  return (
    <section className="relative w-full bg-gray-50 py-24 overflow-hidden">
      {/* Decorative Blur Accent */}
      <div className="absolute -left-24 top-40 w-80 h-80 bg-[#DA1A27]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ================= HERO GRID ================= */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#DA1A27]/10 rounded-2xl blur-xl group-hover:bg-[#DA1A27]/20 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/services/guards.jpg" // Replace path
                alt="Wise-K9 Manned Guarding"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Professional Manned Security Guarding Services
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-black"></div>
              <div className="w-16 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              Wise-K9 offers flexible manned guarding services accommodating any
              security requirement across the United Kingdom.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Need single guards for small retail premises? Multiple personnel
              for large construction sites? 24-hour coverage for commercial
              facilities? We deploy SIA-certified security guards matching your
              exact needs.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Every operative conducts systematic patrols, maintains access
              control, monitors for security threats, and provides detailed
              shift reports documenting all activities.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Wise-K9 understands that effective security requires personnel who
              show up consistently, stay alert during their shifts, and handle
              situations professionally. Contact us for a free security
              assessment and customised manned guarding quote today.{" "}
            </p>

            <ul className="grid grid-cols-2 gap-4">
              {[
                "Visible deterrence",
                "Rapid response team",
                "SIA Licensed guards",
                "24/7 site presence",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-gray-700"
                >
                  <Check size={18} className="text-[#DA1A27]" />
                  {item}
                </li>
              ))}
            </ul>

            <button className="mt-8 px-6 py-3 bg-[#DA1A27] text-white rounded-xl shadow-lg hover:bg-[#b51620] transition duration-300">
               <Link href={"/contact-us"}>Request Guarding Service</Link>
            </button>
          </div>
        </div>

        {/* ================= FEATURE CARD ================= */}
        {/* <div className="my-24">
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <h3 className="text-3xl font-semibold text-gray-900 mb-4">
              Reasons to choose Wise-K9 for manned guarding in London
            </h3>

            <p className="text-gray-600 max-w-3xl mx-auto mb-12">
              Wise-K9 pays attention to every aspect of security. Our guards
              check who is entering or exiting the premises and assist visitors
              when needed. We act as professional representatives of your site.
            </p>

            <div className="grid md:grid-cols-5 gap-10">
              {[
                { icon: Shield, label: "SIA Licensed Guards" },
                { icon: Users, label: "Dynamic Security System" },
                { icon: MessageCircle, label: "Effective Communication" },
                { icon: Award, label: "Outstanding Recruitment" },
                { icon: Globe, label: "Nationwide Image" },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#DA1A27]/10 mb-4">
                    <item.icon className="text-[#DA1A27]" size={26} />
                  </div>
                  <p className="text-sm font-medium text-gray-700 text-center">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div> */}

        {/* ================= CONTENT BLOCKS ================= */}
        {/* <div className="max-w-5xl space-y-16">
          {[
            {
              title: "Integration of modern technologies",
              text: "To enhance efficiency and security we do not only rely on manpower but also on technology. With an emphasis on expertise, we have integrated a modern vigilance system to provide real-time reporting.",
            },
            {
              title: "Customisable security guard services",
              text: "Every client has a different security requirement based on their business and residence. Whether you need 24/7 security or for any specific event, we design strategies to fit your desires.",
            },
            {
              title: "Our Manned Security Guards deliver a rapid response",
              text: "Time is what matters most when unexpected events happen such as intrusions or emergencies. Our guards are alert and ready to maintain a secure environment at all times.",
            },
            {
              title: "We welcome guests while maintaining a secure perimeter",
              text: "In any event, security of attendees is essential. Wise-K9 prioritizes a safe atmosphere and utilizes expert professionals skilled in managing crowds and identifying potential threats.",
            },
            {
              title: "Manned guarding contracts",
              text: "We offer flexible contracts that suit your security needs and focus on strategies that align with client goals.",
            },
            {
              title:
                "Instant security solutions designed to cater to your needs",
              text: "We provide manned guarding services for immediate support. Whether for emergencies or last-minute requirements, Wise-K9 stands beside you.",
            },
          ].map((section, index) => (
            <div key={index}>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {section.title}
              </h3>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-[3px] bg-black"></div>
                <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
              </div>

              <p className="text-gray-600 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
