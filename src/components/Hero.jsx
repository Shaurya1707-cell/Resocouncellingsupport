import { TELEGRAM_CONFIG } from '../config/telegram';

export default function Hero() {
  return (
    <section className="relative pt-36 pb-24 px-6 overflow-hidden">
      {/* Background Decorative Mesh Gradients for Premium Look */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left Column Content */}
        <div className="space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-300 tracking-wide backdrop-blur-md shadow-inner">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
            Your MMMUT Counselling Partner
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6">
            Get Mentored by{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              MMMUT Seniors
            </span>
          </h1>

          <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
            RESO Counselling Support helps aspirants with expert counselling guidance,
            branch selection, hostel support, and dedicated 1:1 mentorship throughout the admissions process.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href={TELEGRAM_CONFIG.groupLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-indigo-500 hover:text-white hover:-translate-y-1 shadow-lg shadow-white/5 active:scale-95 transition-all duration-300"
            >
              Join Free Telegram
            </a>

            <a
              href="#plans"
              className="inline-flex items-center justify-center border border-white/20 px-8 py-4 rounded-2xl font-bold hover:bg-white/5 hover:border-white/40 hover:-translate-y-1 active:scale-95 transition-all duration-300"
            >
              Book Mentorship
            </a>
          </div>
        </div>

        {/* Right Column Image */}
        <div className="relative group">
          {/* Glassmorphic border container */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl bg-black">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop"
              alt="MMMUT Campus Life"
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
