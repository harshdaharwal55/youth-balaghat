import { motion } from 'motion/react';
import { Sparkles, Heart, ShieldAlert, Leaf, Users, PhoneCall, Calendar } from 'lucide-react';
import { TIMELINE } from '../data';

export default function Timeline() {
  const getTimelineIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="h-5 w-5 text-saffron" />;
      case 'Heart':
        return <Heart className="h-5 w-5 text-red-500" />;
      case 'ShieldAlert':
        return <ShieldAlert className="h-5 w-5 text-saffron" />;
      case 'Leaf':
        return <Leaf className="h-5 w-5 text-green-india" />;
      case 'Users':
        return <Users className="h-5 w-5 text-navy-india" />;
      case 'PhoneCall':
        return <PhoneCall className="h-5 w-5 text-green-india" />;
      default:
        return <Calendar className="h-5 w-5 text-slate-500" />;
    }
  };

  return (
    <section id="timeline" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-neutral-900">
      {/* Background aesthetics */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-saffron/5 rounded-full filter blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-india/5 rounded-full filter blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
            Our Journey
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 tracking-tight">
            Key Milestones & Growth Timeline
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-saffron to-green-india mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
            How a tiny team of volunteers in Balaghat grew into an organized, district-wide framework serving thousands of citizens.
          </p>
        </div>

        {/* Timeline Line */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-saffron via-neutral-800 to-green-india md:-translate-x-1/2 rounded-full" />

          {/* Timeline Nodes */}
          <div className="space-y-12 relative">
            {TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Circle Indicator on the line */}
                  <div className="absolute left-8 md:left-1/2 top-6 h-10 w-10 rounded-full border-4 border-neutral-900 bg-neutral-950 shadow-md flex items-center justify-center -translate-x-1/2 z-10 hover:scale-110 transition-transform">
                    {getTimelineIcon(item.icon)}
                  </div>

                  {/* Spacer or empty side */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Box */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="w-full md:w-1/2 pl-16 md:pl-0 md:px-8"
                  >
                    <div className="bg-neutral-900/50 p-6 sm:p-8 rounded-3xl border border-neutral-800/80 hover:border-neutral-700/80 transition-all relative group shadow-lg">
                      
                      {/* Arrow tail */}
                      <div
                        className={`hidden md:block absolute top-8 w-4 h-4 bg-neutral-900 rotate-45 border-l border-b border-neutral-800/80 ${
                          isEven
                            ? 'right-full translate-x-2 border-r border-t border-l-0 border-b-0'
                            : 'left-full -translate-x-2'
                        }`}
                      />

                      {/* Year badge */}
                      <span className="font-mono text-xs font-black tracking-widest text-saffron bg-saffron/20 border border-saffron/30 px-3 py-1 rounded-full uppercase">
                        {item.year}
                      </span>

                      {/* Title */}
                      <h3 className="font-display text-lg sm:text-xl font-extrabold text-white mt-3 group-hover:text-saffron transition-colors">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-3 text-neutral-400 text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Join CTA Card at end of Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-neutral-900/60 rounded-3xl p-8 max-w-4xl mx-auto mt-20 border border-neutral-800 text-center flex flex-col items-center shadow-lg"
        >
          <h4 className="font-display text-xl sm:text-2xl font-black text-white">
            Are You Ready to Write the Next Chapter with Us?
          </h4>
          <p className="mt-2 text-neutral-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
            We are constantly expanding to new villages, blocks, and tehsils. No matter your background or age, your energy can help build a better society.
          </p>
          <a
            href="#join"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#join')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-6 px-6 py-3 bg-saffron hover:bg-saffron-hover text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-colors border border-saffron/30"
          >
            Become a Registered Volunteer Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
