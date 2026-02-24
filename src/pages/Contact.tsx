import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Globe, MessageSquare } from 'lucide-react';

const GOOGLE_MAPS_URL = 'https://www.google.com/maps?q=750+Republican+St,+Seattle,+WA+98109';

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Contact & Location</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Find us in the heart of Seattle's South Lake Union neighborhood. We're here to help you with any questions or concerns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="bg-uw-purple/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <MapPin className="h-6 w-6 text-uw-purple" />
              </div>
              <h3 className="font-bold text-lg mb-2">Our Address</h3>
              <p className="text-slate-500 mb-4">750 Republican St<br />Seattle, WA 98109</p>
              <a 
                href={GOOGLE_MAPS_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-uw-purple font-semibold hover:underline"
              >
                Get Directions
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="bg-uw-purple/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <Phone className="h-6 w-6 text-uw-purple" />
              </div>
              <h3 className="font-bold text-lg mb-2">Phone & Email</h3>
              <p className="text-slate-500 mb-1">Phone: (206) 520-5000</p>
              <p className="text-slate-500 mb-4">Fax: (206) 520-5001</p>
              <a href="mailto:info@uwmedicine.org" className="text-uw-purple font-semibold hover:underline">info@uwmedicine.org</a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
            >
              <div className="bg-uw-purple/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                <Clock className="h-6 w-6 text-uw-purple" />
              </div>
              <h3 className="font-bold text-lg mb-2">Clinic Hours</h3>
              <div className="space-y-2 text-slate-500">
                <div className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span>8:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sat - Sun</span>
                  <span className="text-red-500">Closed</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 bg-slate-100 rounded-3xl overflow-hidden relative min-h-[500px] border border-slate-200"
          >
            <div className="absolute inset-0 flex items-center justify-center flex-col p-12 text-center">
              <div className="bg-white p-6 rounded-full shadow-lg mb-6">
                <MapPin className="h-12 w-12 text-uw-purple" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Interactive Map</h3>
              <p className="text-slate-500 max-w-md mb-8">
                We are located in the UW Medicine building at the corner of Republican St and 8th Ave N, just blocks from Lake Union Park.
              </p>
              <div className="bg-white p-4 rounded-2xl shadow-md w-full max-w-sm">
                <div className="aspect-video rounded-lg mb-4 overflow-hidden">
                  <iframe
                    title="UW Medicine Primary Care South Lake Union Map"
                    src={`${GOOGLE_MAPS_URL}&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a 
                  href={GOOGLE_MAPS_URL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-primary w-full inline-flex items-center justify-center"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4B2E83 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </motion.div>
        </div>

        {/* Social & Other */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center space-x-4 p-6 bg-slate-50 rounded-2xl">
            <Globe className="h-8 w-8 text-uw-purple" />
            <div>
              <h4 className="font-bold">Patient Portal</h4>
              <a href="#" className="text-uw-purple text-sm hover:underline">Access MyChart</a>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-6 bg-slate-50 rounded-2xl">
            <MessageSquare className="h-8 w-8 text-uw-purple" />
            <div>
              <h4 className="font-bold">Feedback</h4>
              <a href="#" className="text-uw-purple text-sm hover:underline">Share your experience</a>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-6 bg-slate-50 rounded-2xl">
            <Globe className="h-8 w-8 text-uw-purple" />
            <div>
              <h4 className="font-bold">Billing</h4>
              <a href="#" className="text-uw-purple text-sm hover:underline">Pay your bill online</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
