import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Founder from './components/Founder';
import Stats from './components/Stats';
import Timeline from './components/Timeline';
import Events from './components/Events';
import Gallery from './components/Gallery';
import FeedbackForm from './components/FeedbackForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { ORG_DETAILS } from './data';
import { Phone, Send } from 'lucide-react';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [prefilledEventTitle, setPrefilledEventTitle] = useState<string | null>(null);
  const [refreshCounter, setRefreshCounter] = useState(0);

  const handleRegisterForEvent = (eventTitle: string) => {
    setPrefilledEventTitle(eventTitle);
  };

  const handleClearPrefill = () => {
    setPrefilledEventTitle(null);
  };

  const handleSubmitSuccess = () => {
    // Incrementing counter forces the Admin Panel component to reload from localStorage
    setRefreshCounter((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans antialiased overflow-x-hidden selection:bg-saffron/30 selection:text-white">
      
      {/* Dynamic Header */}
      <Header onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Full-Screen Hero */}
        <Hero />

        {/* Mission, Vision, and Values */}
        <About />

        {/* Founder Profile */}
        <Founder />

        {/* Impact Records & Stats */}
        <Stats />

        {/* Journey Timeline */}
        <Timeline />

        {/* Active & Completed Events */}
        <Events onRegisterForEvent={handleRegisterForEvent} />

        {/* Gallery Bento Grid */}
        <Gallery />

        {/* Feedback & Register Section */}
        <FeedbackForm
          prefilledEventTitle={prefilledEventTitle}
          onClearPrefill={handleClearPrefill}
          onSubmitSuccess={handleSubmitSuccess}
        />

        {/* Collapsible FAQ Section */}
        <FAQ />
      </main>

      {/* Footer Section */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Dynamic Floating Call to Actions */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Helpline Floating Ring button */}
        <a
          href={`tel:${ORG_DETAILS.helpline.replace(/\s+/g, '')}`}
          className="h-12 w-12 rounded-full bg-saffron text-white flex items-center justify-center shadow-lg hover:bg-saffron-hover hover:scale-105 transition-all group border-2 border-white"
          title={`Call Helpline: ${ORG_DETAILS.helpline}`}
        >
          <Phone className="h-5 w-5 animate-pulse" />
          <span className="absolute right-14 bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Helpline: {ORG_DETAILS.helpline}
          </span>
        </a>

        {/* WhatsApp Group Quick Floating Ring button */}
        <a
          href={ORG_DETAILS.whatsappGroup}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 w-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:bg-[#20ba59] hover:scale-105 transition-all group border-2 border-white"
          title="Join Our WhatsApp Network"
        >
          <Send className="h-5 w-5 rotate-45" />
          <span className="absolute right-14 bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Join WhatsApp
          </span>
        </a>
      </div>

      {/* Modal Administrative Dashboard Portal */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onRefreshCounter={refreshCounter}
      />
      
    </div>
  );
}

