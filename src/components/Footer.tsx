import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Instagram, ShieldAlert, Send, Lock } from 'lucide-react';
import { ORG_DETAILS } from '../data';

interface FooterProps {
  onOpenAdmin: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Mission & Values', href: '#mission' },
    { name: 'Founder Profile', href: '#founder' },
    { name: 'Impact Stats', href: '#stats' },
    { name: 'Our Timeline', href: '#timeline' },
    { name: 'Events Gallery', href: '#events' },
    { name: 'Register / Join Us', href: '#join' },
    { name: 'FAQs', href: '#faq' }
  ];

  const tehsils = [
    'Balaghat Tehsil',
    'Lalbarra Tehsil',
    'Waraseoni Tehsil',
    'Katangi Tehsil',
    'Lanji Tehsil',
    'Baihar Tehsil',
    'Paraswada Tehsil',
    'Kirnapur Tehsil'
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0a0a0a] text-white relative overflow-hidden pt-16 border-t border-neutral-900">
      
      {/* Decorative Tricolor Top Sliver */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
        <div className="bg-saffron h-full flex-1" />
        <div className="bg-white h-full w-16" />
        <div className="bg-green-india h-full flex-1" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-neutral-850">
          
          {/* Brand/HQ description Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full border border-saffron bg-[#0a0a0a] overflow-hidden flex items-center justify-center shrink-0 shadow-md">
                <img
                  src={ORG_DETAILS.founderImage}
                  alt="Youth Balaghat Logo"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display text-xl sm:text-2xl font-black block leading-none">
                  Youth <span className="text-saffron">Balaghat</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest font-bold text-neutral-400">
                  Social Service Movement
                </span>
              </div>
            </div>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-md">
              A sovereign, youth-directed community welfare movement founded by Harsh Daharwal to build lasting bonds, nurture patriotism, arrange emergency blood standby donors, and protect the local environment across Balaghat district, Madhya Pradesh.
            </p>

            <div className="flex gap-3">
              <a
                href={ORG_DETAILS.officialInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 bg-neutral-900 border border-neutral-800 hover:border-saffron rounded-full flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
                title="Official Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href={ORG_DETAILS.whatsappGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 bg-neutral-900 border border-neutral-800 hover:border-[#25D366] rounded-full flex items-center justify-center text-neutral-300 hover:text-white transition-colors"
                title="WhatsApp Invite Group"
              >
                <Send className="h-4.5 w-4.5 rotate-45" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-saffron border-b border-neutral-855 pb-2">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs sm:text-sm text-neutral-400">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="hover:text-saffron transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage Blocks Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-green-india border-b border-neutral-855 pb-2">
              Sectors & Tehsils
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-neutral-400 font-mono">
              {tehsils.map((tehsil) => (
                <span key={tehsil} className="flex items-center gap-1.5 bg-neutral-900 px-2.5 py-1.5 rounded-lg border border-neutral-850 hover:border-neutral-700/80 transition-colors">
                  <span className="w-1.5 h-1.5 bg-green-india rounded-full animate-pulse" />
                  {tehsil}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright and legal line */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            <p>© {currentYear} Youth Balaghat. All Rights Reserved.</p>
            <p className="mt-1 text-[10px] text-neutral-600">
              Founded by Harsh Daharwal in Balaghat, Madhya Pradesh, India.
            </p>
          </div>

          {/* Extra utility panel links */}
          <div className="flex items-center gap-6">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1 hover:text-saffron transition-colors text-xs font-semibold cursor-pointer border border-neutral-850 px-3 py-1.5 rounded-lg hover:border-neutral-750 bg-neutral-900"
            >
              <Lock className="h-3.5 w-3.5" /> Core Committee Login Portal
            </button>
            <span className="hidden sm:inline text-neutral-800">|</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-600 flex items-center gap-1">
              <ShieldAlert className="h-3 w-3" /> Secular, Volunteer-Driven
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
