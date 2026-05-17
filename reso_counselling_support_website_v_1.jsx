import { useState } from 'react';
import { Menu, X, Users, ShieldCheck, UserCheck } from 'lucide-react';

export default function ResoCounsellingSupport() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState('student');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const plans = [
    {
      title: 'Free Community',
      price: '₹0',
      features: [
        'Free Telegram Community',
        'Counselling Updates',
        'Basic Doubt Support',
      ],
    },
    {
      title: 'Group Mentorship',
      price: '₹200',
      features: [
        '2–5 Students Per Group',
        'Branch Guidance',
        'Choice Filling Support',
      ],
    },
    {
      title: '1:1 Mentorship',
      price: '₹250',
      features: [
        'Dedicated MMMUT Mentor',
        'One Free Call',
        'Personalized Guidance',
      ],
    },
  ];

  const faqs = [
    {
      q: 'Is the Telegram group free?',
      a: 'Yes, the Telegram community is completely free.',
    },
    {
      q: 'Is RESO officially affiliated with MMMUT?',
      a: 'No, this is a student-driven mentorship platform.',
    },
  ];

  return (
    <div
      className="min-h-screen bg-black text-white font-sans"
    >
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold">
            RESO <span className="text-white">Counselling Support</span>
          </h1>

          <div className="hidden md:flex items-center gap-6">
            <a href="#plans">Plans</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#faq">FAQ</a>

            

            <a
              href="https://t.me/yourtelegramgroup"
              target="_blank"
              className="bg-white text-black px-5 py-2 rounded-xl"
            >
              Join Telegram
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden px-6 pb-6 space-y-4 bg-[#050816] border-t border-white/10">
            <a href="#plans" className="block">
              Plans
            </a>
            <a href="#dashboard" className="block">
              Dashboard
            </a>
            <a href="#faq" className="block">
              FAQ
            </a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm text-gray-300 mb-6">
              Your MMMUT Counselling Partner
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Get Mentored by MMMUT Seniors
            </h1>

            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              RESO Counselling Support helps aspirants with counselling guidance,
              branch selection, hostel support, and mentorship.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-7 py-4 rounded-2xl font-semibold">
                Join Free Telegram
              </button>

              <button className="border border-white/20 px-7 py-4 rounded-2xl font-semibold">
                Book Mentorship
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop"
              alt="Campus"
              className="rounded-3xl border border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-24 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Mentorship Plans
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="bg-[#111111] border border-white/10 rounded-3xl p-8"
              >
                <h3 className="text-3xl font-bold mb-3">{plan.title}</h3>

                <div className="text-5xl font-black mb-8 text-white">
                  {plan.price}
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                      <p>{feature}</p>
                    </div>
                  ))}
                </div>

                <button className="w-full py-4 rounded-2xl font-semibold bg-white text-black">
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section id="dashboard" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {!isLoggedIn ? (
            <div className="bg-[#111111] border border-white/10 rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">
                Separate Login System
              </h2>

              <p className="text-gray-400 mb-10 text-lg">
                Login according to your role.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                <button
                  onClick={() => {
                    setUserRole('student');
                    setIsLoggedIn(true);
                  }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition"
                >
                  <UserCheck className="mx-auto mb-5 text-white" size={48} />
                  <h3 className="text-2xl font-bold">Student Login</h3>
                </button>

                <button
                  onClick={() => {
                    setUserRole('mentor');
                    setIsLoggedIn(true);
                  }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition"
                >
                  <Users className="mx-auto mb-5 text-white" size={48} />
                  <h3 className="text-2xl font-bold">Mentor Login</h3>
                </button>

                <button
                  onClick={() => {
                    setUserRole('admin');
                    setIsLoggedIn(true);
                  }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition"
                >
                  <ShieldCheck className="mx-auto mb-5 text-white" size={48} />
                  <h3 className="text-2xl font-bold">Admin Login</h3>
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-2xl p-5 mb-10">
                <div>
                  <h3 className="text-2xl font-bold capitalize">
                    {userRole} Dashboard
                  </h3>
                  <p className="text-gray-400">
                    Role-based secure dashboard access enabled.
                  </p>
                </div>

                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="border border-white/20 px-5 py-3 rounded-xl"
                >
                  Logout
                </button>
              </div>

              {userRole === 'student' && (
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-[#111111] border border-white/10 rounded-3xl p-8">
                    <h3 className="text-3xl font-bold mb-6">
                      Student Registration
                    </h3>

                    <div className="space-y-5">
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none"
                      />

                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 outline-none"
                      />

                      <button className="w-full py-4 rounded-2xl font-semibold bg-white text-black">
                        Register Now
                      </button>
                    </div>
                  </div>

                  <div className="bg-[#111111] border border-white/10 rounded-3xl p-8">
                    <h3 className="text-3xl font-bold mb-6">
                      Student Features
                    </h3>

                    <div className="space-y-4">
                      {[
                        'Track mentorship progress',
                        'Connect with mentors',
                        'Join Telegram support groups',
                      ].map((feature, index) => (
                        <div
                          key={index}
                          className="bg-white/5 rounded-2xl p-5 border border-white/10"
                        >
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {userRole === 'mentor' && (
                <div className="bg-[#111111] border border-white/10 rounded-3xl p-10">
                  <h3 className="text-4xl font-bold mb-8">
                    Mentor Dashboard
                  </h3>

                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      'Manage Assigned Students',
                      'Schedule Guidance Calls',
                      'Respond to Student Doubts',
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="bg-white/5 border border-white/10 rounded-2xl p-6"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {userRole === 'admin' && (
                <div className="bg-[#111111] border border-white/10 rounded-3xl p-10">
                  <h3 className="text-4xl font-bold mb-8">Admin Panel</h3>

                  <div className="grid md:grid-cols-4 gap-6">
                    {[
                      'Approve Registrations',
                      'Assign Mentors',
                      'Manage Payments',
                      'Analytics Dashboard',
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="bg-white/5 border border-white/10 rounded-2xl p-6"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">FAQs</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold mb-3">{faq.q}</h3>
                <p className="text-gray-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-2">
              RESO <span className="text-white">Counselling Support</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Your MMMUT Counselling Partner.
            </p>
          </div>

          <div className="text-gray-400 text-sm text-center md:text-right max-w-xl">
            RESO Counselling Support is a student-driven mentorship platform and is not officially affiliated with MMMUT.
          </div>
        </div>
      </footer>
    </div>
  );
}
