import { motion } from 'motion/react';
import { HeartHandshake, Users, Award, Flag, Shield, Eye, Target } from 'lucide-react';
import { MISSION_VISION } from '../data';

export default function About() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake':
        return <HeartHandshake className="h-6 w-6 text-saffron" />;
      case 'Users':
        return <Users className="h-6 w-6 text-green-india" />;
      case 'Award':
        return <Award className="h-6 w-6 text-saffron" />;
      case 'Flag':
        return <Flag className="h-6 w-6 text-green-india" />;
      default:
        return <Shield className="h-6 w-6 text-saffron" />;
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="mission" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-neutral-900">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-saffron/5 rounded-full filter blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-india/5 rounded-full filter blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
            Our Purpose
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 tracking-tight">
            Who We Are & What Drives Us
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-saffron to-green-india mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
            Youth Balaghat is more than just an organization; it is a collaborative platform for positive, lasting impact led by the regional youth of Balaghat.
          </p>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="bg-neutral-900/50 p-8 sm:p-10 rounded-3xl border border-neutral-800 flex flex-col gap-6 shadow-xl"
          >
            <div className="h-14 w-14 rounded-2xl bg-saffron/10 flex items-center justify-center border border-saffron/20 shadow-sm shadow-saffron/10 self-start">
              <Target className="h-7 w-7 text-saffron" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white mb-3 flex items-center gap-2">
                Our Mission <span className="text-saffron text-xs font-bold tracking-wider bg-saffron/20 border border-saffron/30 px-2.5 py-1 rounded-full uppercase">Lakshya</span>
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                {MISSION_VISION.mission}
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="bg-neutral-900/50 p-8 sm:p-10 rounded-3xl border border-neutral-800 flex flex-col gap-6 shadow-xl"
          >
            <div className="h-14 w-14 rounded-2xl bg-green-india/10 flex items-center justify-center border border-green-india/20 shadow-sm shadow-green-india/10 self-start">
              <Eye className="h-7 w-7 text-green-india" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white mb-3 flex items-center gap-2">
                Our Vision <span className="text-green-india text-xs font-bold tracking-wider bg-green-india/20 border border-green-india/30 px-2.5 py-1 rounded-full uppercase">Drishti</span>
              </h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                {MISSION_VISION.vision}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Core Values Section */}
        <div>
          <h4 className="font-display text-2xl font-extrabold text-center text-white mb-10 flex flex-wrap justify-center items-center gap-2">
            The Pillars of Our Brotherhood <span className="text-saffron font-bold text-sm bg-saffron/10 border border-saffron/20 px-2.5 py-1 rounded-full uppercase">Moolya</span>
          </h4>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MISSION_VISION.values.map((value, idx) => (
              <motion.div
                key={value.title}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                custom={idx}
                className="bg-neutral-900/40 p-6 rounded-3xl border border-neutral-800/80 hover:border-neutral-700/80 transition-all flex flex-col gap-4 group"
              >
                <div className="h-12 w-12 rounded-xl bg-neutral-950 flex items-center justify-center border border-neutral-800 group-hover:bg-neutral-900 transition-colors">
                  {getIcon(value.icon)}
                </div>
                <div>
                  <h5 className="font-display text-lg font-bold text-white group-hover:text-saffron transition-colors duration-200">
                    {value.title}
                  </h5>
                  <p className="text-neutral-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
