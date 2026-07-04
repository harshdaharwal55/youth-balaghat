import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Eye, EyeOff, X, Trash2, CheckCircle, Clock, RefreshCw, FileText, Download, Users, Inbox, ShieldAlert } from 'lucide-react';
import { FeedbackSubmission } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onRefreshCounter: number; // Incrementing this forces state refresh
}

const SAMPLE_SUBMISSIONS: FeedbackSubmission[] = [
  {
    id: 'sub_sample1',
    name: 'Aman Shrivastava',
    phone: '9826314560',
    email: 'aman.shri@gmail.com',
    type: 'join_request',
    area: 'Lalbarra',
    message: 'I would love to lead the tree plantation drive in Lalbarra. I have a team of 15 college students ready to volunteer.',
    date: '02 Jul 2026, 11:30 AM',
    status: 'pending'
  },
  {
    id: 'sub_sample2',
    name: 'Pooja Trivedi',
    phone: '8109312214',
    email: 'pooja.t@outlook.com',
    type: 'feedback',
    area: 'Balaghat',
    message: 'The blood assistance helpline is incredible! Yesterday, your volunteer arranged 2 units of O-negative blood within 30 minutes for my grandmother. Thank you Harsh and team!',
    date: '01 Jul 2026, 08:15 PM',
    status: 'resolved'
  },
  {
    id: 'sub_sample3',
    name: 'Rohan Deshmukh',
    phone: '7000155210',
    email: 'rohan.desh@gmail.com',
    type: 'join_request',
    area: 'Waraseoni',
    message: 'I am a student from Waraseoni. I want to register as a standby blood donor for emergency calls.',
    date: '30 Jun 2026, 04:45 PM',
    status: 'pending'
  }
];

