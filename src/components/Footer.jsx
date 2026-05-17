import { TELEGRAM_CONFIG } from '../config/telegram';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-black py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8 items-center text-left">
        {/* Left Side Brand Info */}
        <div className="space-y-3">
          <h3 className="text-2xl font-bold text-white tracking-tight">
            RESO <span className="text-gray-400">Counselling Support</span>
          </h3>
          <p className="text-gray-400 text-sm">
            Your Dedicated MMMUT Counselling Partner.
          </p>
          <div className="text-xs text-gray-500">
            © {currentYear} RESO. All rights reserved.
          </div>
        </div>

        {/* Center Quick Link / Social */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <a
            href={TELEGRAM_CONFIG.groupLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-all bg-white/5 border border-white/10 px-4 py-2 rounded-xl"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
            Join Official Telegram Group
          </a>
        </div>

        {/* Right Side Affiliation Disclaimer */}
        <div className="text-gray-500 text-xs text-center md:text-right max-w-md leading-relaxed border-t border-white/5 md:border-t-0 pt-6 md:pt-0">
          <strong>Important Disclaimer:</strong> RESO Counselling Support is a fully student-run peer mentorship initiative created by seniors and alumni of MMMUT. This platform is independent and is not officially endorsed by, affiliated with, or related to the Madan Mohan Malaviya University of Technology.
        </div>
      </div>
    </footer>
  );
}
