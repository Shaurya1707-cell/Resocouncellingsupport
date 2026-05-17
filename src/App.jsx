import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Plans from './components/Plans';
import Dashboard from './components/Dashboard';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import RoleSelector from './components/dashboard/RoleSelector';
import { signOutUser } from './utils/auth';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('student');
  const [currentUser, setCurrentUser] = useState(null);
  
  // Track active plan (null | 'free' | 'group' | 'one-to-one')
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Sync plan state whenever the authenticated user profile changes
  useEffect(() => {
    if (currentUser) {
      const plan = currentUser.user_metadata?.selected_plan || null;
      setSelectedPlan(plan);
    } else {
      setSelectedPlan(null);
    }
  }, [currentUser]);

  const handleLoginSuccess = (role, user) => {
    setUserRole(role);
    setCurrentUser(user);
    setIsLoggedIn(true);
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    await signOutUser();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setSelectedPlan(null);
  };

  const handlePlanUnlocked = (planId) => {
    setSelectedPlan(planId);
    
    // Proactively update local user metadata state
    if (currentUser) {
      const updatedUser = {
        ...currentUser,
        user_metadata: {
          ...currentUser.user_metadata,
          selected_plan: planId
        }
      };
      setCurrentUser(updatedUser);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {!isLoggedIn ? (
        // ================= FLOW 1: LOCKING ACCESS - FULL SCREEN GATEKEEPER PORTAL =================
        <div className="min-h-screen flex items-center justify-center bg-black px-6 py-12 relative">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-950/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-950/20 rounded-full blur-[100px] pointer-events-none -z-10"></div>
          
          <div className="w-full max-w-xl">
            <RoleSelector onSelectRole={handleLoginSuccess} />
          </div>
        </div>
      ) : userRole === 'student' ? (
        // ================= FLOW 2: STUDENT PORTAL (FULL LANDING PAGE & ECOSYSTEM) =================
        <div className="animate-fadeIn">
          <Navbar onLogout={handleLogout} />
          <Hero />
          
          {/* Plans receive user props and a callback when a plan is unlocked */}
          <Plans user={currentUser} onPlanUnlocked={handlePlanUnlocked} />
          
          {/* Dashboard mounts active panel directly */}
          <Dashboard 
            isLoggedIn={isLoggedIn}
            userRole={userRole}
            currentUser={currentUser}
            selectedPlan={selectedPlan}
            onLogout={handleLogout}
          />
          
          <FAQ />
          <Footer />
        </div>
      ) : (
        // ================= FLOW 3: DEDICATED FULL-SCREEN WORKSPACE FOR MENTORS & ADMINS =================
        <div className="min-h-screen bg-gradient-to-b from-neutral-950 to-black p-4 md:p-8 flex flex-col justify-center animate-fadeIn">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-950/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-950/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
          
          <div className="w-full max-w-6xl mx-auto">
            {/* Direct mounting of full screen console */}
            <Dashboard 
              isLoggedIn={isLoggedIn}
              userRole={userRole}
              currentUser={currentUser}
              selectedPlan={selectedPlan}
              onLogout={handleLogout}
            />
          </div>
        </div>
      )}
    </div>
  );
}
