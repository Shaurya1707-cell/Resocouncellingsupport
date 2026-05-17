import { useState } from 'react';
import { TELEGRAM_CONFIG } from '../config/telegram';
import { 
  X, ChevronRight, Sparkles, Phone, Award, BookOpen, UserCheck, 
  Calendar, MessageSquare, Database, CheckCircle2 
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../config/supabase';

export default function Plans({ user, onPlanUnlocked }) {
  const [activeModalPlan, setActiveModalPlan] = useState(null); // 'group' | 'one-to-one' | null
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Form input states
  const [jeeRank, setJeeRank] = useState('');
  const [boardPercentage, setBoardPercentage] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('General');
  const [branch, setBranch] = useState('CSE');

  const plans = [
    {
      id: 'free',
      title: 'Free Community',
      price: '₹0',
      description: 'Perfect for regular counselling updates and peer discussions.',
      features: [
        'Free Telegram Community',
        'Counselling Updates',
        'Basic Doubt Support',
      ],
      buttonText: 'Join Telegram Community',
      isPopular: false,
      onClick: () => {
        window.open(TELEGRAM_CONFIG.groupLink, '_blank', 'noopener,noreferrer');
      }
    },
    {
      id: 'group',
      title: 'Group Mentorship',
      price: '₹200',
      description: 'Get focused support in small batches with competitive guidance.',
      features: [
        '2–5 Students Per Group',
        'Branch Guidance',
        'Choice Filling Support',
        'WhatsApp Group Access',
      ],
      buttonText: 'Select Group Plan',
      isPopular: false,
      onClick: () => {
        setErrorMessage('');
        setFormSubmitted(false);
        setActiveModalPlan('group');
      }
    },
    {
      id: 'one-to-one',
      title: '1:1 Mentorship',
      price: '₹250',
      description: 'Get an exclusive personal mentor from MMMUT for dedicated guidance.',
      features: [
        'Dedicated MMMUT Mentor',
        'One Free Guidance Call',
        'Personalized Choice Filling',
        'Direct WhatsApp Chat Access',
        'Premium WhatsApp Group',
      ],
      buttonText: 'Get 1:1 Mentorship',
      isPopular: true,
      onClick: () => {
        setErrorMessage('');
        setFormSubmitted(false);
        setActiveModalPlan('one-to-one');
      }
    },
  ];

  const handleModalClose = () => {
    setActiveModalPlan(null);
    setFormSubmitted(false);
    resetForm();
  };

  const resetForm = () => {
    setJeeRank('');
    setBoardPercentage('');
    setPhone('');
    setCategory('General');
    setBranch('CSE');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    const counsellingData = {
      jee_rank: jeeRank,
      board_percentage: boardPercentage,
      phone_number: phone,
      category,
      preferred_branch: branch,
      selected_plan: activeModalPlan,
      form_completed: true
    };

    if (isSupabaseConfigured && user?.id) {
      // Live Supabase update: Sync counselling details to active user metadata
      try {
        const { error } = await supabase.auth.updateUser({
          data: counsellingData
        });

        if (error) {
          setErrorMessage(error.message);
          setIsLoading(false);
          return;
        }
      } catch (err) {
        setErrorMessage('Failed to save preferences. Please check database connectivity.');
        setIsLoading(false);
        return;
      }
    } else {
      // Simulate slow response in local mock mode
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    setIsLoading(false);
    setFormSubmitted(true);
    if (onPlanUnlocked) {
      onPlanUnlocked(activeModalPlan);
    }
  };

  return (
    <section id="plans" className="py-24 px-6 bg-gradient-to-b from-black to-neutral-950 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Flexible <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Mentorship Plans</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Select the plan that matches your goals. Get mentored by experienced MMMUT seniors who have cracked the process.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between bg-neutral-900/40 border rounded-3xl p-8 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl ${
                plan.isPopular
                  ? 'border-indigo-500 shadow-indigo-500/10 scale-105 z-10'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg">
                  Best Value
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold mb-2 text-white">{plan.title}</h3>
                <p className="text-sm text-gray-400 mb-6 min-h-[40px]">{plan.description}</p>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm">/ counselling</span>
                </div>

                <div className="space-y-4 mb-8 border-t border-white/5 pt-6">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${plan.isPopular ? 'bg-indigo-400' : 'bg-blue-400'}`} />
                      <p className="text-sm text-gray-300">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={plan.onClick}
                className={`w-full py-4 rounded-2xl font-bold transition-all duration-300 active:scale-95 ${
                  plan.isPopular
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:brightness-110 shadow-lg shadow-indigo-500/20'
                    : 'bg-white text-black hover:bg-indigo-500 hover:text-white'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ================= FLOW DETAILS MODAL OVERLAY ================= */}
      {activeModalPlan !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg bg-neutral-900 border border-white/10 rounded-3xl p-8 max-h-[90vh] overflow-y-auto animate-scaleIn text-left">
            
            {/* Close Trigger */}
            <button 
              onClick={handleModalClose}
              className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>

            {!formSubmitted ? (
              // ================= SUB-VIEW 1: DETAILS INTAKE FORM =================
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-extrabold uppercase bg-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-md tracking-wider">
                    {activeModalPlan === 'group' ? 'Group Mentorship Plan' : '1:1 Premium Mentorship'}
                  </span>
                  <h4 className="text-2xl font-bold text-white mt-3">Lock Counselling Details</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Enter your JEE credentials and academic profiles. These details are securely matched to compile your branch preferences.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {/* JEE Main CRL Rank */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">JEE Main CRL Rank</label>
                    <div className="relative">
                      <Award size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input
                        type="number"
                        required
                        value={jeeRank}
                        onChange={(e) => setJeeRank(e.target.value)}
                        placeholder="e.g. 74520"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Class 12th Board Percentage */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Board Percentage</label>
                      <div className="relative">
                        <BookOpen size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={boardPercentage}
                          onChange={(e) => setBoardPercentage(e.target.value)}
                          placeholder="e.g. 88.5"
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
                        />
                      </div>
                    </div>

                    {/* WhatsApp Mobile Number */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">WhatsApp Mobile</label>
                      <div className="relative">
                        <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 9199999999"
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Category Selection */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Category</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm appearance-none cursor-pointer"
                      >
                        <option value="General" className="bg-neutral-900 text-white">General (OP)</option>
                        <option value="OBC" className="bg-neutral-900 text-white">OBC-NCL</option>
                        <option value="EWS" className="bg-neutral-900 text-white">EWS</option>
                        <option value="SC" className="bg-neutral-900 text-white">SC</option>
                        <option value="ST" className="bg-neutral-900 text-white">ST</option>
                      </select>
                    </div>

                    {/* Preferred Branch selection */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">First Preference</label>
                      <select
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full bg-neutral-900 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm appearance-none cursor-pointer"
                      >
                        <option value="CSE" className="bg-neutral-900 text-white">CSE (Computer Science)</option>
                        <option value="ECE" className="bg-neutral-900 text-white">ECE (Electronics & Comm)</option>
                        <option value="IT" className="bg-neutral-900 text-white">IT (Information Tech)</option>
                        <option value="EE" className="bg-neutral-900 text-white">EE (Electrical Eng)</option>
                        <option value="ME" className="bg-neutral-900 text-white">ME (Mechanical Eng)</option>
                        <option value="CE" className="bg-neutral-900 text-white">CE (Civil Eng)</option>
                      </select>
                    </div>
                  </div>

                  {/* Backend Status Warning */}
                  {!isSupabaseConfigured && (
                    <div className="bg-white/5 border border-white/5 text-gray-400 rounded-xl p-3.5 text-xs flex items-start gap-2.5">
                      <Database size={16} className="shrink-0 text-indigo-400 mt-0.5" />
                      <span>Note: Supabase is offline. Preferences will lock temporarily inside current demo session.</span>
                    </div>
                  )}

                  {errorMessage && (
                    <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl p-3.5 text-xs font-semibold">
                      ⚠️ {errorMessage}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 mt-2 rounded-2xl font-bold bg-white text-black hover:bg-indigo-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                        Saving Counselling Draft...
                      </>
                    ) : (
                      'Lock Preferences & Join'
                    )}
                  </button>
                </form>
              </div>
            ) : activeModalPlan === 'group' ? (
              // ================= SUB-VIEW 2: GROUP PLAN SUCCESS (WHATSAPP GROUP JOINS) =================
              <div className="text-center space-y-6 py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={36} className="stroke-[1.5]" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-white">Group Mentorship Unlocked!</h4>
                  <p className="text-sm text-gray-400">
                    Your CRL Rank (<strong className="text-white">#{jeeRank}</strong>) and Category details have been registered. You have been assigned to small student cohort groups.
                  </p>
                </div>

                <div className="bg-neutral-800 border border-white/5 rounded-2xl p-5 text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Assigned Community</span>
                    <span className="text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-md">Verified</span>
                  </div>
                  <div>
                    <h5 className="font-bold text-white">MMMUT 2026 Choice-Filling Group</h5>
                    <p className="text-xs text-gray-400 mt-1">Get branch guidance options, chat with peer applicants, and consult group seniors.</p>
                  </div>
                  
                  <a
                    href="https://chat.whatsapp.com/demo-mmmut-group-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/10"
                  >
                    <MessageSquare size={14} />
                    Join Official WhatsApp Group
                  </a>
                </div>

                <button 
                  onClick={handleModalClose}
                  className="text-xs text-gray-500 underline hover:text-white transition-colors"
                >
                  Close Window
                </button>
              </div>
            ) : (
              // ================= SUB-VIEW 3: 1:1 PLAN SUCCESS (SPECIFIC MENTOR + 1 FREE CALL + WHATSAPP) =================
              <div className="text-center space-y-6 py-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto">
                  <Sparkles size={32} className="stroke-[1.5]" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-white">1:1 Premium Mentorship Unlocked!</h4>
                  <p className="text-sm text-gray-400">
                    Your details are verified. You have been assigned an expert personal senior mentor from MMMUT!
                  </p>
                </div>

                {/* Assigned Mentor Contact Details */}
                <div className="bg-neutral-800 border border-white/5 rounded-2xl p-5 text-left space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Your Assigned Senior Mentor</span>
                    <span className="text-[10px] font-extrabold bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-md uppercase tracking-wider">
                      Premium 1:1
                    </span>
                  </div>

                  <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-xl p-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                      PS
                    </div>
                    <div>
                      <h5 className="font-bold text-white">Pranjal Singh</h5>
                      <p className="text-xs text-gray-400">B.Tech Computer Science (Senior) @ MMMUT</p>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-white/5 pt-4 text-xs text-gray-300">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Mentor Contact No:</span>
                      <strong className="text-white">+91 99999 88888</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Mentor E-mail ID:</span>
                      <strong className="text-white">pranjal.mmmut@gmail.com</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">1 Guidance Video Call:</span>
                      <strong className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">1 Free Available</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
                    <button 
                      onClick={() => alert('Launching Zoom/Meet Booking Scheduler for your free 1:1 counselling call...')}
                      className="flex items-center justify-center gap-1.5 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                    >
                      <Calendar size={13} />
                      Book Free Call
                    </button>
                    <a
                      href="https://chat.whatsapp.com/demo-premium-mmmut-group"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                    >
                      <MessageSquare size={13} />
                      Join Premium Chat
                    </a>
                  </div>
                </div>

                <button 
                  onClick={handleModalClose}
                  className="text-xs text-gray-500 underline hover:text-white transition-colors"
                >
                  Close Window
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
