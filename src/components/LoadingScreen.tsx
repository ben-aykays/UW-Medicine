import { motion } from 'motion/react';
import { Stethoscope } from 'lucide-react';

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center"
    >
      <div className="relative">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-uw-purple p-6 rounded-3xl shadow-2xl relative z-10"
        >
          <Stethoscope className="h-16 w-16 text-uw-gold" />
        </motion.div>
        
        {/* Pulsing rings */}
        <motion.div
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-uw-purple/20 rounded-3xl -z-0"
        />
        <motion.div
          animate={{ scale: [1, 2], opacity: [0.3, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className="absolute inset-0 bg-uw-purple/10 rounded-3xl -z-0"
        />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-12 text-center"
      >
        <h2 className="font-serif text-3xl font-bold text-uw-purple tracking-tight">UW Medicine</h2>
        <p className="text-slate-400 text-xs uppercase tracking-[0.3em] font-semibold mt-2">South Lake Union</p>
      </motion.div>

      <div className="mt-16 w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-full h-full bg-uw-gold"
        />
      </div>
    </motion.div>
  );
}