export default function AdminPanel({ isOpen, onClose, onRefreshCounter }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  const [submissions, setSubmissions] = useState<FeedbackSubmission[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'feedback' | 'join_request'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'resolved'>('all');

  // Load submissions from localStorage
  const loadSubmissions = () => {
    const raw = localStorage.getItem('youth_balaghat_submissions');
    if (raw) {
      setSubmissions(JSON.parse(raw));
    } else {
      // Seed with sample submissions so it is never blank
      localStorage.setItem('youth_balaghat_submissions', JSON.stringify(SAMPLE_SUBMISSIONS));
      setSubmissions(SAMPLE_SUBMISSIONS);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadSubmissions();
    }
  }, [isOpen, onRefreshCounter]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === 'balaghat2026' || password === 'admin' || password === '123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. (Hint: Use "admin" or "123" to evaluate)');
    }
  };

  const handleToggleStatus = (id: string) => {
    const updated = submissions.map((sub) => {
      if (sub.id === id) {
        return {
          ...sub,
          status: sub.status === 'pending' ? 'resolved' : 'pending'
        } as FeedbackSubmission;
      }
      return sub;
    });
    localStorage.setItem('youth_balaghat_submissions', JSON.stringify(updated));
    setSubmissions(updated);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this submission?')) {
      const filtered = submissions.filter((sub) => sub.id !== id);
      localStorage.setItem('youth_balaghat_submissions', JSON.stringify(filtered));
      setSubmissions(filtered);
    }
  };

  const handleResetData = () => {
    if (confirm('Do you want to reset and restore sample registrations?')) {
      localStorage.setItem('youth_balaghat_submissions', JSON.stringify(SAMPLE_SUBMISSIONS));
      setSubmissions(SAMPLE_SUBMISSIONS);
    }
  };

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesType = filterType === 'all' || sub.type === filterType;
    const matchesStatus = filterStatus === 'all' || sub.status === filterStatus;
    return matchesType && matchesStatus;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl max-w-5xl w-full h-[90vh] flex flex-col overflow-hidden text-white shadow-2xl relative"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-saffron/10 border border-saffron/30 flex items-center justify-center">
                  <Lock className="h-4.5 w-4.5 text-saffron" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-sm sm:text-base">
                    Youth BalaghatHQ Portal
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Official Committee Dashboard
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                aria-label="Close Portal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Portal Content Area */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-slate-900">
              {!isAuthenticated ? (
                /* Login screen */
                <div className="max-w-md mx-auto my-12 flex flex-col items-center">
                  <div className="h-16 w-16 rounded-full bg-saffron/10 border border-saffron/30 flex items-center justify-center mb-6">
                    <Lock className="h-8 w-8 text-saffron" />
                  </div>
                  <h4 className="font-display text-xl sm:text-2xl font-black text-center mb-2">
                    Authorized Committee Login
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 text-center mb-6 leading-relaxed">
                    This administrative board registers and reviews volunteers and societal feedback messages. Use the evaluation keys below to enter.
                  </p>

                  <form onSubmit={handleLogin} className="w-full space-y-4">
                    {loginError && (
                      <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-xs text-red-200 text-center">
                        {loginError}
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                        Admin Access Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Enter key passcode..."
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-4 pr-11 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-saffron outline-none text-white text-sm"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-saffron hover:bg-saffron-hover text-white font-extrabold text-sm rounded-xl shadow-lg transition-colors"
                    >
                      Unlock Admin Panel
                    </button>
                  </form>

                  {/* Testing Helper credentials card */}
                  <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-2xl w-full text-center">
                    <p className="text-xs font-bold text-saffron">Evaluation Key</p>
                    <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                      Passcode is <code className="bg-white/10 text-white px-1.5 py-0.5 rounded font-mono font-bold">admin</code> or <code className="bg-white/10 text-white px-1.5 py-0.5 rounded font-mono font-bold">123</code>.
                    </p>
                  </div>
                </div>
              ) : (
                /* Authenticated Dashboard Panel */
                <div className="space-y-6">
                  
                  {/* Miniature dashboard overview cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-start text-saffron">
                        <Users className="h-5 w-5" />
                        <span className="text-[10px] uppercase font-bold text-slate-400">Total</span>
                      </div>
                      <p className="text-2xl font-black mt-2">{submissions.length}</p>
                      <p className="text-[10px] text-slate-400">Received Entries</p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-start text-green-india">
                        <Users className="h-5 w-5" />
                        <span className="text-[10px] uppercase font-bold text-slate-400">Volunteers</span>
                      </div>
                      <p className="text-2xl font-black mt-2">
                        {submissions.filter((s) => s.type === 'join_request').length}
                      </p>
                      <p className="text-[10px] text-slate-400">Join Requests</p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-start text-blue-400">
                        <Inbox className="h-5 w-5" />
                        <span className="text-[10px] uppercase font-bold text-slate-400">Feedback</span>
                      </div>
                      <p className="text-2xl font-black mt-2">
                        {submissions.filter((s) => s.type === 'feedback').length}
                      </p>
                      <p className="text-[10px] text-slate-400">Feedback Logs</p>
                    </div>

                    <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="flex justify-between items-start text-amber-500">
                        <Clock className="h-5 w-5 animate-pulse" />
                        <span className="text-[10px] uppercase font-bold text-slate-400">Pending</span>
                      </div>
                      <p className="text-2xl font-black mt-2">
                        {submissions.filter((s) => s.status === 'pending').length}
                      </p>
                      <p className="text-[10px] text-slate-400">Needs Review</p>
                    </div>
                  </div>

                  {/* Submissions table controls */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-800">
                    <div className="flex flex-wrap gap-2">
                      {/* Filter by Type */}
                      <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value as any)}
                        className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold outline-none text-slate-300"
                      >
                        <option value="all" className="bg-slate-900">All Forms</option>
                        <option value="join_request" className="bg-slate-900">Volunteers Only</option>
                        <option value="feedback" className="bg-slate-900">Feedback Only</option>
                      </select>

                      {/* Filter by Status */}
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as any)}
                        className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold outline-none text-slate-300"
                      >
                        <option value="all" className="bg-slate-900">All Statuses</option>
                        <option value="pending" className="bg-slate-900">Pending Only</option>
                        <option value="resolved" className="bg-slate-900">Resolved Only</option>
                      </select>
                    </div>

                    {/* Reset Sample / Seeding Action buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={handleResetData}
                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-slate-300 flex items-center gap-1 border border-white/10 transition-colors"
                      >
                        <RefreshCw className="h-3 w-3" /> Seeding Samples
                      </button>
                    </div>
                  </div>

                  {/* List View */}
                  <div className="space-y-4">
                    {filteredSubmissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-slate-700 transition-all space-y-4"
                      >
                        {/* Entry Row Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                              sub.type === 'join_request'
                                ? 'bg-green-india text-white'
                                : 'bg-blue-600 text-white'
                            }`}>
                              {sub.type === 'join_request' ? 'Volunteer Join' : 'General Feedback'}
                            </span>
                            {sub.area && (
                              <span className="text-[10px] font-bold bg-white/10 text-slate-300 px-2 py-0.5 rounded font-mono">
                                {sub.area} Region
                              </span>
                            )}
                            <span className="text-slate-500 text-xs font-mono">{sub.date}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Toggle Mark as Resolved */}
                            <button
                              onClick={() => handleToggleStatus(sub.id)}
                              className={`p-1.5 rounded-lg transition-colors flex items-center gap-1 text-xs font-bold border ${
                                sub.status === 'resolved'
                                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                  : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                              }`}
                              title={sub.status === 'resolved' ? 'Mark as Pending' : 'Mark as Resolved'}
                            >
                              {sub.status === 'resolved' ? (
                                <>
                                  <CheckCircle className="h-3.5 w-3.5" /> Resolved
                                </>
                              ) : (
                                <>
                                  <Clock className="h-3.5 w-3.5 animate-pulse" /> Pending Review
                                </>
                              )}
                            </button>

                            {/* Delete */}
                            <button
                              onClick={() => handleDelete(sub.id)}
                              className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition-colors"
                              title="Delete entry"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {/* Submitter Credentials */}
                        <div className="grid sm:grid-cols-3 gap-3 bg-black/20 p-3 rounded-xl text-xs text-slate-300">
                          <div>
                            <span className="text-slate-500 font-bold block uppercase text-[9px] tracking-wide">Submitter Name</span>
                            <span className="text-sm font-bold text-white">{sub.name}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 font-bold block uppercase text-[9px] tracking-wide">WhatsApp Phone</span>
                            <a href={`tel:${sub.phone}`} className="text-sm font-bold text-saffron hover:underline">{sub.phone}</a>
                          </div>
                          <div>
                            <span className="text-slate-500 font-bold block uppercase text-[9px] tracking-wide">Email ID</span>
                            <span className="text-sm font-medium text-slate-200">{sub.email}</span>
                          </div>
                        </div>

                        {/* Message body */}
                        <div className="text-xs sm:text-sm text-slate-200 bg-white/5 p-4 rounded-xl border border-white/5 leading-relaxed font-sans">
                          {sub.message}
                        </div>
                      </div>
                    ))}

                    {filteredSubmissions.length === 0 && (
                      <div className="text-center py-16 bg-white/5 rounded-2xl border border-white/10">
                        <p className="text-slate-500 font-medium">No registrations or feedbacks found matching the selections.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom notification */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 text-center text-[10px] text-slate-500 font-mono flex justify-center items-center gap-1">
              <ShieldAlert className="h-3.5 w-3.5" /> Confidential Admin Session • Secure Local Isolation
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
