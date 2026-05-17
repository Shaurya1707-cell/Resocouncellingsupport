import { useState } from 'react';
import { Menu, X, LogOut } from 'lucide-react';
import { TELEGRAM_CONFIG } from '../config/telegram';

export default function Navbar({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="text-xl md:text-2xl font-bold tracking-tight text-white">
            RESO <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent font-extrabold group-hover:from-indigo-400 group-hover:to-blue-500 transition-all duration-300">Counselling Support</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#plans" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">
            Plans
          </a>
          <a href="#dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">
            Dashboard
          </a>
          <a href="#faq" className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full">
            FAQ
          </a>

          <a
            href={TELEGRAM_CONFIG.groupLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-black text-sm font-semibold px-5 py-2 rounded-xl hover:bg-indigo-500 hover:text-white hover:scale-105 shadow-lg active:scale-95 transition-all duration-300"
          >
            Join Telegram
          </a>

          {/* Nav Bar Logout Toggle */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="p-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/20 active:scale-95 transition-all"
              title="Logout Account"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div 
        className={`absolute top-full left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-white/10 transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-[300px] opacity-100 py-6' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col px-6 space-y-4">
          <a 
            href="#plans" 
            className="text-base font-medium text-gray-300 hover:text-white transition-colors py-2"
            onClick={() => setMenuOpen(false)}
          >
            Plans
          </a>
          <a 
            href="#dashboard" 
            className="text-base font-medium text-gray-300 hover:text-white transition-colors py-2"
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </a>
          <a 
            href="#faq" 
            className="text-base font-medium text-gray-300 hover:text-white transition-colors py-2"
            onClick={() => setMenuOpen(false)}
          >
            FAQ
          </a>
          
          <div className="flex gap-3">
            <a
              href={TELEGRAM_CONFIG.groupLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center bg-white text-black font-semibold py-3 rounded-xl hover:bg-indigo-500 hover:text-white transition-all"
              onClick={() => setMenuOpen(false)}
            >
              Join Telegram
            </a>
            {onLogout && (
              <button
                onClick={() => { onLogout(); setMenuOpen(false); }}
                className="px-4 py-3 rounded-xl border border-white/15 text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-all"
              >
                <LogOut size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
