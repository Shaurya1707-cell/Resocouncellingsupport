import { useState } from 'react';
import { TELEGRAM_CONFIG } from '../../config/telegram';
import { 
  CheckCircle2, AlertCircle, Calendar, MessageSquare, ExternalLink, 
  Sparkles, Lock, ArrowUpRight, Users 
} from 'lucide-react';

export default function StudentView({ user, selectedPlan }) {
  const studentFeatures = [
    {
      title: 'Track Mentorship Progress',
      desc: 'Monitor choice-filling milestones, college updates, and verification status in real-time.',
      link: null
    },
    {
      title: 'Connect with Seniors',
      desc: 'Book one-on-one sessions and consult with top-performing seniors from MMMUT.',
      link: null
    },
    {
      title: 'Join Telegram Support Groups',
      desc: 'Gain access to premium verified student forums and official branch-specific communities.',
      link: TELEGRAM_CONFIG.groupLink
    }
  ];

  const studentName = user?.user_metadata?.full_name || 'Aspirant';
  const studentEmail = user?.email || 'Not configured';

  // Step-by-step progress checklists
  const milestones = [
    {
      step: 1,
      title: 'Account Verification',
      desc: `Profile linked to ${studentEmail} and logged in securely.`,
      status: 'complete',
    },
    {
      step: 2,
      title: 'Choice-Filling Draft Lock',
      desc: 'Add your preferred branches and lock the list with your senior mentor.',
      status: selectedPlan ? 'active' : 'upcoming',
    },
    {
      step: 3,
      title: 'Document Validation Queue',
      desc: 'Submit your JEE rank card and 12th marksheet to the verification vault.',
      status: 'upcoming',
    },
    {
      step: 4,
      title: 'Seat Allocation & Allotment',
      desc: 'Monitor MMMUT seat allotment results and complete reporting steps.',
      status: 'upcoming',
    }
  ];

  // Smooth scroll helper to redirect students back to the plans grid
  const scrollToPlans = () => {
    const plansSection = document.getElementById('plans');
    if (plansSection) {
      plansSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 items-stretch text-left animate-fadeIn">
      
      {/* LEFT COLUMN: Counselling Progress Milestones */}
      <div className="bg-neutral-900/60 border border-white/10 rounded-3xl p-8 flex flex-col justify-between space-y-6">
        <div>
          <h4 className="text-2xl font-bold mb-2 text-white">Your Counselling Milestones</h4>
          <p className="text-gray-400 text-sm">
            Track your admission milestones step-by-step. Keep in touch with your mentor to lock each phase.
          </p>
        </div>

        {/* Milestone Steps Timeline */}
        <div className="space-y-6 relative border-l border-white/10 ml-4 pl-6 py-2">
          {milestones.map((milestone) => (
            <div key={milestone.step} className="relative">
              {/* Timeline Indicator Node */}
              <div className={`absolute -left-[35px] top-1 w-6 h-6 rounded-full flex items-center justify-center border ${
                milestone.status === 'complete' 
                  ? 'bg-emerald-500 border-emerald-400 text-white' 
                  : milestone.status === 'active'
                  ? 'bg-indigo-500 border-indigo-400 text-white animate-pulse'
                  : 'bg-neutral-800 border-white/10 text-gray-500'
              }`}>
                {milestone.status === 'complete' ? (
                  <CheckCircle2 size={14} className="stroke-[3]" />
                ) : milestone.status === 'active' ? (
                  <AlertCircle size={14} className="stroke-[3]" />
                ) : (
                  <span className="text-[10px] font-bold">{milestone.step}</span>
                )}
              </div>

              {/* Step Details */}
              <div className="space-y-1">
                <h5 className="font-bold text-sm text-white flex items-center gap-2">
                  {milestone.title}
                  {milestone.status === 'active' && (
                    <span className="text-[9px] font-extrabold uppercase bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-md tracking-wider">
                      Action Needed
                    </span>
                  )}
                </h5>
                <p className="text-gray-400 text-xs leading-relaxed">{milestone.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ================= DYNAMIC ASSIGNED MENTOR DISPLAY (DEPENDING ON ACTIVE PLAN) ================= */}
        {selectedPlan === 'one-to-one' ? (
          // ================= VIEW 1: ACTIVE 1:1 PREMIUM PLAN =================
          <div className="bg-gradient-to-r from-indigo-950/20 to-blue-950/20 border border-indigo-500/25 rounded-2xl p-5 space-y-4 shadow-lg shadow-indigo-500/5 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                  PS
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Pranjal Singh</h5>
                  <p className="text-[10px] text-gray-400">B.Tech CSE Senior @ MMMUT</p>
                </div>
              </div>
              <span className="text-[9px] font-extrabold bg-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-md uppercase tracking-wider">
                Premium 1:1 Matched
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button 
                onClick={() => alert('Launching Zoom/Meet scheduler for your free B.Tech 1:1 call...')}
                className="flex items-center justify-center gap-1.5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all shadow-md"
              >
                <Calendar size={13} />
                Book Free Call
              </button>
              <button 
                onClick={() => window.open('https://wa.me/919999988888', '_blank')}
                className="flex items-center justify-center gap-1.5 py-2.5 bg-white/5 hover:bg-white hover:text-black border border-white/10 text-gray-300 rounded-xl text-xs font-bold transition-all"
              >
                <MessageSquare size={13} />
                WhatsApp Mentor
              </button>
            </div>
          </div>
        ) : selectedPlan === 'group' ? (
          // ================= VIEW 2: ACTIVE GROUP MENTORSHIP PLAN =================
          <div className="bg-gradient-to-r from-emerald-950/20 to-neutral-900/40 border border-emerald-500/25 rounded-2xl p-5 space-y-4 shadow-lg shadow-emerald-500/5 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Users size={16} />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white">Group Cohort Unlocked</h5>
                  <p className="text-[10px] text-gray-400">Batch of 2-5 students active</p>
                </div>
              </div>
              <span className="text-[9px] font-extrabold bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-md uppercase tracking-wider">
                Group Active
              </span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Your academic credentials are locked! Join your verified student WhatsApp group below to engage with your peer circle and coordinators.
            </p>

            <button 
              onClick={() => window.open('https://chat.whatsapp.com/demo-mmmut-group-link', '_blank')}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-emerald-500/10"
            >
              <MessageSquare size={13} />
              Join Cohort WhatsApp Group
            </button>
          </div>
        ) : (
          // ================= VIEW 3: FREE / NO PLAN REGISTERED YET (UPGRADE UP-SELL CARD) =================
          <div className="bg-black/40 border border-white/5 rounded-2xl p-6 text-center space-y-4 relative overflow-hidden animate-fadeIn">
            {/* Backdrop glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="w-10 h-10 rounded-full bg-white/5 text-gray-400 flex items-center justify-center mx-auto">
              <Lock size={18} className="stroke-[1.5]" />
            </div>

            <div className="space-y-1.5 relative z-10">
              <h5 className="font-bold text-sm text-white">Unlock B.Tech Senior Mentors</h5>
              <p className="text-gray-400 text-xs leading-relaxed max-w-sm mx-auto">
                You are currently on the Free Community plan. Choose a premium package (Group or 1:1) to match with MMMUT senior students, unlock checklists, and schedule calls!
              </p>
            </div>

            <button 
              onClick={scrollToPlans}
              className="relative z-10 w-full py-3 bg-white hover:bg-indigo-500 hover:text-white text-black font-extrabold rounded-xl text-xs transition-all duration-300 flex items-center justify-center gap-1 active:scale-95 shadow-md"
            >
              Explore Mentorship Plans
              <ArrowUpRight size={14} />
            </button>
          </div>
        )}

      </div>

      {/* RIGHT COLUMN: Feature/Resource Cards */}
      <div className="bg-neutral-900/60 border border-white/10 rounded-3xl p-8 flex flex-col justify-between">
        <div>
          <h4 className="text-2xl font-bold mb-2 text-white">Student Features</h4>
          <p className="text-gray-400 text-sm mb-6">
            Explore exclusive student privileges. Tap into verified peer circles and senior advice.
          </p>
        </div>

        <div className="space-y-4">
          {studentFeatures.map((feat, index) => {
            const isClickable = feat.link !== null;
            const CardElement = isClickable ? 'a' : 'div';
            return (
              <CardElement
                key={index}
                href={feat.link}
                target={isClickable ? "_blank" : undefined}
                rel={isClickable ? "noopener noreferrer" : undefined}
                className={`block bg-white/5 rounded-2xl p-5 border border-white/5 hover:border-white/15 transition-all duration-300 ${
                  isClickable 
                    ? 'cursor-pointer hover:bg-indigo-500/10 hover:border-indigo-500/30' 
                    : ''
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-bold text-white flex items-center gap-2">
                    {feat.title}
                    {isClickable && (
                      <span className="text-[10px] uppercase font-extrabold tracking-wider bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-md flex items-center gap-1">
                        Join Link <ExternalLink size={10} />
                      </span>
                    )}
                  </h5>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{feat.desc}</p>
              </CardElement>
            );
          })}
        </div>
      </div>
    </div>
  );
}
