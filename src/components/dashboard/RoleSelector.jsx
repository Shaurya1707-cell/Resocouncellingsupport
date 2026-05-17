import { useState } from 'react';
import { UserCheck, Users, ShieldCheck, Mail, Lock, User, Key, BookOpen, Database } from 'lucide-react';
import { signInUser, signUpUser } from '../../utils/auth';
import { isSupabaseConfigured } from '../../config/supabase';

export default function RoleSelector({ onSelectRole }) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [userRole, setUserRole] = useState('student'); // 'student' | 'mentor' | 'admin'
  
  // Form input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [branch, setBranch] = useState('CSE');
  const [rollNo, setRollNo] = useState('');
  const [inviteKey, setInviteKey] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setBranch('CSE');
    setRollNo('');
    setInviteKey('');
  };

  const handleRoleChange = (role) => {
    setUserRole(role);
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    // Client-side validations
    if (userRole === 'admin' && authMode === 'signup') {
      if (inviteKey !== 'RESO2026') {
        setIsLoading(false);
        setErrorMessage('Invalid Admin Registration Invite Key. Contact superuser.');
        return;
      }
    }

    if (userRole === 'mentor' && authMode === 'signup') {
      if (!rollNo) {
        setIsLoading(false);
        setErrorMessage('Please enter your MMMUT Senior Roll Number.');
        return;
      }
    }

    // Prepare custom user metadata to store in database profile
    const metadata = {
      full_name: authMode === 'signup' ? name : (userRole === 'admin' ? 'RESO Administrator' : userRole === 'mentor' ? 'Senior Mentor' : 'RESO Aspirant'),
      role: userRole,
    };

    if (userRole === 'mentor') {
      metadata.branch = branch;
      metadata.roll_no = rollNo;
      if (authMode === 'signup') {
        metadata.approved = false;
      }
    }

    if (userRole === 'admin' && authMode === 'signup') {
      metadata.is_admin = true;
    }

    // Call dynamic Authentication helper
    const result = authMode === 'login' 
      ? await signInUser(email, password)
      : await signUpUser(email, password, metadata);

    setIsLoading(false);

    if (result.error) {
      setErrorMessage(result.error.message);
    } else {
      const userProfile = result.data.user;
      let userMeta = { ...userProfile?.user_metadata };

      // ================= PERSISTENT STORAGE SYNCHRONIZATION FLOW =================
      if (userRole === 'mentor') {
        if (authMode === 'signup') {
          // 1. Dispatch a new application request directly to the Admin Portal database pool
          const pendingApps = JSON.parse(localStorage.getItem('pending_mentor_apps') || '[]');
          const exists = pendingApps.some(app => app.email === email || app.rollNo === rollNo);
          
          if (!exists) {
            const newApp = {
              id: 'app-' + Date.now(),
              name,
              email,
              branch,
              rollNo,
              date: 'Just now'
            };
            pendingApps.push(newApp);
            localStorage.setItem('pending_mentor_apps', JSON.stringify(pendingApps));
          }
          
          // Force pending status immediately after registering
          userMeta.approved = false;
        }

        // 2. On sign in: check if the admin has already whitelisted/approved this mentor email
        const approvedEmails = JSON.parse(localStorage.getItem('approved_mentor_emails') || '[]');
        if (approvedEmails.includes(email)) {
          userMeta.approved = true;
        }
      }

      // CRITICAL GATEWAY BLOCK: If a mentor is not approved yet, block login session!
      if (userRole === 'mentor' && userMeta?.approved === false) {
        setErrorMessage(`⚠️ Access Gated: Your senior mentor registration is currently pending coordinator verification of B.Tech Roll No "${userMeta.roll_no || rollNo}". Access is blocked to prevent fake entries.`);
        return;
      }

      // Proceed with authorized login
      onSelectRole(userRole, { ...userProfile, user_metadata: userMeta });
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-neutral-900/60 border border-white/10 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden transition-all duration-500 min-h-[550px] flex flex-col justify-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="relative z-10 w-full text-left">
        {/* Header Branding */}
        <div className="text-center mb-8 space-y-2">
          <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">RESO Portal Access</h3>
          <p className="text-sm text-gray-400">
            Sign in or create your profile to connect with senior mentors and branch checklists.
          </p>
        </div>

        {/* Fallback Live Mode Warning Card */}
        {!isSupabaseConfigured && (
          <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl p-3.5 mb-6 text-xs flex items-start gap-2.5 leading-relaxed">
            <Database size={18} className="shrink-0 text-amber-400 stroke-[2] mt-0.5" />
            <div>
              <span className="font-bold">Offline Demo Mode:</span> Supabase variables are missing. Click submit to sign in/up with mock profiles instantly!
            </div>
          </div>
        )}

        {/* 1. Auth Mode Switcher: Sign In vs Register */}
        <div className="bg-black/50 border border-white/10 rounded-2xl p-1.5 flex mb-6 relative">
          <button
            type="button"
            onClick={() => { setAuthMode('login'); setErrorMessage(''); }}
            className={`flex-1 text-center py-3 rounded-xl text-sm font-bold transition-all duration-300 relative z-10 ${
              authMode === 'login' ? 'text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setAuthMode('signup'); setErrorMessage(''); }}
            className={`flex-1 text-center py-3 rounded-xl text-sm font-bold transition-all duration-300 relative z-10 ${
              authMode === 'signup' ? 'text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            Register Account
          </button>

          {/* Sliding Mode Pill */}
          <div 
            className={`absolute top-1.5 bottom-1.5 left-1.5 right-1/2 bg-white rounded-xl transition-all duration-300 ease-out-back ${
              authMode === 'signup' ? 'translate-x-full' : ''
            }`}
          ></div>
        </div>

        {/* 2. Role Segment Selector: Student vs Mentor */}
        {userRole !== 'admin' ? (
          <div className="space-y-2 mb-8">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Identify your portal role</label>
            <div className="bg-black/50 border border-white/10 rounded-2xl p-1.5 flex relative">
              <button
                type="button"
                onClick={() => handleRoleChange('student')}
                className={`flex-1 py-3 text-center text-sm font-bold rounded-xl transition-all duration-300 relative z-10 ${
                  userRole === 'student' ? 'text-black font-extrabold' : 'text-gray-400 hover:text-white'
                }`}
              >
                👨‍🎓 I am a Student
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange('mentor')}
                className={`flex-1 py-3 text-center text-sm font-bold rounded-xl transition-all duration-300 relative z-10 ${
                  userRole === 'mentor' ? 'text-black font-extrabold' : 'text-gray-400 hover:text-white'
                }`}
              >
                👨‍🏫 I am a Mentor
              </button>

              {/* Sliding Role Pill */}
              <div 
                className={`absolute top-1.5 bottom-1.5 left-1.5 right-1/2 bg-white rounded-xl transition-all duration-300 ease-out-back ${
                  userRole === 'mentor' ? 'translate-x-full' : ''
                }`}
              ></div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between mb-8 bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-amber-400 stroke-[1.5]" size={28} />
              <div>
                <h4 className="text-sm font-bold text-white">Admin Portal Enabled</h4>
                <p className="text-[11px] text-gray-400">Strict credential verification active</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleRoleChange('student')}
              className="text-[11px] font-bold text-amber-400 hover:underline"
            >
              Exit Admin Portal
            </button>
          </div>
        )}

        {/* 3. Credentials Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Conditional Input: Full Name (Only on Sign Up) */}
          {authMode === 'signup' && (
            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
                />
              </div>
            </div>
          )}

          {/* General Input: Email */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">
              {userRole === 'mentor' && authMode === 'login' ? 'Mentor Email / ID' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
              />
            </div>
          </div>

          {/* Custom Input: Mentor Roll No & Branch (Only on Mentor Sign Up) */}
          {userRole === 'mentor' && authMode === 'signup' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">MMMUT Branch</label>
                <div className="relative">
                  <BookOpen size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <select
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full bg-neutral-900 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm appearance-none cursor-pointer"
                  >
                    <option value="CSE" className="bg-neutral-900 text-white">CSE</option>
                    <option value="ECE" className="bg-neutral-900 text-white">ECE</option>
                    <option value="IT" className="bg-neutral-900 text-white">IT</option>
                    <option value="EE" className="bg-neutral-900 text-white">EE</option>
                    <option value="ME" className="bg-neutral-900 text-white">ME</option>
                    <option value="CE" className="bg-neutral-900 text-white">CE</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Roll Number</label>
                <input
                  type="text"
                  required
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  placeholder="e.g. 2022021001"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
                />
              </div>
            </div>
          )}

          {/* Custom Input: Admin Registration Secret Invite Key (Only on Admin Sign Up) */}
          {userRole === 'admin' && authMode === 'signup' && (
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Invite Code</label>
                <span className="text-[10px] text-amber-400 font-semibold bg-amber-500/10 px-2 py-0.5 rounded-md">Required</span>
              </div>
              <div className="relative">
                <Key size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="password"
                  required
                  value={inviteKey}
                  onChange={(e) => setInviteKey(e.target.value)}
                  placeholder="Enter Admin Invite Key (try RESO2026)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
                />
              </div>
            </div>
          )}

          {/* General Input: Password */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Secure Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-5 py-4 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-sm"
              />
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl p-3.5 text-xs font-semibold leading-relaxed">
              ⚠️ {errorMessage}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 mt-4 rounded-2xl font-bold bg-white text-black hover:bg-indigo-500 hover:text-white transition-all duration-300 active:scale-95 shadow-md flex items-center justify-center gap-2 ${
              isLoading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                Verifying Portal Access...
              </>
            ) : (
              authMode === 'login' 
                ? `Access ${userRole === 'admin' ? 'Admin' : userRole === 'mentor' ? 'Mentor' : 'Student'} Panel`
                : `Register as ${userRole === 'admin' ? 'Admin' : userRole === 'mentor' ? 'Senior Mentor' : 'Aspirant'}`
            )}
          </button>
        </form>

        {/* 4. Subtle Admin Console Access Link */}
        {userRole !== 'admin' && (
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              className="text-xs text-gray-500 hover:text-white underline transition-colors"
            >
              Are you a portal Administrator? Log in here
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
