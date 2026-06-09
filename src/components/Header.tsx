'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Compass, Globe } from 'lucide-react';

export default function Header() {
  const { language, setLanguage } = useApp();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center shadow-glass-glow group-hover:shadow-neon-primary transition-all duration-300">
            <Compass className="w-5.5 h-5.5 text-white group-hover:rotate-45 transition-transform duration-500 ease-out" />
          </div>
          <div>
            <span className="font-outfit font-extrabold text-2xl bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent group-hover:from-brand-secondary group-hover:to-brand-primary transition-all duration-300">
              SARTHI
            </span>
            <span className="block text-[10px] font-medium tracking-widest text-brand-secondary uppercase -mt-1 font-outfit">
              {language === 'hi' ? 'आपका नागरिक जीपीएस' : 'Your Civic GPS'}
            </span>
          </div>
        </Link>

        {/* Action Controls */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 text-xs font-semibold hover:border-brand-primary/30 hover:bg-brand-primary/10 transition-all duration-200 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-brand-secondary" />
            <span>{language === 'en' ? 'हिंदी (IN)' : 'English (US)'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
