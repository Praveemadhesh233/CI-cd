import { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { personalInfo } from '../data';

export default function Footer() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (window.pageYOffset > 400) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#030303] border-t border-white/5 py-12 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[300px] h-[150px] bg-cyan-500/5 rounded-t-full blur-[80px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-white/5">
          
          {/* Logo and thank you message */}
          <div className="space-y-3 text-left">
            <div className="flex items-center space-x-2 font-mono text-white text-base">
              <Terminal className="w-5 h-5 text-cyan-400" />
              <span className="font-bold">praveen.m()</span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm max-w-sm leading-relaxed font-sans">
              Thank you for visiting my professional developer portfolio. Let's engineering something outstanding together!
            </p>
          </div>

          {/* Social connections */}
          <div className="flex items-center space-x-3 self-start md:self-center">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl bg-slate-950/80 border border-white/5 text-gray-400 hover:text-white hover:border-cyan-500/30 hover:bg-cyan-500/5 flex items-center justify-center transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl bg-slate-950/80 border border-white/5 text-gray-400 hover:text-white hover:border-cyan-500/30 hover:bg-cyan-500/5 flex items-center justify-center transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="w-10 h-10 rounded-xl bg-slate-950/80 border border-white/5 text-gray-400 hover:text-white hover:border-cyan-500/30 hover:bg-cyan-500/5 flex items-center justify-center transition-all duration-300"
              aria-label="Email Me"
            >
              <Mail className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Brand Copyright and Meta lines */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-8 text-[11px] font-mono text-gray-500 select-none text-left">
          <p className="font-sans">
            Designed & Developed with precision by <span className="text-gray-300 font-semibold">Praveen M</span>
          </p>
          <p>© 2026 All Rights Reserved. Built with React & Tailwind CSS.</p>
        </div>
      </div>

      {/* Floating Back To Top button */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl bg-slate-950/90 border border-cyan-500/30 text-cyan-400 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300 flex items-center justify-center cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.5)] focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-label="Back To Top"
          >
            <ArrowUp className="w-5 h-5 animate-bounce duration-3000" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
