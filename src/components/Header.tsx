import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Instagram, Send } from 'lucide-react';
import { ORG_DETAILS } from '../data';

interface HeaderProps {
  onOpenAdmin: () => void;
}

export default function Header({ onOpenAdmin }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'Mission & Values', href: '#mission' },
    { name: 'Our Founder', href: '#founder' },
    { name: 'Impact Stats', href: '#stats' },
    { name: 'Our Journey', href: '#timeline' },
    { name: 'Events & Gallery', href: '#events' },
    { name: 'Join Us', href: '#join' },
    { name: 'FAQs', href: '#faq' }
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Tricolor Bar (Patriotic Accent) */}
      <div className="h-1.5 w-full flex">
        <div className="bg-saffron h-full flex-1" />
        <div className="bg-white h-full w-12" />
        <div className="bg-green-india h-full flex-1" />
      </div>

      {/* Main Navigation bar */}
      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80 shadow-lg py-3'
            : 'bg-neutral-950/40 backdrop-blur-xs py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo and Brand Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group"
          >
            <div className="relative h-11 w-11 rounded-full overflow-hidden border-2 border-saffron bg-white shadow-inner flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <img
                src={ORG_DETAILS.logo}
                alt="Official Youth Balaghat Logo"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight block text-white">
                Youth <span className="text-saffron">Balaghat</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest font-bold -mt-1 block text-neutral-400">
                Youth-Led Social Movement
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 text-neutral-300 hover:text-white hover:bg-white/5"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Action Call / Join WhatsApp Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenAdmin}
              className="text-xs font-semibold px-3 py-1.5 rounded border border-neutral-800 text-neutral-300 hover:bg-white/5 hover:border-saffron/40 transition-colors"
              title="Admin Dashboard"
            >
              Portal
            </button>
            <a
              href={ORG_DETAILS.whatsappGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2 rounded-full font-bold text-xs bg-saffron hover:bg-saffron-hover text-white shadow-lg shadow-saffron/20 hover:-translate-y-0.5 transition-all border border-saffron/30"
            >
              <Send className="h-3.5 w-3.5 rotate-45" />
              JOIN WHATSAPP
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenAdmin}
              className="text-xs font-semibold px-2 py-1 rounded border border-neutral-800 text-neutral-300"
              title="Admin Dashboard"
            >
              Portal
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg transition-colors text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-neutral-900 border-b border-neutral-800 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="block px-4 py-3 text-base font-semibold text-neutral-300 hover:text-saffron hover:bg-white/5 rounded-lg transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row gap-3">
                <a
                  href={ORG_DETAILS.whatsappGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl font-bold bg-saffron text-white hover:bg-saffron-hover text-center shadow-md transition-colors"
                >
                  <Send className="h-4 w-4 rotate-45" />
                  Join WhatsApp Group
                </a>
                <a
                  href={`tel:${ORG_DETAILS.helpline.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl font-bold border-2 border-saffron/40 text-saffron hover:bg-saffron/5 text-center transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Helpline: {ORG_DETAILS.helpline}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
