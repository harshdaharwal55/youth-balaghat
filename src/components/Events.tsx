import { useState, SVGProps } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Users, ArrowUpRight, CheckCircle, Clock, HeartHandshake, Leaf, Award, BookOpen, Edit2, Save, X, Trash2 } from 'lucide-react';
import { EVENTS } from '../data';
import { EventItem } from '../types';

interface EventsProps {
  onRegisterForEvent: (eventTitle: string) => void;
}

export default function Events({ onRegisterForEvent }: EventsProps) {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Dynamic next plan states
  const [nextPlanTitle, setNextPlanTitle] = useState(() => localStorage.getItem('yb_next_plan_title') || '');
  const [nextPlanDesc, setNextPlanDesc] = useState(() => localStorage.getItem('yb_next_plan_desc') || '');
  const [nextPlanLoc, setNextPlanLoc] = useState(() => localStorage.getItem('yb_next_plan_loc') || '');
  const [isEditing, setIsEditing] = useState(false);

  const [editTitle, setEditTitle] = useState(nextPlanTitle);
  const [editDesc, setEditDesc] = useState(nextPlanDesc);
  const [editLoc, setEditLoc] = useState(nextPlanLoc);

  const handleSave = () => {
    localStorage.setItem('yb_next_plan_title', editTitle);
    localStorage.setItem('yb_next_plan_desc', editDesc);
    localStorage.setItem('yb_next_plan_loc', editLoc);
    setNextPlanTitle(editTitle);
    setNextPlanDesc(editDesc);
    setNextPlanLoc(editLoc);
    setIsEditing(false);
  };

  const handleStartEdit = () => {
    setEditTitle(nextPlanTitle);
    setEditDesc(nextPlanDesc);
    setEditLoc(nextPlanLoc);
    setIsEditing(true);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear the next plan?')) {
      localStorage.removeItem('yb_next_plan_title');
      localStorage.removeItem('yb_next_plan_desc');
      localStorage.removeItem('yb_next_plan_loc');
      setNextPlanTitle('');
      setNextPlanDesc('');
      setNextPlanLoc('');
      setEditTitle('');
      setEditDesc('');
      setEditLoc('');
    }
  };

  const filteredEvents = EVENTS.filter((event) => {
    const matchesStatus = filter === 'all' || event.status === filter;
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    return matchesStatus && matchesCategory;
  });

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'environmental':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
            <Leaf className="h-3 w-3" /> Environment
          </span>
        );
      case 'national':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-saffron bg-saffron/10 px-2.5 py-1 rounded-md border border-saffron/20">
            <Award className="h-3 w-3" /> National Celebrations
          </span>
        );
      case 'social':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-400 bg-red-500/10 px-2.5 py-1 rounded-md border border-red-500/20">
            <HeartHandshake className="h-3 w-3" /> Social Service
          </span>
        );
      case 'education':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
            <BookOpen className="h-3 w-3" /> Education
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="events" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-neutral-900">
      {/* Background patterns */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-india/5 rounded-full filter blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-saffron/5 rounded-full filter blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
              Our Drives
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white mt-3 tracking-tight">
              Community Campaigns & Events
            </h2>
            <div className="h-1.5 w-20 bg-saffron mt-3 rounded-full" />
          </div>

          {/* Interactive filter toggles */}
          <div className="flex flex-wrap gap-2">
            {(['all', 'upcoming', 'completed'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all capitalize border ${
                  filter === status
                    ? 'bg-saffron text-white border-saffron shadow-md shadow-saffron/15'
                    : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:bg-neutral-800'
                }`}
              >
                {status === 'all' ? 'All Drives' : `${status} drives`}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-neutral-850">
          <span className="text-xs font-bold text-neutral-400 self-center mr-2">Category:</span>
          {[
            { id: 'all', label: 'All Fields' },
            { id: 'national', label: 'National Events' },
            { id: 'social', label: 'Social Service' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-saffron text-white border-saffron'
                  : 'bg-neutral-900 text-neutral-400 border border-neutral-850 hover:bg-neutral-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* RENDER DYNAMIC UPCOMING "NEXT PLAN" BLOCK */}
          {(filter === 'all' || filter === 'upcoming') && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-neutral-900/60 border-2 border-dashed border-neutral-800 hover:border-saffron/50 rounded-3xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between group h-full shadow-lg relative min-h-[380px]"
            >
              {/* Status Header Overlay */}
              <div className="flex justify-between items-start mb-6">
                <span className="flex items-center gap-1.5 bg-amber-500/15 text-amber-500 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full border border-amber-500/20">
                  <Clock className="h-3 w-3 animate-pulse" /> NEXT PLAN
                </span>
                {!isEditing && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleStartEdit}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors"
                      title="Edit Next Plan"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    {nextPlanTitle && (
                      <button
                        onClick={handleClear}
                        className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition-colors"
                        title="Clear Plan"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {isEditing ? (
                /* EDIT FORM FOR THE PLAN */
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-saffron uppercase tracking-widest">
                      Draft Our Next Campaign
                    </h4>
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-neutral-400">Plan Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Next Big Cleanliness Drive"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full bg-neutral-950/80 border border-neutral-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:border-saffron outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-neutral-400">Description</label>
                      <textarea
                        placeholder="Explain what the team will do, who it supports..."
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        rows={3}
                        className="w-full bg-neutral-950/80 border border-neutral-800 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:border-saffron outline-none resize-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-neutral-400">Location / Date Info</label>
                      <input
                        type="text"
                        placeholder="e.g. Lalbarra Area, Balaghat"
                        value={editLoc}
                        onChange={(e) => setEditLoc(e.target.value)}
                        className="w-full bg-neutral-950/80 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:border-saffron outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={handleSave}
                      className="flex-1 py-2 bg-saffron hover:bg-saffron-hover text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 transition-colors border border-saffron/20"
                    >
                      <Save className="h-3.5 w-3.5" /> Save Plan
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-3 py-2 bg-neutral-950 hover:bg-neutral-800 text-neutral-400 hover:text-white text-xs font-bold rounded-xl transition-colors border border-neutral-800"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                /* DISPLAY NEXT PLAN */
                <div className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    {nextPlanTitle ? (
                      <>
                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[10px] sm:text-xs text-neutral-400 font-bold mb-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-saffron" /> Upcoming Date TBD
                          </span>
                          {nextPlanLoc && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5 text-green-india" /> {nextPlanLoc}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-tight">
                          {nextPlanTitle}
                        </h3>

                        <p className="text-neutral-400 text-xs sm:text-sm mt-2 leading-relaxed">
                          {nextPlanDesc}
                        </p>
                      </>
                    ) : (
                      <div className="text-center py-8 flex flex-col items-center">
                        <div className="h-12 w-12 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center mb-4 text-neutral-500">
                          <Edit2 className="h-5 w-5" />
                        </div>
                        <h4 className="font-display font-bold text-sm text-neutral-300">
                          Draft Next Campaign Plan
                        </h4>
                        <p className="text-[11px] text-neutral-500 max-w-xs mt-1 leading-normal">
                          Type our upcoming plan by yourself! Give a custom campaign title, target area, and details.
                        </p>
                        <button
                          onClick={handleStartEdit}
                          className="mt-4 px-4 py-1.5 bg-neutral-950 hover:bg-neutral-800 text-white border border-neutral-800 text-xs font-bold rounded-lg transition-colors inline-flex items-center gap-1.5"
                        >
                          <PlusIcon className="h-3 w-3" /> Set Next Plan
                        </button>
                      </div>
                    )}
                  </div>

                  {nextPlanTitle && (
                    <div className="mt-6 pt-4 border-t border-neutral-800 flex flex-col gap-3">
                      <p className="text-[10px] text-neutral-500 font-medium italic">
                        Want to support this upcoming plan? Enter your details below.
                      </p>
                      <button
                        onClick={() => onRegisterForEvent(nextPlanTitle)}
                        className="w-full flex items-center justify-center gap-1 px-4 py-2.5 bg-saffron hover:bg-saffron-hover text-white text-xs font-extrabold rounded-xl shadow-md transition-colors border border-saffron/30"
                      >
                        Join This Drive & Support <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* RENDER THE 6 COMPLETED DRIVES */}
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event, idx) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-neutral-700/80 transition-all flex flex-col justify-between group h-full shadow-lg"
              >
                {/* Event Cover Image */}
                <div className="relative h-56 overflow-hidden bg-neutral-950">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Status Overlay Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="flex items-center gap-1.5 bg-green-india text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg border border-green-india/30">
                      <CheckCircle className="h-3 w-3" /> Completed
                    </span>
                  </div>

                  {/* Bottom Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent z-1" />
                  
                  {/* Category overlay */}
                  <div className="absolute bottom-4 left-4 z-10 flex gap-2">
                    {getCategoryBadge(event.category)}
                  </div>
                </div>

                {/* Event details card body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[11px] sm:text-xs text-neutral-400 font-bold mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-saffron" /> {event.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-green-india" /> {event.location}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-white leading-tight group-hover:text-saffron transition-colors duration-200">
                      {event.title}
                    </h3>

                    <p className="text-neutral-400 text-xs sm:text-sm mt-3 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between">
                    {event.volunteersCount && (
                      <div className="flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-neutral-500" />
                        <span className="text-xs font-bold text-neutral-300">
                          {event.volunteersCount} volunteers
                        </span>
                      </div>
                    )}

                    <span className="text-xs font-semibold text-green-india flex items-center gap-1">
                      <CheckCircle className="h-3.5 w-3.5" /> Drive Successful
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredEvents.length === 0 && filter === 'completed' && (
            <div className="col-span-full text-center py-12 bg-neutral-900 border border-neutral-800 rounded-3xl">
              <p className="text-neutral-450 font-medium">No drives match the selected filters.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Inline helper for Plus Icon
function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
