import React, { useState, useEffect } from 'react';
import {
  Shield,
  Battery,
  Cpu,
  BrainCircuit,
  Zap,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Users,
  Briefcase,
  Target,
  Download,
  Mail,
  User,
  Send
} from 'lucide-react';

const AJOS = () => {
  const [activeRole, setActiveRole] = useState('CEO');
  const [leakageRate, setLeakageRate] = useState(82);
  const [spotsLeft, setSpotsLeft] = useState(97); // Starting at 97 as requested
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form State for Community Join
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  // Improved Counter Logic: Decrements at random intervals to feel "live"
  useEffect(() => {
    const decrementCounter = () => {
      setSpotsLeft(prev => {
        if (prev <= 7) return prev; // Stop at a few spots to keep the offer alive
        return prev - 1;
      });

      // Schedule the next decrement at a random interval between 15-60 seconds
      const nextInterval = Math.floor(Math.random() * (60000 - 15000 + 1)) + 15000;
      setTimeout(decrementCounter, nextInterval);
    };

    const initialTimeout = setTimeout(decrementCounter, 20000);
    return () => clearTimeout(initialTimeout);
  }, []);

  const roles = {
    CEO: {
      title: "Business Owner / CEO",
      focus: "Planning the Future",
      leaks: ["Basic Approvals", "Finding Data", "Checking Status"],
      firewall: "Big Decisions, People, and Vision",
      icon: <Briefcase className="w-5 h-5" />
    },
    'VP Sales': {
      title: "Sales Leader",
      focus: "Growing Revenue",
      leaks: ["Updating CRM", "Sorting Leads", "Checking Emails"],
      firewall: "Closing Deals, Negotiation, and Strategy",
      icon: <Target className="w-5 h-5" />
    },
    'Consultant': {
      title: "Expert Consultant",
      focus: "Client Results",
      leaks: ["Fixing Slides", "Note Taking", "Tracking Tasks"],
      firewall: "Deep Strategy and Client Relationships",
      icon: <Users className="w-5 h-5" />
    }
  };

  const ProgressRing = ({ value, color }) => (
    <div className="relative inline-flex items-center justify-center">
      <svg className="w-32 h-32 transform -rotate-90">
        <circle
          cx="64"
          cy="64"
          r="58"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-slate-800"
        />
        <circle
          cx="64"
          cy="64"
          r="58"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={364.4}
          strokeDashoffset={364.4 - (364.4 * value) / 100}
          className={`${color} transition-all duration-1000 ease-out`}
        />
      </svg>
      <span className="absolute text-3xl font-bold text-white tracking-tight">{value}%</span>
    </div>
  );

  const handleCommunitySubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Using hidden form submission to bypass CORS for ConvertKit
    const hiddenForm = document.getElementById('ck-community-form');
    if (hiddenForm) {
      hiddenForm.submit();

      setTimeout(() => {
        setIsSubmitted(true);
        setIsLoading(false);
      }, 1000);
    }
  };

  const PDF_URL = "https://drive.google.com/file/d/1xU3DzNtz7IEHXPN7nMoDSbbNbxKFVWfL/view?usp=sharing";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 overflow-x-hidden">

      {/* Hidden form for ConvertKit community signup */}
      <form
        id="ck-community-form"
        action="https://app.convertkit.com/forms/9133046/subscriptions"
        method="POST"
        target="ck-hidden-iframe"
        style={{ display: 'none' }}
      >
        <input name="first_name" value={formData.name} readOnly />
        <input name="email_address" value={formData.email} readOnly />
      </form>
      <iframe name="ck-hidden-iframe" style={{ display: 'none' }} title="hidden-iframe" />

      {/* Top Launch Bar */}
      <div className="bg-blue-600 text-white py-2.5 px-4 text-center text-sm font-bold sticky top-0 z-50 shadow-lg">
        FREE PROGRAM IN MARCH: <span className="underline">{spotsLeft} OF 100 SPOTS LEFT</span>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="mb-20 text-center lg:text-left lg:flex lg:items-center lg:justify-between gap-12">
          <div className="lg:max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-bold mb-8">
              <Shield className="w-4 h-4" /> The AJOS Plan
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-[1.1]">
              The AI System <br />
              <span className="text-blue-500">for Leaders</span>
            </h1>
            <p className="text-2xl text-slate-300 leading-relaxed font-medium">
              Stop wasting your time on routine work. Let AI handle the basic tasks so you can focus on the big moves.
            </p>
          </div>
          <div className="hidden lg:block shrink-0">
            <div className="w-48 h-48 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-2xl shadow-blue-500/20 transform rotate-3">
              <BrainCircuit className="w-24 h-24 text-white" />
            </div>
          </div>
        </header>

        {/* Brain Drain Section */}
        <section className="mb-24 grid lg:grid-cols-2 gap-16 items-center">
          <div className="bg-slate-900 rounded-[2rem] p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
            <h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-3">
              <AlertTriangle className="text-yellow-500" /> Your Daily Brain Drain
            </h3>

            <div className="mb-10 flex flex-col items-center">
              <ProgressRing value={leakageRate} color="text-red-500" />
              <p className="mt-6 text-sm font-bold text-slate-400 uppercase tracking-widest">Wasted Energy</p>
            </div>

            <div className="space-y-8">
              <label className="block">
                <span className="text-slate-200 text-lg font-bold flex justify-between mb-3">
                  Time spent on busy-work: <span>{leakageRate}%</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={leakageRate}
                  onChange={(e) => setLeakageRate(parseInt(e.target.value))}
                  className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </label>

              <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20">
                <div className="flex gap-4">
                  <Battery className="w-6 h-6 text-red-500 shrink-0" />
                  <div>
                    <p className="text-red-400 font-bold text-lg">Your Brain Power: -14 Points</p>
                    <p className="text-sm text-red-400/90 font-medium">Being too busy makes you less smart. You are losing your best ideas to small fires.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-white leading-tight">
              Most of your day is spent being a "Human Router."
            </h2>
            <p className="text-slate-400 text-xl leading-relaxed">
              When your brain is full of emails, follow-ups, and basic questions, you don't have the energy left to lead. This is called the <b>Bandwidth Tax</b>.
            </p>
            <div className="space-y-5">
              {[
                "AI is for making choices, not just writing.",
                "Top firms use AI to handle the basic work.",
                "A true leader spends 80% of their time on vision."
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-slate-200 text-lg font-semibold">
                  <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0" /> {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roles Section */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Built for your specific role</h2>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {Object.keys(roles).map(role => (
              <button
                key={role}
                onClick={() => setActiveRole(role)}
                className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all border-2 ${activeRole === role
                    ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-500/20'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
              >
                {roles[role].icon} <span className="ml-2">{role}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-12 border border-slate-800 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h4 className="text-4xl font-black text-white mb-4">{roles[activeRole].title}</h4>
                <p className="text-2xl text-blue-400 font-bold mb-10">Target: {roles[activeRole].focus}</p>

                <div className="space-y-10">
                  <div className="group">
                    <h5 className="text-red-400 font-bold flex items-center gap-3 mb-4 text-lg">
                      <Zap className="w-5 h-5" /> The Time Wasters (Basic Tasks)
                    </h5>
                    <div className="flex flex-wrap gap-3">
                      {roles[activeRole].leaks.map((leak, i) => (
                        <span key={i} className="px-4 py-2 rounded-xl bg-slate-950 text-slate-300 font-bold text-sm border border-slate-800">
                          {leak}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-green-400 font-bold flex items-center gap-3 mb-4 text-lg">
                      <Shield className="w-5 h-5" /> Your New Safety Filter
                    </h5>
                    <p className="text-slate-100 text-xl font-bold bg-green-500/10 p-6 rounded-2xl border border-green-500/20 leading-relaxed">
                      {roles[activeRole].firewall}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex justify-center">
                <div className="w-64 h-64 rounded-full border-4 border-dashed border-blue-500/20 animate-spin-slow" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-blue-600 rounded-[2rem] flex items-center justify-center shadow-2xl">
                    <Cpu className="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blueprint Download Section */}
        <section className="bg-white rounded-[3rem] p-16 text-center shadow-2xl mb-12">
          <h2 className="text-4xl font-black text-slate-950 mb-6">Stop being the engine. Be the pilot.</h2>
          <p className="text-slate-600 text-2xl font-medium mb-12 max-w-2xl mx-auto">
            Get your 14 IQ points back. Download the action plan to start reclaiming your time today.
          </p>

          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-black text-2xl shadow-2xl shadow-blue-500/40 transition-all inline-flex items-center gap-4 transform hover:scale-105"
          >
            <Download className="w-8 h-8" /> Get the Free Blueprint
          </a>
        </section>

        {/* Community Sign-up Section - Restored */}
        <section className="bg-slate-900 rounded-[3rem] p-16 border border-slate-800 shadow-2xl">
          <div className="max-w-3xl mx-auto">
            {!isSubmitted ? (
              <div className="text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Join the Community</h2>
                <p className="text-slate-400 text-lg mb-10 font-medium">
                  Be the first to get the full AJOS launch details and exclusive leadership insights.
                </p>

                <form onSubmit={handleCommunitySubmit} className="grid md:grid-cols-3 gap-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      className="w-full bg-slate-950 border-2 border-slate-800 rounded-xl py-4 pl-11 pr-4 text-white font-bold focus:border-blue-500 outline-none transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      required
                      type="email"
                      placeholder="Work Email"
                      className="w-full bg-slate-950 border-2 border-slate-800 rounded-xl py-4 pl-11 pr-4 text-white font-bold focus:border-blue-500 outline-none transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-black py-4 px-6 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 ${isLoading ? 'opacity-50' : ''}`}
                  >
                    {isLoading ? 'Joining...' : 'Join Now'} <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-4">
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-6" />
                <h2 className="text-4xl font-black text-white mb-4">Welcome to the Community!</h2>
                <p className="text-slate-400 text-xl font-medium">
                  We've added you to the list. Watch your inbox for updates on the March program.
                </p>
              </div>
            )}
          </div>
        </section>

        <footer className="mt-24 pt-12 border-t border-slate-900 text-center">
          <p className="text-slate-600 font-bold text-sm tracking-widest uppercase">
            GROWTHASPIRE &copy; 2026 | BUILT FOR LEADERS
          </p>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
      `}} />
    </div>
  );
};

export default AJOS;