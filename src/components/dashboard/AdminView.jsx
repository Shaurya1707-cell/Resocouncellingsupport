import { useState, useEffect } from 'react';
import { 
  Shield, CheckCircle2, XCircle, Users, Award, Database, 
  Sparkles, CheckCircle, Trash2, ArrowUpRight, TrendingUp 
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../config/supabase';

export default function AdminView() {
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' | 'verified' | 'pairings' | 'payments'
  const [successToast, setSuccessToast] = useState('');

  // ================= DYNAMIC SYNC: READ PENDING APPLICANTS FROM LOCALSTORAGE =================
  const [pendingMentors, setPendingMentors] = useState(() => {
    const saved = localStorage.getItem('pending_mentor_apps');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse pending applications', e);
      }
    }
    // Default seed applicants if empty
    return [
      { id: 1, name: 'Siddharth Roy', email: 'siddharth@gmail.com', branch: 'CSE', rollNo: '2022021045', date: 'Yesterday' },
      { id: 2, name: 'Riya Sen', email: 'riya.sen@gmail.com', branch: 'ECE', rollNo: '2022031089', date: '3 hours ago' }
    ];
  });

  // ================= DYNAMIC SYNC: READ ACTIVE VERIFIED ROSTER =================
  const [approvedMentors, setApprovedMentors] = useState(() => {
    const saved = localStorage.getItem('approved_mentor_roster');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse approved roster', e);
      }
    }
    // Default verified mentors
    return [
      { id: 101, name: 'Pranjal Singh', email: 'pranjal@gmail.com', branch: 'CSE', rollNo: '2021021004', rating: '4.9 ★' },
      { id: 102, name: 'Mayank Maurya', email: 'mayank.m@gmail.com', branch: 'IT', rollNo: '2021031012', rating: '5.0 ★' }
    ];
  });

  // Keep localStorage in sync when states change
  useEffect(() => {
    localStorage.setItem('pending_mentor_apps', JSON.stringify(pendingMentors));
  }, [pendingMentors]);

  useEffect(() => {
    localStorage.setItem('approved_mentor_roster', JSON.stringify(approvedMentors));
  }, [approvedMentors]);

  // ================= MOCK METRICS FOR COUNSELLING PLANS =================
  const planConversions = [
    { planName: 'Free Community Plan', count: 184, growth: '+22% this week', color: 'text-indigo-400 bg-indigo-500/10' },
    { planName: 'Group Mentorship (₹200)', count: 42, growth: '+15% this week', color: 'text-blue-400 bg-blue-500/10' },
    { planName: '1:1 Mentorship (₹250)', count: 29, growth: '+31% this week', color: 'text-amber-400 bg-amber-500/10' }
  ];

  // Handler: Approve Mentor Application & Launch Email Client
  const handleApproveMentor = async (mentor) => {
    setSuccessToast('');

    // 1. Add email to the authenticated whitelist in localStorage
    const approvedEmails = JSON.parse(localStorage.getItem('approved_mentor_emails') || '[]');
    if (!approvedEmails.includes(mentor.email)) {
      approvedEmails.push(mentor.email);
      localStorage.setItem('approved_mentor_emails', JSON.stringify(approvedEmails));
    }

    // 2. Remove from pending and move to active list
    setPendingMentors(prev => prev.filter(m => m.id !== mentor.id));
    setApprovedMentors(prev => [
      ...prev,
      {
        id: mentor.id || Date.now(),
        name: mentor.name,
        email: mentor.email,
        branch: mentor.branch,
        rollNo: mentor.rollNo,
        rating: 'Newly Joined'
      }
    ]);

    setSuccessToast(`Authorized! Senior Mentor "${mentor.name}" approved. Opening pre-composed confirmation email...`);

    // ================= EMAIL CONFIRMATION DISPATCH (mailto LINK) =================
    // Safely encode subject and email content
    const subject = encodeURIComponent("RESO Counselling Support: Senior Mentor Application Approved!");
    const body = encodeURIComponent(
      `Hello ${mentor.name},\n\n` +
      `Congratulations! Your senior peer-mentor application at RESO Counselling Support for B.Tech Roll No ${mentor.rollNo} has been verified and approved by the coordinator team.\n\n` +
      `Your account is now activated. You can log in using your registered credentials to access your senior workspace, evaluate student drafts, and resolve aspirant doubts.\n\n` +
      `Portal Link: http://localhost:5173/\n\n` +
      `Thank you for helping B.Tech aspirants transition smoothly to MMMUT!\n\n` +
      `Best regards,\n` +
      `RESO Coordinator Team`
    );

    // Trigger pre-composed email prompt in a new window/tab
    setTimeout(() => {
      window.open(`mailto:${mentor.email}?subject=${subject}&body=${body}`, '_blank');
    }, 1200);

    setTimeout(() => setSuccessToast(''), 6000);
  };

  // Handler: Decline Mentor Application (Fake credentials)
  const handleDeclineMentor = (mentorId, mentorName) => {
    setPendingMentors(prev => prev.filter(m => m.id !== mentorId));
    setSuccessToast(`Fake Entry Declined: Application from "${mentorName}" has been safely deleted and blocked from registration.`);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  return (
    <div className="bg-neutral-900/60 border border-white/10 rounded-3xl p-8 md:p-12 text-left space-y-10 min-h-[600px] relative overflow-hidden transition-all duration-500">
      
      {/* Decorative glow */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-3.5 rounded-2xl">
            <Shield size={32} className="stroke-[1.5]" />
          </div>
          <div>
            <h4 className="text-3xl font-extrabold text-white tracking-tight">Admin Coordinator Workspace</h4>
            <p className="text-gray-400 text-sm mt-1">
              Global B.Tech counseling controller. Approve mentor applications, oversee matching conversions, and moderate fake roll numbers.
            </p>
          </div>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl px-4 py-2.5 self-start md:self-auto flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest">Superuser coordinator active</span>
        </div>
      </div>

      {/* ================= SUCCESS ALERTS TOASTS ================= */}
      {successToast && (
        <div className="bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-2xl p-4 text-xs font-semibold leading-relaxed animate-fadeIn flex items-center gap-3 relative z-10">
          <CheckCircle className="shrink-0 text-emerald-400 stroke-[2.5]" size={20} />
          <div>{successToast}</div>
        </div>
      )}

      {/* ================= OPERATIONAL ACTION TABS ================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {/* Tab 1: Pending Queue */}
        <button
          onClick={() => setActiveTab('pending')}
          className={`text-left bg-black/40 border rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#111111]/80 hover:shadow-md cursor-pointer ${
            activeTab === 'pending' ? 'border-amber-500 bg-amber-950/20 text-white' : 'border-white/5 hover:border-white/20'
          }`}
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-extrabold tracking-wider bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-md uppercase">
              {pendingMentors.length} Pending
            </span>
          </div>
          <h5 className="text-base font-bold text-white mb-1.5">Verify Mentors</h5>
          <p className="text-gray-400 text-xs leading-relaxed">Review MMMUT roll numbers and branches.</p>
        </button>

        {/* Tab 2: Verified Mentors */}
        <button
          onClick={() => setActiveTab('verified')}
          className={`text-left bg-black/40 border rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#111111]/80 hover:shadow-md cursor-pointer ${
            activeTab === 'verified' ? 'border-amber-500 bg-amber-950/20 text-white' : 'border-white/5 hover:border-white/20'
          }`}
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-extrabold tracking-wider bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-md uppercase">
              {approvedMentors.length} Verified
            </span>
          </div>
          <h5 className="text-base font-bold text-white mb-1.5">Active Seniors</h5>
          <p className="text-gray-400 text-xs leading-relaxed">Manage authorized peer mentors roster.</p>
        </button>

        {/* Tab 3: Match Matrix */}
        <button
          onClick={() => setActiveTab('pairings')}
          className={`text-left bg-black/40 border rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#111111]/80 hover:shadow-md cursor-pointer ${
            activeTab === 'pairings' ? 'border-amber-500 bg-amber-950/20 text-white' : 'border-white/5 hover:border-white/20'
          }`}
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-extrabold tracking-wider bg-indigo-500/10 text-indigo-400 px-2.5 py-1 rounded-md uppercase">
              96% Match
            </span>
          </div>
          <h5 className="text-base font-bold text-white mb-1.5">Assign Matrix</h5>
          <p className="text-gray-400 text-xs leading-relaxed">Check matched student pairing ratios.</p>
        </button>

        {/* Tab 4: Revenue Analytics */}
        <button
          onClick={() => setActiveTab('payments')}
          className={`text-left bg-black/40 border rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1 hover:bg-[#111111]/80 hover:shadow-md cursor-pointer ${
            activeTab === 'payments' ? 'border-amber-500 bg-amber-950/20 text-white' : 'border-white/5 hover:border-white/20'
          }`}
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-extrabold tracking-wider bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-md uppercase">
              Settled
            </span>
          </div>
          <h5 className="text-base font-bold text-white mb-1.5">Conversions Vault</h5>
          <p className="text-gray-400 text-xs leading-relaxed">Review incoming premium locked accounts.</p>
        </button>
      </div>

      {/* ================= STAGE 3: INTERACTIVE OPERATIONS PANELS ================= */}
      <div className="bg-black/40 border border-white/5 rounded-3xl p-6 md:p-8 relative z-10 min-h-[300px]">
        
        {/* ================= TAB 1: PENDING MENTOR REVIEW QUEUE ================= */}
        {activeTab === 'pending' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h5 className="text-xl font-bold text-white flex items-center gap-2">
                <Users size={20} className="text-amber-400" />
                Pending Senior Mentor Applications
              </h5>
              <span className="text-xs text-gray-400">Total in queue: {pendingMentors.length}</span>
            </div>

            {pendingMentors.length === 0 ? (
              <div className="bg-white/5 border border-white/5 rounded-2xl py-12 text-center text-gray-500 space-y-2">
                <div className="text-4xl text-amber-400">✓</div>
                <h6 className="font-bold text-white">All clear!</h6>
                <p className="text-xs">No pending mentor roll numbers awaiting review.</p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-white/5 rounded-2xl">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-xs font-bold uppercase tracking-wider text-gray-400">
                      <th className="p-4 pl-6">Applicant Name</th>
                      <th className="p-4">Roll Number (MMMUT)</th>
                      <th className="p-4">Expert Branch</th>
                      <th className="p-4">Contact Email</th>
                      <th className="p-4 pr-6 text-right">Approval Commands</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                    {pendingMentors.map((mentor) => (
                      <tr key={mentor.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 pl-6">
                          <span className="font-bold text-white block">{mentor.name}</span>
                          <span className="text-[10px] text-gray-500">{mentor.date}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/5 px-2.5 py-1 rounded-md border border-amber-500/10">
                            {mentor.rollNo}
                          </span>
                        </td>
                        <td className="p-4">{mentor.branch}</td>
                        <td className="p-4 text-xs text-gray-400">{mentor.email}</td>
                        <td className="p-4 pr-6 text-right">
                          <div className="inline-flex gap-2">
                            <button
                              onClick={() => handleApproveMentor(mentor)}
                              className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-lg text-xs transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                            >
                              Approve & Compose Mail
                            </button>
                            <button
                              onClick={() => handleDeclineMentor(mentor.id, mentor.name)}
                              className="px-3.5 py-1.5 bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-500/30 text-xs font-bold text-gray-300 hover:text-rose-400 rounded-lg transition-all cursor-pointer"
                            >
                              Reject Entry
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: ACTIVE VERIFIED MENTORS ROSTER ================= */}
        {activeTab === 'verified' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h5 className="text-xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 size={20} className="text-emerald-400" />
                Active Verified Senior Mentors
              </h5>
              <span className="text-xs text-gray-400">Total authorized B.Tech seniors: {approvedMentors.length}</span>
            </div>

            <div className="overflow-x-auto border border-white/5 rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-xs font-bold uppercase tracking-wider text-gray-400">
                    <th className="p-4 pl-6">Mentor Name</th>
                    <th className="p-4">MMMUT B.Tech Roll No</th>
                    <th className="p-4">Branch</th>
                    <th className="p-4">Contact E-mail</th>
                    <th className="p-4 pr-6 text-right">Activity Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                  {approvedMentors.map((mentor) => (
                    <tr key={mentor.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 pl-6 font-bold text-white">{mentor.name}</td>
                      <td className="p-4 font-mono text-xs">{mentor.rollNo}</td>
                      <td className="p-4">
                        <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 px-2.5 py-0.5 rounded-md text-xs font-bold">
                          {mentor.branch}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-gray-400">{mentor.email}</td>
                      <td className="p-4 pr-6 text-right">
                        <span className="text-[10px] font-extrabold uppercase bg-emerald-500/25 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/30">
                          Active {mentor.rating}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 3: MOCK PAIRING MATRIX ================= */}
        {activeTab === 'pairings' && (
          <div className="space-y-6 animate-fadeIn text-center py-10 max-w-md mx-auto">
            <Sparkles className="mx-auto text-indigo-400" size={36} />
            <div className="space-y-2">
              <h5 className="text-xl font-bold text-white">Match Matrix Active</h5>
              <p className="text-xs text-gray-400 leading-relaxed">
                Our matching algorithm analyzes CRL Ranks, Categories, and Branch preferences to pair verified students with seniors in their first-preference branch.
              </p>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-2xl p-5 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Total matched students:</span>
                <strong className="text-white">71 aspirants</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Average matching speed:</span>
                <strong className="text-indigo-400">&lt; 4 hours</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Successful pairings ratio:</span>
                <strong className="text-emerald-400">96.4% success</strong>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: MOCK PLAN CONVERSIONS & VAULT ================= */}
        {activeTab === 'payments' && (
          <div className="space-y-6 animate-fadeIn">
            <h5 className="text-xl font-bold text-white flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-400" />
              Admissions Conversions Vault
            </h5>

            <div className="grid md:grid-cols-3 gap-6">
              {planConversions.map((conv, idx) => (
                <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-6 space-y-4">
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md ${conv.color}`}>
                    {conv.planName}
                  </span>
                  <div>
                    <h6 className="text-3xl font-black text-white">{conv.count}</h6>
                    <p className="text-[10px] text-gray-400 mt-1">Total registrations</p>
                  </div>
                  <div className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded-md inline-block">
                    {conv.growth}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
