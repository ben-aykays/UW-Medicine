import { motion } from 'motion/react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Activity, 
  HeartPulse, 
  Stethoscope,
  Calendar,
  Star,
  Quote,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: "Primary Care",
    description: "Comprehensive health management for you and your family.",
    icon: Stethoscope,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Preventive Care",
    description: "Stay ahead of health issues with regular screenings and checkups.",
    icon: ShieldCheck,
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "Specialty Access",
    description: "Seamless referrals to UW Medicine's world-class specialists.",
    icon: Activity,
    color: "bg-purple-50 text-purple-600"
  }
];

const providers = [
  {
    name: "Dr. Andrea Colmen",
    role: "Internal Medicine",
    image: "assets/images/andrea.jpg",
    bio: "Specializing in preventive care and chronic disease management."
  },
  {
    name: "Dr. Arielle Zwanziger",
    role: "Family Physician",
    image: "assets/images/arielle.jpg",
    bio: "Passionate about community health and sports medicine."
  },
  {
    name: "Dr. Carrie Kingsley",
    role: "Primary Care Specialist",
    image: "assets/images/carrie.jpg",
    bio: "Expert in women's health and integrative medicine."
  }
];

const testimonials = [
  {
    text: "The care I received at the SLU clinic was exceptional. The staff is professional and truly cares about patient well-being.",
    author: "James W.",
    role: "SLU Resident",
    rating: 5
  },
  {
    text: "Scheduling was a breeze, and Dr. Chen took the time to listen to all my concerns. Highly recommend this clinic!",
    author: "Linda M.",
    role: "Tech Professional",
    rating: 5
  },
  {
    text: "A world-class facility right in my neighborhood. The integration with MyChart makes managing my health so easy.",
    author: "Robert T.",
    role: "Local Business Owner",
    rating: 5
  }
];

