import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Calendar, Heart, Globe, ArrowRight, HelpCircle, X, ShieldAlert } from 'lucide-react';
import { STATS, ORG_DETAILS } from '../data';

export default function Stats() {
  const [selectedStat, setSelectedStat] = useState<string | null>(null);

  const statsItems = [
    {
      id: 'volunteers',
      label: 'Active Volunteers',
      value: `${STATS.volunteers}+`,
      icon: <Users className="h-7 w-7 text-saffron" />,
      bg: 'from-saffron/10 to-saffron/5',
      border: 'border-saffron/20',
      description: 'Dedicated young men and women across the tehsils who organize, volunteer, and deliver on our core programs daily.',
      details: 'Our largest concentration is in Balaghat city and Lalbarra. We have set a target of building a 5,000-strong volunteer network by late 2027 to ensure that every single ward and gram panchayat has a dedicated Youth Balaghat captain.'
    },
    {
      id: 'events',
      label: 'Events & Drives Completed',
      value: `${STATS.eventsCompleted}+`,
      icon: <Calendar className="h-7 w-7 text-green-india" />,
      bg: 'from-green-india/10 to-green-india/5',
      border: 'border-green-india/20',
      description: 'Fully self-funded community initiatives including blood banks, tree plantations, free mentoring classes, and flood relief.',
      details: 'All drives are planned collaboratively on our WhatsApp groups. We maintain detailed records of our expenditures, volunteer hours, and materials distributed, keeping our work 100% transparent and accountable.'
    },
    {
      id: 'blood',
      label: 'Emergency Blood Units Arranged',
      value: `${STATS.bloodUnitsDonated}+`,
      icon: <Heart className="h-7 w-7 text-red-500" />,
      bg: 'from-red-500/10 to-red-500/5',
      border: 'border-red-500/20',
      description: 'Critical connections between hospital requirements and our dedicated standby donors via the 24/7 Helpline (+91 8815598552).',
      details: 'Through our dedicated donor network, we have successfully arranged immediate blood units for complex surgeries, road accidents, and thalassemia patients. We are available 24 hours a day, 7 days a week, at no charge.'
    },
    {
      id: 'villages',
      label: 'Villages & Areas Impacted',
      value: `${STATS.villagesImpacted}+`,
      icon: <Globe className="h-7 w-7 text-navy-india" />,
      bg: 'from-navy-india/10 to-navy-india/5',
      border: 'border-navy-india/20',
      description: 'Reaching deep into rural, tribal, and border segments of Balaghat to deliver supplies, warm blankets, and support.',
      details: `Our operations cover Lalbarra, Waraseoni, Katangi, Lanji, Baihar, Paraswada, and Kirnapur. We prioritize reaching remote tribal settlements that have limited access to primary healthcare and emergency blood bank supplies.`
    }
  ];

  return (
    <section id="stats" className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden border-t border-neutral-900">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-saffron/10 via-transparent to-green-india/10 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
            Our Track Record
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 tracking-tight">
            The Impact of Our Collective Efforts
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-saffron to-green-india mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Every digit represents a real life saved, a tree planted, a child educated, or a community united. Click on any card to read our future vision and records.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsItems.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedStat(selectedStat === stat.id ? null : stat.id)}
              className={`bg-gradient-to-br ${stat.bg} ${stat.border} border rounded-3xl p-6 sm:p-8 flex flex-col justify-between cursor-pointer transition-all shadow-xl hover:shadow-black/20 group relative overflow-hidden`}
            >
              <div className="absolute top-4 right-4 text-slate-500 group-hover:text-white transition-colors">
                <HelpCircle className="h-4 w-4" />
              </div>

              <div>
                <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-6">
                  {stat.icon}
                </div>
                <h4 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </h4>
                <p className="font-display text-lg font-bold text-slate-200 mt-2">
                  {stat.label}
                </p>
                <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                  {stat.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-saffron font-bold">
                <span>View Details</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Modal Overlay for Stats */}
        <AnimatePresence>
          {selectedStat && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl"
              >
                <button
                  onClick={() => setSelectedStat(null)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/5 text-neutral-400 hover:text-white transition-colors"
                  aria-label="Close details"
                >
                  <X className="h-5 w-5" />
                </button>

                {statsItems.find((s) => s.id === selectedStat) && (
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="h-12 w-12 rounded-xl bg-neutral-950 flex items-center justify-center border border-neutral-800">
                        {statsItems.find((s) => s.id === selectedStat)?.icon}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-black tracking-widest text-saffron bg-saffron/20 border border-saffron/30 px-2.5 py-0.5 rounded-full">Detailed Record</span>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                          {statsItems.find((s) => s.id === selectedStat)?.label}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                      <p className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 text-neutral-200 text-sm font-semibold">
                        "{statsItems.find((s) => s.id === selectedStat)?.description}"
                      </p>
                      <p>
                        {statsItems.find((s) => s.id === selectedStat)?.details}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <p className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
                        <ShieldAlert className="h-3.5 w-3.5 text-saffron" /> Authenticated by Youth Balaghat HQ
                      </p>
                      <a
                        href={ORG_DETAILS.whatsappGroup}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-saffron hover:bg-saffron-hover text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors border border-saffron/30"
                      >
                        Join Our Group
                      </a>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
