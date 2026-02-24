import { motion } from 'motion/react';
import { 
  Stethoscope, 
  ShieldCheck, 
  Activity, 
  Baby, 
  Heart, 
  Brain, 
  Dna, 
  Thermometer,
  Microscope,
  Syringe
} from 'lucide-react';

const serviceCategories = [
  {
    title: "Primary Care",
    description: "Your first point of contact for all health concerns.",
    services: [
      { name: "Annual Wellness Exams", icon: Stethoscope },
      { name: "Chronic Disease Management", icon: Activity },
      { name: "Acute Illness Care", icon: Thermometer },
      { name: "Medication Management", icon: Brain }
    ]
  },
  {
    title: "Preventive Care",
    description: "Proactive health strategies to keep you well.",
    services: [
      { name: "Immunizations & Vaccines", icon: Syringe },
      { name: "Cancer Screenings", icon: Microscope },
      { name: "Heart Health Monitoring", icon: Heart },
      { name: "Health Risk Assessments", icon: ShieldCheck }
    ]
  },
  {
    title: "Specialty Services",
    description: "Integrated care for specific health needs.",
    services: [
      { name: "Women's Health", icon: Baby },
      { name: "Sports Medicine", icon: Activity },
      { name: "Behavioral Health", icon: Brain },
      { name: "Genetic Counseling", icon: Dna }
    ]
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-uw-purple font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
          >
            Our Offerings
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold text-slate-900 mb-8"
          >
            Medical <span className="gradient-text italic">Excellence</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-2xl mx-auto text-xl leading-relaxed"
          >
            We offer a wide range of healthcare services to meet the needs of our diverse community in South Lake Union.
          </motion.p>
        </div>

        <div className="space-y-32">
          {serviceCategories.map((category, catIndex) => (
            <div key={category.title}>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-slate-100 pb-8"
              >
                <div className="max-w-xl">
                  <h2 className="font-serif text-4xl font-bold text-uw-purple mb-4">{category.title}</h2>
                  <p className="text-slate-500 text-lg">{category.description}</p>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {category.services.map((service, index) => (
                  <motion.div
                    key={service.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 100
                    }}
                    className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-default"
                  >
                    <div className="bg-slate-50 text-uw-purple w-14 h-14 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-uw-purple group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                      <service.icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-bold text-slate-900 group-hover:text-uw-purple transition-colors text-lg leading-snug">
                      {service.name}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 bg-uw-purple rounded-3xl p-12 text-center text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32" />
          
          <h2 className="text-3xl font-bold mb-6 relative z-10">Don't See What You're Looking For?</h2>
          <p className="text-uw-light-gray mb-10 max-w-2xl mx-auto relative z-10">
            Our primary care team can help coordinate your care across the entire UW Medicine network of specialists.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 relative z-10">
            <button className="btn-secondary">Contact Our Team</button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-semibold transition-all">
              View All UW Medicine Services
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
