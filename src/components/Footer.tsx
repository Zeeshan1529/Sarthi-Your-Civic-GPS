'use client';

import { useApp } from '@/context/AppContext';
import { ShieldAlert, PhoneCall } from 'lucide-react';

export default function Footer() {
  const { language } = useApp();

  return (
    <footer className="mt-auto border-t border-white/5 bg-brand-dark/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left Column: Disclaimer */}
          <div className="p-4 rounded-xl border border-yellow-500/10 bg-yellow-500/5 glass-panel-light flex items-start space-x-3">
            <ShieldAlert className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-brand-gold uppercase tracking-wider mb-1">
                {language === 'hi' ? 'महत्वपूर्ण अस्वीकरण' : 'Important Disclaimer'}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                {language === 'hi'
                  ? 'सारथी (Sarthi) एक स्वतंत्र मार्गदर्शिका है। यह किसी भी सरकारी संगठन या आधिकारिक निकाय (जैसे UIDAI, आयकर विभाग, या विदेश मंत्रालय) से संबद्ध या संबद्ध नहीं है। सरकारी प्रक्रियाएं, शुल्क और नियम तेजी से बदल सकते हैं। संदेह के मामले में, हमेशा आधिकारिक पोर्टलों पर दिए गए निर्देशों को दोबारा सत्यापित करें।'
                  : 'Sarthi is an independent guidance app. It is not affiliated, associated, or officially connected with any government organization or official body (such as UIDAI, Income Tax Dept, or MEA). Government processes, fees, and requirements are subject to change without notice. In case of doubt, always double-check against official state portals.'}
              </p>
            </div>
          </div>

          {/* Right Column: Helplines */}
          <div className="p-4 rounded-xl border border-brand-secondary/10 bg-brand-secondary/5 glass-panel-light flex items-start space-x-3">
            <PhoneCall className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-brand-secondary uppercase tracking-wider mb-2">
                {language === 'hi' ? 'आधिकारिक सरकारी हेल्पलाइन नंबर' : 'Official Govt Helplines'}
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-400">
                <li>
                  <strong className="text-gray-300">Aadhaar (UIDAI):</strong> 1947
                </li>
                <li>
                  <strong className="text-gray-300">Passport Seva:</strong> 1800-258-1800
                </li>
                <li>
                  <strong className="text-gray-300">Income Tax (PAN):</strong> 1800-180-1961
                </li>
                <li>
                  <strong className="text-gray-300">Voter Helpline:</strong> 1950
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Sarthi. Built with privacy-first, local-only storage.
          </p>
          <p className="mt-2 sm:mt-0">
            {language === 'hi' ? 'नागरिक अधिकार मार्गदर्शिका' : 'Empowering Digital India'}
          </p>
        </div>
      </div>
    </footer>
  );
}
