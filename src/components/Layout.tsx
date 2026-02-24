import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Sun,
  Moon
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../utils/cn';

const navLinks = [
  { name: 'home', path: '/' },
  { name: 'services', path: '/services' },
  { name: 'appointments', path: '/appointments' },
  { name: 'faq', path: '/faq' },
  { name: 'contact', path: '/contact' },
];

type Theme = 'light' | 'dark';

type NavbarProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      scrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4 md:gap-8 lg:gap-12">
          <Link to="/" className="flex items-center space-x-4 group">
            <motion.div 
              whileHover={{ rotate: 15 }}
              className="bg-uw-purple p-2.5 rounded-2xl shadow-lg shadow-uw-purple/20"
            >
              <Stethoscope className="h-6 w-6 text-uw-gold" />
            </motion.div>
            <div className="flex flex-col">
              <span className={cn(
                "font-serif font-bold text-2xl leading-none tracking-tight",
                scrolled ? "text-uw-purple" : "text-uw-purple"
              )}>UW Medicine</span>
              <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-slate-400 mt-1">Primary Care SLU</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6 lg:space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-xs tracking-widest font-bold transition-all hover:text-uw-gold relative py-2",
                  location.pathname === link.path ? "text-uw-purple" : "text-slate-500"
                )}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-uw-gold rounded-full"
                  />
                )}
              </Link>
            ))}
            <button
              onClick={onToggleTheme}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-uw-purple transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <Link to="/appointments" className="btn-primary text-xs uppercase tracking-widest px-6 py-2.5 shadow-lg shadow-uw-purple/10">
              Book Now
            </Link>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <button onClick={() => setIsOpen(!isOpen)} className="text-uw-purple p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
            <button
              onClick={onToggleTheme}
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-uw-purple transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/appointments"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center btn-primary mt-4"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Stethoscope className="h-8 w-8 text-uw-gold" />
              <span className="font-bold text-2xl">UW Medicine</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing world-class primary care in the heart of South Lake Union. Our mission is to improve the health of the public.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-uw-gold">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link to="/appointments" className="hover:text-white transition-colors">Book Appointment</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Patient FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-uw-gold">Contact Info</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-uw-gold shrink-0" />
                <span>750 Republican St, Seattle, WA 98109</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-uw-gold shrink-0" />
                <span>(206) 520-5000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-uw-gold shrink-0" />
                <span>Mon-Fri: 8:00 AM - 5:00 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-uw-gold">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-uw-purple transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-uw-purple transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-uw-purple transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-slate-800 p-3 rounded-full hover:bg-uw-purple transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} UW Medicine Primary Care at South Lake Union. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">ADA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const stored = window.localStorage.getItem('uw-theme');
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored);
      document.documentElement.classList.toggle('theme-dark', stored === 'dark');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    window.localStorage.setItem('uw-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={cn(
      "min-h-screen flex flex-col font-sans overflow-x-hidden transition-colors duration-300",
      theme === 'dark' ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"
    )}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-grow">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.22, 1, 0.36, 1] 
            }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
