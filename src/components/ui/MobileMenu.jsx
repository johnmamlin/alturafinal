import { X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const MobileMenu = ({ isOpen, onClose }) => {
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Resources', href: '/docs' },
    { label: 'Contact', href: '/contact' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop - Starts below header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[50]"
          />

          {/* Mobile Menu Overlay - Positioned specifically UNDERNEATH header */}
          <motion.div 
            initial={{ opacity: 0, y: -30, scale: 0.9, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -30, scale: 0.9, rotateX: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, mass: 0.8 }}
            className="fixed top-26 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl z-[50] rounded-lg"
          >
            {/* Navigation - No longer needs pt-20 because it starts at header line */}
            <nav className="px-4 sm:px-8 py-6"> 
              {/* Close Button */}
              <div className="flex justify-end mb-4">
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 group"
                >
                  <X className="w-5 h-5 text-white group-hover:text-cyan-400 transition-colors" />
                </button>
              </div>
              <motion.div 
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -30, y: 20 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ delay: index * 0.08, type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <Link
                      to={item.href}
                      onClick={onClose}
                      className="flex items-center gap-2 text-xl font-bold text-white uppercase tracking-widest py-2 font-jakarta transition-all duration-300 hover:scale-105 hover:text-cyan-400 hover:translate-x-2"
                    >
                      {item.label}
                      {item.label === 'Services' && <ChevronDown className="w-4 h-4" />}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
