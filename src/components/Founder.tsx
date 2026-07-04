import { motion } from 'motion/react';
import { Instagram, Quote, Calendar, Award, UserCheck, ShieldCheck } from 'lucide-react';
import { ORG_DETAILS } from '../data';

export default function Founder() {
  return (
    <section id="founder" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-neutral-900">
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-96 bg-saffron/5 rounded-r-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-48 h-96 bg-green-india/5 rounded-l-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Presentation (Founder Portrait Representation) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative">
              {/* Outer Glows */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-saffron via-white to-green-india opacity-15 blur-lg animate-pulse" />
              
              {/* Portrait Container */}
              <div className="relative bg-neutral-900 border-4 border-neutral-800 rounded-3xl overflow-hidden shadow-2xl h-80 w-80 sm:h-96 sm:w-96 flex flex-col justify-between p-6 group">
                
                {/* Full Bleed Image Background */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="/src/assets/images/youth_balaghat_hero_bg_1783160807150.jpg"
                    alt="Youth Balaghat Volunteers and Founder"
                    className="w-full h-full object-cover object-center opacity-50 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-neutral-950/60" />
                </div>

                {/* Micro branding header */}
                <div className="flex justify-between items-start w-full relative z-10">
                  <span className="bg-saffron text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded border border-saffron/30">
                    OUR MOVEMENT
                  </span>
                  <span className="bg-neutral-950/80 text-slate-300 text-[10px] font-mono px-2 py-0.5 rounded border border-white/10 backdrop-blur-xs">
                    Est. 2024
                  </span>
                </div>

                {/* Founder Presentation */}
                <div className="flex flex-col items-center justify-end my-auto py-4 relative z-10">
                  <div className="h-20 w-20 rounded-full border-2 border-saffron bg-neutral-950 overflow-hidden mb-3 shadow-md">
                    <img
                      src="/src/assets/images/youth_balaghat_logo_1783160793855.jpg"
                      alt="Harsh Daharwal"
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="text-white font-display text-xl sm:text-2xl font-black text-center tracking-tight drop-shadow-md">
                    Harsh Daharwal
                  </h4>
                  <p className="text-saffron text-xs text-center mt-1 uppercase tracking-widest font-bold bg-saffron/20 border border-saffron/30 px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                    Founder & Leader
                  </p>
                </div>

                {/* Portray footer card */}
                <div className="bg-neutral-950/90 border border-neutral-850 rounded-xl p-3 w-full text-center backdrop-blur-xs relative z-10">
                  <p className="text-white text-xs font-semibold">Youth-led Grassroots Action</p>
                  <p className="text-neutral-400 text-[10px] mt-0.5">Balaghat & Nearby Regions</p>
                </div>
              </div>
              
              {/* Custom badge at bottom right */}
              <div className="absolute -bottom-4 -right-4 bg-green-india text-white border-4 border-neutral-900 rounded-2xl p-4 shadow-lg flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-white" />
                <div>
                  <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-100">National Spirit</p>
                  <p className="text-xs font-bold">100% Volunteer</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Founder Story & Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
              Leadership Spotlight
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-black text-white mt-3 tracking-tight">
              Meet Founder Harsh Daharwal
            </h3>
            <div className="h-1.5 w-16 bg-saffron mt-3 rounded-full" />

            {/* Interactive Quotation Card */}
            <div className="mt-8 bg-neutral-900/50 border border-neutral-800 border-l-4 border-l-saffron rounded-r-3xl p-6 sm:p-8 relative">
              <Quote className="absolute top-4 right-6 h-12 w-12 text-neutral-800 pointer-events-none" />
              <p className="text-neutral-300 italic font-medium text-sm sm:text-base leading-relaxed relative z-10">
                "{ORG_DETAILS.founderQuote}"
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-saffron/10 flex items-center justify-center">
                  <Award className="h-4 w-4 text-saffron" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-white">
                  — Harsh Daharwal, Founder, Youth Balaghat
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6 space-y-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
              <p>
                In early 2024, seeing the hurdles and emergency challenges faced by everyday citizens in the Balaghat region, a group of high-spirited youngsters came together. Under the active stewardship of <strong>Harsh Daharwal</strong>, this initiative crystallized into what we proudly call <span className="text-saffron font-semibold">Youth Balaghat</span>.
              </p>
              <p>
                What started as a small circle of enthusiastic youngsters arranging voluntary blood donors has now burgeoned into a district-wide movement of over 1,500 active youth members spanning towns and rural areas like <strong>Lalbarra, Waraseoni, Katangi, Baihar, and Lanji</strong>.
              </p>
            </div>

            {/* Quick credentials / Highlights list */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-neutral-900/40 p-3 rounded-xl border border-neutral-800/60">
                <Calendar className="h-5 w-5 text-saffron" />
                <div>
                  <p className="text-xs text-neutral-500 font-medium">Movement Started</p>
                  <p className="text-sm font-bold text-white">January 2024</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-neutral-900/40 p-3 rounded-xl border border-neutral-800/60">
                <Instagram className="h-5 w-5 text-green-india" />
                <div>
                  <p className="text-xs text-neutral-500 font-medium">Founder Connect</p>
                  <a
                    href={ORG_DETAILS.founderInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-saffron hover:underline flex items-center gap-1"
                  >
                    @harsh__daharwal2006
                  </a>
                </div>
              </div>
            </div>

            {/* Founder Social Callout Button */}
            <div className="mt-8">
              <a
                href={ORG_DETAILS.founderInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 hover:from-purple-700 hover:via-pink-700 hover:to-red-600 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <Instagram className="h-4.5 w-4.5" />
                Follow Founder on Instagram
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