const articles = [
  {
    title: "5 Tips for a Healthier Heart",
    category: "Wellness",
    date: "Oct 12, 2023",
    image: "assets/images/heart.jpg"
  },
  {
    title: "Understanding Seasonal Allergies",
    category: "Health Tips",
    date: "Oct 05, 2023",
    image: "assets/images/allergices.jpg"
  },
  {
    title: "The Importance of Regular Checkups",
    category: "Prevention",
    date: "Sep 28, 2023",
    image: "assets/images/checkup.jpg"
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-12 overflow-hidden">
        {/* Animated Background Depth Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-uw-purple/5 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 100, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
              delay: 2
            }}
            className="absolute -bottom-[10%] -right-[5%] w-[50%] h-[50%] bg-uw-gold/5 rounded-full blur-[100px]"
          />
        </div>

        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://picsum.photos/seed/uwmedicine/1920/1080?blur=2" 
            alt="Medical Facility" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.4
                }
              }
            }}
            className="max-w-3xl"
          >
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                  } 
                }
              }}
              className="inline-flex items-center space-x-2 bg-uw-purple/5 text-uw-purple px-4 py-2 rounded-full mb-8 font-bold text-xs uppercase tracking-widest border border-uw-purple/10"
            >
              <HeartPulse className="h-4 w-4" />
              <span>Excellence in Academic Medicine</span>
            </motion.div>
            
            <motion.h1 
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    type: "spring",
                    stiffness: 80,
                    damping: 15,
                    delay: 0.1
                  } 
                }
              }}
              className="font-serif text-6xl md:text-8xl font-bold text-slate-900 leading-[1.1] mb-8"
            >
              World-Class Care, <br />
              <span className="gradient-text italic">Right Here.</span>
            </motion.h1>
            
            <motion.p 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    duration: 0.8,
                    ease: "easeOut"
                  } 
                }
              }}
              className="text-xl text-slate-600 mb-12 leading-relaxed max-w-xl"
            >
              UW Medicine Primary Care at South Lake Union brings the region's top medical expertise to your doorstep. Personalized, compassionate, and advanced.
            </motion.p>
            
            <motion.div 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    type: "spring",
                    stiffness: 100,
                    damping: 20
                  } 
                }
              }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Link to="/appointments" className="btn-primary flex items-center justify-center space-x-3 text-lg px-10 py-4 shadow-xl shadow-uw-purple/20">
                <Calendar className="h-5 w-5" />
                <span>Book Appointment</span>
              </Link>
              <Link to="/services" className="group flex items-center justify-center space-x-3 text-lg px-10 py-4 font-bold text-uw-purple hover:text-uw-purple/80 transition-all">
                <span>Our Services</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Elements for visual interest */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-10 w-24 h-24 bg-uw-gold/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-uw-purple/5 rounded-full blur-3xl"
        />
      </section>

      {/* Key Services Section */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-uw-purple font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
            >
              Our Expertise
            </motion.span>
            <h2 className="section-title">Comprehensive Care for Every Stage</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Our clinic provides a full spectrum of primary care services designed to keep you healthy, active, and thriving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 card-hover group"
              >
                <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-8 text-lg">
                  {feature.description}
                </p>
                <Link to="/services" className="text-uw-purple font-bold flex items-center space-x-2 group/link">
                  <span className="border-b-2 border-transparent group-hover/link:border-uw-purple transition-all">Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="assets/images/doctor.jpg" 
                alt="Doctor with patient" 
                className="rounded-3xl shadow-2xl z-10 relative"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-uw-gold p-8 rounded-2xl shadow-xl z-20 hidden md:block">
                <p className="text-uw-purple font-bold text-4xl mb-1">98%</p>
                <p className="text-uw-purple/80 text-sm font-medium">Patient Satisfaction</p>
              </div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-uw-purple/10 rounded-full -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Why Choose UW Medicine?</h2>
              <p className="text-slate-600 mb-10 leading-relaxed text-xl">
                As part of the region's only academic health system, our primary care doctors are connected to the latest medical research and world-class specialists.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {[
                  "Board-certified physicians",
                  "Convenient SLU location",
                  "Same-day appointments",
                  "Integrated MyChart records",
                  "On-site lab & imaging",
                  "World-class specialist network"
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3 text-slate-700 font-medium">
                    <div className="bg-emerald-100 p-1.5 rounded-full shrink-0">
                      <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary inline-flex items-center space-x-3">
                <span>Visit Our Clinic</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Our Providers Section */}
      <section className="py-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-uw-purple font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
              >
                Our Team
              </motion.span>
              <h2 className="section-title mb-0">Meet Our World-Class Providers</h2>
            </div>
            <Link to="/appointments" className="mt-8 md:mt-0 text-uw-purple font-bold flex items-center space-x-2 group">
              <span>View All Providers</span>
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {providers.map((provider, index) => (
              <motion.div
                key={provider.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-[2.5rem] mb-6 aspect-[4/5] shadow-sm border border-slate-100">
                  <img 
                    src={provider.image} 
                    alt={provider.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-uw-purple/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <p className="text-white text-sm leading-relaxed mb-4 line-clamp-2">{provider.bio}</p>
                    <span className="text-uw-gold font-bold text-sm">View Full Profile</span>
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mb-1">{provider.name}</h3>
                <p className="text-uw-purple font-bold text-sm uppercase tracking-wider">{provider.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Quote className="h-12 w-12 text-uw-gold/20 mx-auto mb-6" />
            <h2 className="section-title">What Our Patients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-slate-50 p-10 rounded-[2.5rem] relative group hover:bg-uw-purple transition-all duration-500"
              >
                <div className="flex space-x-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-uw-gold text-uw-gold" />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-8 text-lg leading-relaxed group-hover:text-white transition-colors">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-uw-gold rounded-full flex items-center justify-center text-uw-purple font-bold">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 group-hover:text-white transition-colors">{testimonial.author}</p>
                    <p className="text-slate-400 text-sm group-hover:text-white/60 transition-colors">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Insights Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div className="max-w-xl">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-uw-purple font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
              >
                Health Resources
              </motion.span>
              <h2 className="section-title mb-0">Latest Health Insights</h2>
            </div>
            <Link to="/faq" className="mt-6 md:mt-0 text-uw-purple font-bold flex items-center space-x-2 group">
              <span>View All Resources</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {articles.map((article, index) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group cursor-pointer flex flex-col h-full"
              >
                <div className="h-100 w-full rounded-[2.5rem] overflow-hidden mb-8 shadow-sm border border-slate-100 shrink-0">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center space-x-3 mb-4">
                  <span className="bg-uw-purple/10 text-uw-purple px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-slate-400 text-xs font-medium">{article.date}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 group-hover:text-uw-purple transition-colors leading-snug">
                  {article.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.3em]">We Accept Most Major Insurance Plans</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="font-bold text-2xl text-slate-900 tracking-tighter">PREMERA</div>
            <div className="font-bold text-2xl text-slate-900 tracking-tighter">REGENCE</div>
            <div className="font-bold text-2xl text-slate-900 tracking-tighter">AETNA</div>
            <div className="font-bold text-2xl text-slate-900 tracking-tighter">CIGNA</div>
            <div className="font-bold text-2xl text-slate-900 tracking-tighter">UNITEDHEALTH</div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-uw-purple to-slate-900 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-uw-purple/30"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 relative z-10">
              Your Health Journey <br />
              <span className="text-uw-gold italic">Starts Here.</span>
            </h2>
            <p className="text-uw-light-gray text-xl mb-12 max-w-2xl mx-auto relative z-10 leading-relaxed">
              Join the thousands of patients who trust UW Medicine for their primary care needs in South Lake Union.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
              <Link to="/appointments" className="btn-secondary text-lg px-10 py-4 w-full sm:w-auto">
                Book Your Visit
              </Link>
              <Link to="/contact" className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-lg font-bold transition-all w-full sm:w-auto border border-white/20">
                Contact Clinic
              </Link>
            </div>
            
            <div className="mt-12 flex items-center justify-center space-x-8 relative z-10 pt-12 border-t border-white/10">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-uw-gold" />
                <span className="text-sm font-medium">New Patients Welcome</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-5 w-5 text-uw-gold" />
                <span className="text-sm font-medium">Top-Rated Providers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
