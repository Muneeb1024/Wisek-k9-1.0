import Image from "next/image";
import { Check } from "lucide-react";

export default function EventSecuritySection() {
  return (
    <section className="relative w-full bg-gray-50 py-24 overflow-hidden">

      {/* Decorative Accent */}
      <div className="absolute -left-20 top-40 w-72 h-72 bg-[#DA1A27]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Top Grid */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#DA1A27]/10 rounded-2xl blur-xl group-hover:bg-[#DA1A27]/20 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/services/event-security.jpg" // Replace with actual path
                alt="Wise-K9 Event Security"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Best of A Kind Event Security
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-black"></div>
              <div className="w-16 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-4">
              Are you planning a gathering or party and looking for Event security?
              Do not worry, Wise-K9 assures to keep every attendee safe so you can
              have fun with your guests and friends.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Security information and event management is at par excellence and
              our security guards are experts in handling Security for events.
              We have a professional team that assesses risks and monitors
              suspicious activities.
            </p>

            <button className="mt-8 px-6 py-3 bg-[#DA1A27] text-white rounded-xl shadow-lg hover:bg-[#b51620] transition duration-300">
              Hire Event Security
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-24 border-t border-gray-200"></div>

        <div className="max-w-5xl space-y-16">

          {/* Reasons Section */}
          <div>
            <h3 className="text-3xl font-semibold text-gray-900 mb-4">
              Reasons Why Should You Hire Us for Event Security?
            </h3>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <ul className="space-y-4">
              {[
                "Screen attendees at the entrance.",
                "Search empty spaces for security checks.",
                "Allow only authorized individuals to enter the event.",
                "Provide care for sick attendees.",
                "Ensure our guards are familiar with emergency exits and fire extinguishers.",
                "Maintain constant communication among our guards.",
                "Understand the venue layout and the nature of the event taking place.",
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

          {/* Dependable Section */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Dependable Event security for Your Guests
            </h3>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Our security services in Cambridge are effective and efficient.
              At events, we make sure the partygoers feel safe. Sometimes, kids
              cause trouble, and our security guard is always there to take care
              of anything that has been broken or lost. Our guards commonly use
              walkie-talkies.
            </p>
          </div>

          {/* Ensuring Section */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Ensuring Effective and Consistent Event Security
            </h3>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[3px] bg-black"></div>
              <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              Middlesbrough is scenic, having architectural landmarks, parks,
              shopping malls, theatres, and stores, and Wise-K9 provides
              security services across Middlesbrough. We are continuously working
              to provide better security options available in Middlesbrough.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
