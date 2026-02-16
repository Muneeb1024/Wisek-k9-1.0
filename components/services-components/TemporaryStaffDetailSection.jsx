import Image from "next/image";

export default function TemporarySecuritySection() {
  return (
    <section className="relative w-full bg-gray-50 py-24 overflow-hidden">
      
      {/* Decorative Background Shape */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#DA1A27]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Top Grid */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-[#DA1A27]/10 rounded-2xl blur-xl group-hover:bg-[#DA1A27]/20 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/services/temporary-staff.jpg" // replace with actual path
                alt="Temporary Construction Site Security"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 leading-tight mb-6">
              Temporary construction site security for today and tomorrow
            </h2>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[3px] bg-black"></div>
              <div className="w-16 h-[3px] bg-[#DA1A27]"></div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              Helping fill gaps by providing short to medium-term contracts to our
              clients, supplying temporary staff in Glasgow for service at the
              door or in-store.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Integrating our support service and help desk officers to manage
              event security and maintain order, ensuring positivity and
              professionalism.
            </p>

            <button className="px-6 py-3 bg-[#DA1A27] text-white rounded-xl shadow-lg hover:bg-[#b51620] transition duration-300">
              Request Security Quote
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="my-24 border-t border-gray-200"></div>

        {/* Bottom Content Section */}
        <div className="max-w-5xl">

          <h3 className="text-3xl font-semibold text-gray-900 mb-4">
            Providing Temporary security fencing in Glasgow with next-level capabilities
          </h3>

          <p className="text-gray-600 leading-relaxed mb-6">
            Focused on retaining your security manpower by expanding our unparalleled
            support, providing the right guards, and preventing disruptions to your
            operations.
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            Your building site also needs security alarms, and we offer authentic
            security solutions to fulfill the demand. Wise-K9’s site security
            systems are stronger and more effective.
          </p>

          <p className="text-gray-600 leading-relaxed mb-10">
            Also, temporary security fencing is an effective way to protect your
            premises. Hiring temporary security fencing will help prevent any kind
            of security breaches.
          </p>

          {/* Secondary Heading */}
          <h4 className="text-2xl font-semibold text-gray-900 mb-4">
            Most responsible site security systems
          </h4>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[3px] bg-black"></div>
            <div className="w-12 h-[3px] bg-[#DA1A27]"></div>
          </div>

          <p className="text-gray-600 leading-relaxed">
            Wise-K9 excels at security solutions. We are committed to creating
            security solutions that improve your protection and meet your evolving
            needs. We intend to do this in ways that create peace of mind for our
            clients. We also provide you information regarding the guard e.g.
            full name, SIA credentials and photo.
          </p>

        </div>
      </div>
    </section>
  );
}
