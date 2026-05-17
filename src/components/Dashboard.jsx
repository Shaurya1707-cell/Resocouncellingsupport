import StudentView from './dashboard/StudentView';
import MentorView from './dashboard/MentorView';
import AdminView from './dashboard/AdminView';

export default function Dashboard({ userRole, currentUser, selectedPlan, onLogout }) {
  const userDisplayName = currentUser?.user_metadata?.full_name || currentUser?.email || 'User';

  return (
    <section id="dashboard" className="py-24 px-6 relative bg-gradient-to-t from-black to-neutral-950">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-8 animate-fadeIn">
          {/* Active Workspace Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-900/60 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
            <div className="text-left">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h3 className="text-2xl font-bold text-white capitalize">
                  {userRole} Workspace
                </h3>
                <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                  userRole === 'student' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' :
                  userRole === 'mentor' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                  'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                }`}>
                  {userRole}
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Welcome back, <strong className="text-white font-semibold">{userDisplayName}</strong>! Secure database session active.
              </p>
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                className="self-start sm:self-auto border border-white/20 px-6 py-2.5 rounded-xl text-xs font-bold text-gray-300 hover:bg-white hover:text-black hover:border-white transition-all duration-300 active:scale-95"
              >
                Logout Account
              </button>
            )}
          </div>

          {/* Mounted Workspaces */}
          <div className="transition-all duration-300">
            {userRole === 'student' && <StudentView user={currentUser} selectedPlan={selectedPlan} />}
            {userRole === 'mentor' && <MentorView />}
            {userRole === 'admin' && <AdminView />}
          </div>
        </div>
      </div>
    </section>
  );
}
