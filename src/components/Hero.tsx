import { motion } from 'motion/react';
import { Send, Phone, ArrowDown, ChevronRight, MapPin, Users } from 'lucide-react';
import { ORG_DETAILS } from '../data';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] pt-28 pb-16 lg:pt-32">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg"
          alt="Youth Balaghat Volunteers Banner"
          className="w-full h-full object-cover object-center opacity-10 transform scale-105 filter blur-[6px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-900/40 to-slate-950 z-1" />
        
        {/* Subtle decorative lights (tricolor theme) */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-saffron/10 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-india/10 rounded-full filter blur-[100px] pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-start w-full"
            >
              {/* Official Logo Accent */}
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-3.5 mb-5"
              >
                <div className="relative h-14 w-14 rounded-2xl overflow-hidden border-2 border-saffron bg-white shadow-lg shadow-saffron/10 p-0.5 flex items-center justify-center">
                  <img
                    src={ORG_DETAILS.logo}
                    alt="Youth Balaghat Official Logo"
                    className="h-full w-full object-cover rounded-xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-saffron bg-saffron/10 border border-saffron/20 px-2 py-0.5 rounded block w-fit">
                    OFFICIAL
                  </span>
                  <span className="text-white text-xs font-bold tracking-wider mt-0.5 block font-mono">
                    YOUTH BALAGHAT MOVEMENT
                  </span>
                </div>
              </motion.div>

              {/* Tagline / Badge */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 bg-saffron/10 border border-saffron/30 px-4 py-2 rounded-full text-saffron text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-sm shadow-saffron/5"
              >
                <span className="w-2 h-2 rounded-full bg-saffron animate-ping" />
                Empowering the Future of Madhya Pradesh
              </motion.div>

              {/* Heading */}
              <motion.h1
                variants={itemVariants}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight"
              >
                YOUTH <span className="text-saffron">BALAGHAT</span>
                <span className="block mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold bg-gradient-to-r from-white via-slate-100 to-green-india bg-clip-text text-transparent leading-tight">
                  Bringing Unity & Selfless Service
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="mt-6 text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed"
              >
                We are a vibrant, youth-led volunteer movement founded by{' '}
                <span className="text-white font-bold">{ORG_DETAILS.founder}</span>, dedicated to social service, national events, environmental protection, and active youth leadership.
              </motion.p>

              {/* Coverage Regions ticker */}
              <motion.div
                variants={itemVariants}
                className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-400 text-xs bg-white/5 border border-white/10 px-4 py-3 rounded-2xl max-w-2xl backdrop-blur-md"
              >
                <span className="font-bold uppercase tracking-wider text-saffron flex items-center gap-1 shrink-0">
                  <MapPin className="h-3.5 w-3.5" /> Covered Regions:
                </span>
                <div className="flex flex-wrap gap-1.5 items-center">
                  {ORG_DETAILS.regions.map((region, idx) => (
                    <span
                      key={region}
                      className="bg-white/10 px-2 py-0.5 rounded text-white font-semibold text-[10px] sm:text-xs flex items-center"
                    >
                      {region}
                    </span>
                  ))}
                  <span className="text-green-india font-bold text-[10px] sm:text-xs">& nearby villages</span>
                </div>
              </motion.div>

              {/* Buttons & Actions */}
              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
              >
                {/* WhatsApp Group */}
                <a
                  href={ORG_DETAILS.whatsappGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full sm:w-auto px-6 py-3.5 bg-saffron hover:bg-saffron-hover text-white text-sm font-extrabold rounded-xl shadow-lg shadow-saffron/20 hover:-translate-y-0.5 transition-all group border border-saffron/30"
                >
                  <Send className="h-4.5 w-4.5 rotate-45 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  Join WhatsApp Network
                </a>

                {/* Helpline Call */}
                <a
                  href={`tel:${ORG_DETAILS.helpline.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-3 w-full sm:w-auto px-6 py-3.5 bg-neutral-900 hover:bg-neutral-850 text-white text-sm font-extrabold rounded-xl shadow-md border border-neutral-800 hover:-translate-y-0.5 transition-all"
                >
                  <Phone className="h-4.5 w-4.5 text-saffron animate-bounce" />
                  Helpline: {ORG_DETAILS.helpline}
                </a>
              </motion.div>

              {/* Subtext info */}
              <motion.p
                variants={itemVariants}
                className="mt-4 text-xs text-slate-400 flex items-center gap-1.5"
              >
                <Users className="h-3.5 w-3.5 text-green-india" />
                No joining fees. Pure selfless volunteerism.
              </motion.p>
            </motion.div>
          </div>

          {/* Right Column: Beautiful Image Showcase */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-md sm:max-w-lg lg:max-w-none group"
            >
              {/* Decorative Backdrops */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-saffron via-white to-green-india opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500 animate-pulse pointer-events-none" />
              
              {/* Main Image Frame Container */}
              <div className="relative bg-neutral-900 border-4 border-neutral-800/80 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:scale-[1.01] group-hover:border-neutral-700/90">
                <img
                  src="/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg"
                  alt="Youth Balaghat Volunteers & Founder Harsh Daharwal"
                  className="w-full h-auto object-cover max-h-[460px] object-center scale-100 group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Glassmorphism Captions Badge Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-neutral-950/95 border-t border-neutral-800/80 p-4 sm:p-5 backdrop-blur-md">
                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest font-bold text-saffron">OFFICIAL MOVEMENT COLLAGE</p>
                      <h4 className="text-white font-display text-sm sm:text-base font-extrabold mt-0.5">
                        Our Team & Founder Harsh Daharwal
                      </h4>
                    </div>
                    <span className="bg-saffron text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1.5 rounded shrink-0 shadow border border-saffron/30">
                      EST. 2024
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Down Scroll Indicator */}
        <div className="flex justify-center mt-12 lg:mt-16">
          <button
            onClick={() => handleScrollTo('#mission')}
            className="text-slate-500 hover:text-white transition-colors duration-300 animate-bounce flex flex-col items-center gap-1 cursor-pointer"
          >
            <span className="text-[10px] uppercase tracking-widest font-black text-neutral-500 hover:text-saffron transition-colors">Discover Our Impact</span>
            <ArrowDown className="h-4 w-4 text-saffron mt-1" />
          </button>
        </div>

      </div>
    </section>
  );
}
