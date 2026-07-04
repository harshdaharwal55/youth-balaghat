import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Phone, User, Mail, MessageSquare, CheckCircle, AlertCircle, RefreshCw, FileText, MapPin } from 'lucide-react';
import { ORG_DETAILS } from '../data';
import { FeedbackSubmission } from '../types';

interface FeedbackFormProps {
  prefilledEventTitle: string | null;
  onClearPrefill: () => void;
  onSubmitSuccess: () => void;
}

export default function FeedbackForm({
  prefilledEventTitle,
  onClearPrefill,
  onSubmitSuccess
}: FeedbackFormProps) {
  const [formType, setFormType] = useState<'feedback' | 'join_request'>('join_request');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState('Balaghat');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Handle prefilled event triggers
  useEffect(() => {
    if (prefilledEventTitle) {
      setFormType('join_request');
      setMessage(`I want to join the upcoming drive: "${prefilledEventTitle}" as a volunteer.`);
      
      // Scroll to form smoothly
      const element = document.querySelector('#join');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [prefilledEventTitle]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simple validations
    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      setSubmitStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      // Create new submission record
      const newRecord: FeedbackSubmission = {
        id: `sub_${Date.now()}`,
        name,
        phone,
        email: email || 'N/A',
        type: formType,
        area: formType === 'join_request' ? area : undefined,
        message,
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: 'pending'
      };

      // Retrieve existing from localStorage
      const existingRaw = localStorage.getItem('youth_balaghat_submissions');
      const existing: FeedbackSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      
      // Save
      existing.unshift(newRecord);
      localStorage.setItem('youth_balaghat_submissions', JSON.stringify(existing));

      // Simulate network request delay for supreme polish
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitStatus('success');
      
      // Reset inputs
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      onClearPrefill();
      onSubmitSuccess(); // Notify parent so Admin Dashboard updates
    } catch (err) {
      setErrorMessage('Something went wrong. Please try again.');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="join" className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden border-t border-neutral-900">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-saffron/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-india/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Side Info Panel */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-bold text-saffron tracking-widest uppercase bg-saffron/20 border border-saffron/30 px-3.5 py-1 rounded-full">
                Get Involved
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight leading-none text-white">
                Join the Movement or Send Feedback
              </h2>
              <div className="h-1.5 w-16 bg-saffron mt-3 rounded-full" />
              <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
                Whether you want to offer feedback, register as a volunteer, or seek emergency blood assistance, use our secure portal below.
              </p>
            </div>

            {/* Helpline quick block */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-saffron/20 flex items-center justify-center border border-saffron/30 shrink-0">
                <Phone className="h-6 w-6 text-saffron" />
              </div>
              <div>
                <h4 className="font-display text-base sm:text-lg font-extrabold text-white">Emergency Blood Help Desk</h4>
                <p className="text-slate-400 text-xs mt-1">If there's an immediate medical crisis in Balaghat, contact our emergency helpline directly.</p>
                <a
                  href={`tel:${ORG_DETAILS.helpline.replace(/\s+/g, '')}`}
                  className="inline-block mt-3 text-saffron hover:underline font-extrabold text-sm"
                >
                  Call Now: {ORG_DETAILS.helpline}
                </a>
              </div>
            </div>

            {/* Standard contact list */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center">
                  <Mail className="h-4 w-4 text-slate-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
                  <p className="text-sm font-semibold text-slate-100">{ORG_DETAILS.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-slate-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Operational Base</p>
                  <p className="text-sm font-semibold text-slate-100">{ORG_DETAILS.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
              
              {/* Animated top ribbon */}
              <div className="absolute top-0 left-0 right-0 h-1.5 flex">
                <div className="bg-saffron h-full flex-1" />
                <div className="bg-white h-full w-10" />
                <div className="bg-green-india h-full flex-1" />
              </div>

              {/* Form Category Selector Tabs */}
              <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 mb-8">
                <button
                  type="button"
                  onClick={() => {
                    setFormType('join_request');
                    onClearPrefill();
                  }}
                  className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                    formType === 'join_request'
                      ? 'bg-saffron text-white shadow-lg shadow-saffron/10'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Join as Volunteer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormType('feedback');
                    onClearPrefill();
                  }}
                  className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                    formType === 'feedback'
                      ? 'bg-saffron text-white shadow-lg shadow-saffron/10'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Submit Feedback
                </button>
              </div>

              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 flex flex-col items-center gap-4"
                  >
                    <div className="h-16 w-16 rounded-full bg-green-india/20 border border-green-india/30 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                      <CheckCircle className="h-10 w-10 text-green-india animate-bounce" />
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-white">
                      Submission Received!
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm max-w-md leading-relaxed">
                      {formType === 'join_request'
                        ? 'Thank you for registering as a volunteer. Our administrative desk will review your details and add you to the appropriate regional WhatsApp sub-group.'
                        : 'Thank you for your valuable feedback. Our founder and core organizing committee read every submission to improve our societal outreach.'}
                    </p>
                    
                    <button
                      type="button"
                      onClick={() => setSubmitStatus('idle')}
                      className="mt-6 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-950 font-bold text-xs rounded-xl transition-colors"
                    >
                      Submit Another Form
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* Error Box */}
                    {submitStatus === 'error' && (
                      <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3 text-red-200 text-xs">
                        <AlertCircle className="h-5 w-5 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Pre-fill warning */}
                    {prefilledEventTitle && (
                      <div className="bg-saffron/10 border border-saffron/20 p-3 rounded-xl flex justify-between items-center text-xs text-saffron font-semibold">
                        <span>Prefilled: Volunteering for "{prefilledEventTitle}"</span>
                        <button
                          type="button"
                          onClick={onClearPrefill}
                          className="hover:underline text-white font-bold ml-2 text-[10px]"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          Full Name <span className="text-saffron">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="text"
                            required
                            placeholder="Harsh Kumar"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-saffron focus:bg-white/10 text-white text-sm outline-none transition-all"
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          Mobile Number (WhatsApp) <span className="text-saffron">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="tel"
                            required
                            pattern="[0-9]{10}"
                            placeholder="8815598552"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-saffron focus:bg-white/10 text-white text-sm outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Email input */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          Email Address (Optional)
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                          <input
                            type="email"
                            placeholder="yourname@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-saffron focus:bg-white/10 text-white text-sm outline-none transition-all"
                          />
                        </div>
                      </div>

                      {/* Region Area Selector (only for volunteer request) */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          {formType === 'join_request' ? 'Preferred Region' : 'Your Tehsil'}
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
                          <select
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-saffron focus:bg-white/10 text-slate-200 text-sm outline-none transition-all appearance-none cursor-pointer"
                          >
                            {ORG_DETAILS.regions.map((reg) => (
                              <option key={reg} value={reg} className="bg-slate-900 text-white">
                                {reg}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Message or Statement */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                        {formType === 'join_request' ? 'Why do you want to join?' : 'Your Feedback / Message'}
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-4 h-4.5 w-4.5 text-slate-500" />
                        <textarea
                          rows={4}
                          placeholder={
                            formType === 'join_request'
                              ? 'Tell us briefly about yourself, your age group, or your previous experiences in community service...'
                              : 'Write down your questions, concerns, feedback, or collaborative ideas for our movement...'
                          }
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-saffron focus:bg-white/10 text-white text-sm outline-none transition-all resize-none"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-saffron hover:bg-saffron-hover disabled:bg-slate-800 text-white font-extrabold text-sm rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          Processing Submission...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          {formType === 'join_request' ? 'Submit Join Request' : 'Submit Feedback'}
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
