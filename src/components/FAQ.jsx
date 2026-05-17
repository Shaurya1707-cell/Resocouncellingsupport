import { useState } from 'react';

export default function FAQ() {
  const faqs = [
    {
      q: 'Is the Telegram group free?',
      a: 'Yes! Our general counselling support Telegram community is 100% free and open for all aspirants. You can join directly from the navigation links to start networking with peers and seniors.',
    },
    {
      q: 'Is RESO officially affiliated with MMMUT?',
      a: 'No, RESO Counselling Support is a completely independent, student-driven mentorship network run by senior students and alumni from MMMUT. We are not officially affiliated with Madan Mohan Malaviya University of Technology.',
    },
    {
      q: 'How does the 1:1 Mentorship program work?',
      a: 'Once you select a paid plan and register, we analyze your JEE rank and preferences to match you with a senior from your preferred branch. You get direct chat access, scheduled guidance calls, and support with choice-filling forms.',
    },
    {
      q: 'What is Choice-Filling Support?',
      a: 'Choice filling is a critical step in MMMUT counselling. Based on your JEE percentile, branch interests, and seat matrices, our seniors compile a customized order list for you to enter, maximizing your chances of getting the best seat.',
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6 bg-white/5 relative">
      {/* Subtle backdrop glow */}
      <div className="absolute top-1/2 left-10 w-[300px] h-[300px] bg-blue-900/5 rounded-full blur-[90px] pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Frequently Asked <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-gray-400 text-base max-w-lg mx-auto">
            Find answers to common questions about our mentorship program, affiliation, and communities.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="bg-neutral-900/50 border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:border-white/15"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left p-6 md:p-8 outline-none"
                >
                  <h4 className="text-lg md:text-xl font-bold text-white pr-4">
                    {faq.q}
                  </h4>
                  <span className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white text-lg font-bold transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-indigo-500/20 text-indigo-400' : ''
                  }`}>
                    ↓
                  </span>
                </button>

                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-96 opacity-100 border-t border-white/5 bg-white/[0.01]' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="p-6 md:p-8 text-gray-400 text-sm md:text-base leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
