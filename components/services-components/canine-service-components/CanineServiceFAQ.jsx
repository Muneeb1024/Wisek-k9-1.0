
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: "How do K9 units enhance security compared to traditional methods?",
    answer: "K9 units have sharp senses of smell and hearing, allowing them to detect threats like explosives, narcotics, or intruders that humans or technology might miss. Their presence also acts as a strong deterrent."
  },
  {
    id: 2,
    question: "Are the dogs trained to handle specific security tasks?",
    answer: "Yes, our dogs are trained for specialised tasks such as threat detection, crowd control, and perimeter patrols. They work alongside certified handlers to ensure precision and reliability in every situation."
  },
  {
    id: 3,
    question: "Can K9 units respond to emergencies or unexpected threats??",
    answer: "Absolutely. Our K9 teams are trained to act quickly in emergencies, whether it's stopping a trespasser, securing a perimeter, or resolving a threat. They ensure every situation is handled with professionalism and control."
  },
  {
    id: 4,
    question: "How quickly can Wise-K9 teams be deployed?",
    answer: 'We work efficiently to deploy our K9 teams based on your security needs and timeline. Whether for emergencies or planned services, we ensure prompt and professional deployment.'
  }
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#ED1D2B] to-white opacity-20"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
            <span className="mx-4 text-[#ED1D2B] text-sm font-semibold tracking-widest uppercase">FAQs</span>
            <div className="w-16 h-1 bg-[#ED1D2B] rounded-full"></div>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Frequently Asked <span className="text-[#ED1D2B]">Questions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Quick answers to common questions about our security services
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-xl hover:border-[#ED1D2B]/30"
            >
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 focus:outline-none focus:ring-2 focus:ring-[#ED1D2B] focus:ring-inset"
                aria-expanded={openId === faq.id}
              >
                <span className="font-semibold text-gray-900 text-lg group-hover:text-[#ED1D2B] transition-colors duration-300">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-[#ED1D2B] flex-shrink-0 transition-transform duration-300 ${
                    openId === faq.id ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openId === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 py-5 ">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main CTA Section */}
        {/* <div className="mt-20 bg-gradient-to-r from-[#ED1D2B] to-[#c01522] rounded-3xl p-10 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Looking for professional, compliant security services?
          </h3>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="px-8 py-4 bg-white text-[#ED1D2B] font-bold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
              Request a Quote
            </Link>

            <Link href="/contact" className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-[#ED1D2B] transition-all duration-300">
              Speak to Our Team
            </Link>
          </div>
        </div> */}
      </div>

      {/* Subtle background elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-[#ED1D2B]/5 rounded-full blur-2xl -z-10"></div>
    </section>
  );
}

