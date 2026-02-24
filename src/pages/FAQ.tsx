import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, Search } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: "How do I schedule an appointment?",
    answer: "You can schedule an appointment by calling our clinic at (206) 520-5000, using the 'Book Appointment' form on this website, or through the MyChart patient portal if you are an existing patient."
  },
  {
    question: "What should I bring to my first visit?",
    answer: "Please bring your photo ID, current insurance card, a list of any medications you are currently taking, and any relevant medical records from previous providers."
  },
  {
    question: "Do you accept my insurance?",
    answer: "UW Medicine accepts most major insurance plans, including Medicare and Medicaid. We recommend contacting your insurance provider directly to confirm that our clinic is in your network."
  },
  {
    question: "How do I request a prescription refill?",
    answer: "The fastest way to request a refill is through MyChart or by having your pharmacy send an electronic request to our office. Please allow 48-72 hours for refill processing."
  },
  {
    question: "Is parking available at the SLU clinic?",
    answer: "Yes, underground parking is available in the UW Medicine building. We provide validation for patients during their appointments."
  },
  {
    question: "What is MyChart?",
    answer: "MyChart is a secure online tool that gives you easy access to your health information, including test results, appointment scheduling, and secure messaging with your care team."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center bg-uw-gold/20 p-3 rounded-2xl mb-6">
            <HelpCircle className="h-8 w-8 text-uw-purple" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-slate-600">
            Find quick answers to common questions about our clinic, appointments, and patient services.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-uw-purple outline-none shadow-sm transition-all"
          />
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-lg">{faq.question}</span>
                  {openIndex === index ? (
                    <Minus className="h-5 w-5 text-uw-purple shrink-0" />
                  ) : (
                    <Plus className="h-5 w-5 text-uw-purple shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-8 pb-8 text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-500">No matching questions found. Please try a different search term.</p>
            </div>
          )}
        </div>

        {/* Still have questions? */}
        <div className="mt-20 bg-uw-purple p-10 rounded-3xl text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
          <p className="text-uw-light-gray mb-8">
            Our patient care coordinators are available to assist you with any specific inquiries.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="btn-secondary">Call Us Now</button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-semibold transition-all">
              Email Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
