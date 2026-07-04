import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Search, Sparkles } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq1');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(FAQS.map((faq) => faq.category))];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="faq" className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-neutral-900">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-saffron/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
            Any Questions?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-white mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-saffron to-green-india mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-neutral-400 text-sm leading-relaxed">
            Quickly find answers about our organization structure, joining requirements, emergency blood network, and how we operate in your area.
          </p>
        </div>

        {/* Search & Category Filter bar */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 mb-10 shadow-md">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Search questions or terms..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-white text-xs sm:text-sm outline-none focus:border-saffron focus:ring-1 focus:ring-saffron transition-all"
              />
            </div>

            {/* Category selection pill buttons */}
            <div className="flex flex-wrap gap-1.5 justify-center w-full sm:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
                    selectedCategory === cat
                      ? 'bg-saffron text-white border-saffron shadow-sm shadow-saffron/15'
                      : 'bg-neutral-950 text-neutral-400 border border-neutral-800 hover:bg-neutral-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="border border-neutral-800 rounded-2xl overflow-hidden shadow-sm hover:border-neutral-700/80 transition-shadow bg-neutral-900/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-saffron shrink-0 mt-0.5" />
                      <span className="font-display font-bold text-white text-sm sm:text-base leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-neutral-500 shrink-0 mt-1 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-saffron' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pt-1 text-neutral-300 text-xs sm:text-sm leading-relaxed border-t border-neutral-800 pl-14">
                          <p>{faq.answer}</p>
                          <div className="mt-4 flex items-center gap-1 text-[10px] uppercase font-black tracking-widest text-neutral-550">
                            <Sparkles className="h-3 w-3 text-saffron" /> Category: {faq.category}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12 bg-neutral-900 border border-neutral-800 rounded-2xl">
              <p className="text-neutral-400 font-medium">No questions match your query.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-3 text-xs text-saffron hover:underline font-bold"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
