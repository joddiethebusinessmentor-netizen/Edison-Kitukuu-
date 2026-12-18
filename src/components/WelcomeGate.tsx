import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Globe2, User } from 'lucide-react';
import { COUNTRIES, getLangForCountry, TRANSLATIONS } from '../utils/i18n';

interface WelcomeGateProps {
  initialName?: string;
  initialCountry?: string;
  onEnter: (name: string, country: string) => void;
}

export const WelcomeGate: React.FC<WelcomeGateProps> = ({
  initialName = '',
  initialCountry = '',
  onEnter,
}) => {
  const [country, setCountry] = useState<string>(initialCountry);
  const [name, setName] = useState<string>(initialName);
  const [error, setError] = useState<string>('');

  const activeLang = country ? getLangForCountry(country) : 'sw';
  const t = TRANSLATIONS[activeLang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!country) {
      setError(t.errMissingCountry);
      return;
    }
    const trimmed = name.trim();
    if (!trimmed) {
      setError(t.errMissingName);
      return;
    }
    onEnter(trimmed, country);
  };

  return (
    <div
      dir={t.dir}
      className="min-h-screen min-h-[100dvh] w-full bg-[radial-gradient(ellipse_at_16%_14%,rgba(255,255,255,0.62),transparent_42%),radial-gradient(ellipse_at_88%_12%,rgba(255,255,255,0.52),transparent_38%),radial-gradient(ellipse_at_50%_96%,rgba(255,255,255,0.68),transparent_48%),linear-gradient(162deg,#0369A1_0%,#0EA5E9_44%,#7DD3FC_82%,#CFEFFF_100%)] text-white flex items-center justify-center p-4 sm:p-6"
    >
      <div className="w-full max-w-md space-y-6">
        {/* Clean Minimal Top Brand + High-Contrast Vivid Description */}
        <div className="text-center space-y-3 px-2">
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight drop-shadow-[0_4px_14px_rgba(3,105,161,0.45)]">
            <span className="text-white">FRUSA</span>
            <span className="text-[#FEF08A]">HUB</span>
          </h1>
          <p className="text-sm sm:text-base font-display font-bold text-white leading-relaxed text-balance drop-shadow-[0_2px_8px_rgba(3,105,161,0.6)]">
            {t.welcomeTagline}
          </p>
        </div>

        {/* Crisp High-Contrast Entry Card (Country + Name Only) */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white/95 text-slate-900 shadow-[0_24px_60px_-15px_rgba(3,105,161,0.38)] border-2 border-white p-5 sm:p-7 space-y-4"
        >
          {/* East African Country Selector */}
          <div className="space-y-1.5">
            <label
              htmlFor="entry-country"
              className="block text-xs sm:text-sm font-display font-extrabold text-[#0C4A6E]"
            >
              {t.selectCountryLabel}
            </label>
            <div className="relative">
              <Globe2
                className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="entry-country"
                required
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  setError('');
                }}
                className={`w-full appearance-none rounded-xl bg-[#EEF8FF] border-2 border-sky-200 pl-10 pr-10 py-3.5 text-base sm:text-sm font-bold focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-sky-400/25 cursor-pointer transition-colors ${
                  country ? 'text-slate-900' : 'text-slate-500'
                }`}
              >
                <option value="" disabled hidden />
                {COUNTRIES.map((item) => (
                  <option key={item.code} value={item.name}>
                    {item.flag} {item.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-[#0284C7] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* User Name Input */}
          <div className="space-y-1.5">
            <label
              htmlFor="entry-name"
              className="block text-xs sm:text-sm font-display font-extrabold text-[#0C4A6E]"
            >
              {t.enterNameLabel}
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="entry-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder={t.enterNamePlaceholder}
                className="w-full rounded-xl bg-[#EEF8FF] border-2 border-sky-200 pl-10 pr-4 py-3.5 text-base sm:text-sm font-bold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-sky-400/25 transition-colors"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-bold text-rose-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 px-5 min-h-[52px] rounded-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] active:scale-[0.985] text-white font-display font-extrabold text-sm sm:text-base tracking-tight shadow-[0_12px_24px_-8px_rgba(2,132,199,0.55)] flex items-center justify-center gap-2 transition-all cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span>{t.enterButton}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.6]" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
};
