import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../utils/cn';

const appointmentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  reason: z.string().min(5, "Please provide a reason for your visit"),
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export default function Appointments() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form data:', data);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-md mx-4"
        >
          <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Received!</h2>
          <p className="text-slate-600 mb-8">
            Thank you for choosing UW Medicine. Our scheduling team will contact you within 24 business hours to confirm your appointment.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="btn-primary w-full"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Book Your Appointment</h1>
            <p className="text-slate-600 text-lg mb-12">
              Ready to take the next step in your health journey? Fill out the form below, and our team will help you find a time that works for you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-uw-purple/10 p-3 rounded-xl">
                  <Clock className="h-6 w-6 text-uw-purple" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Quick Response</h3>
                  <p className="text-slate-500">We aim to respond to all requests within one business day.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-uw-purple/10 p-3 rounded-xl">
                  <User className="h-6 w-6 text-uw-purple" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">New Patients Welcome</h3>
                  <p className="text-slate-500">We are currently accepting new patients at our SLU location.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-uw-purple/10 p-3 rounded-xl">
                  <Calendar className="h-6 w-6 text-uw-purple" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">MyChart Integration</h3>
                  <p className="text-slate-500">Existing patients can also book directly through the MyChart portal.</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-uw-purple rounded-2xl text-white">
              <h4 className="font-bold text-xl mb-4">Urgent Care?</h4>
              <p className="text-uw-light-gray mb-6">
                If you are experiencing a medical emergency, please call 911 immediately. For urgent but non-emergency needs, please call our clinic directly.
              </p>
              <a href="tel:2065205000" className="text-uw-gold font-bold text-2xl hover:underline">
                (206) 520-5000
              </a>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span>Full Name</span>
                  </label>
                  <input
                    {...register("name")}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-uw-purple outline-none transition-all",
                      errors.name ? "border-red-500" : "border-slate-200"
                    )}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>Phone Number</span>
                  </label>
                  <input
                    {...register("phone")}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-uw-purple outline-none transition-all",
                      errors.phone ? "border-red-500" : "border-slate-200"
                    )}
                    placeholder="(206) 000-0000"
                  />
                  {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>Email Address</span>
                </label>
                <input
                  {...register("email")}
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-uw-purple outline-none transition-all",
                    errors.email ? "border-red-500" : "border-slate-200"
                  )}
                  placeholder="john@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    {...register("date")}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-uw-purple outline-none transition-all",
                      errors.date ? "border-red-500" : "border-slate-200"
                    )}
                  />
                  {errors.date && <p className="text-red-500 text-xs">{errors.date.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>Preferred Time</span>
                  </label>
                  <select
                    {...register("time")}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-uw-purple outline-none transition-all",
                      errors.time ? "border-red-500" : "border-slate-200"
                    )}
                  >
                    <option value="">Select a time</option>
                    <option value="morning">Morning (8AM - 12PM)</option>
                    <option value="afternoon">Afternoon (12PM - 5PM)</option>
                  </select>
                  {errors.time && <p className="text-red-500 text-xs">{errors.time.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Reason for Visit</label>
                <textarea
                  {...register("reason")}
                  rows={4}
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-uw-purple outline-none transition-all resize-none",
                    errors.reason ? "border-red-500" : "border-slate-200"
                  )}
                  placeholder="Briefly describe your health concern..."
                />
                {errors.reason && <p className="text-red-500 text-xs">{errors.reason.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-4 text-lg flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <div className="h-6 w-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <span>Request Appointment</span>
                )}
              </button>
              <p className="text-center text-slate-400 text-xs">
                By submitting this form, you agree to our privacy policy and terms of service.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
