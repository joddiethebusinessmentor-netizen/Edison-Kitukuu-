import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  BadgeCheck,
  ArrowUpRight,
  Wallet,
  TrendingUp,
  Menu,
  X,
  MessageCircle,
  Headphones,
  LayoutGrid,
  Users,
  Eye,
  EyeOff,
  Globe2,
  Home,
  User,
} from 'lucide-react';
import type { Translations } from '../utils/i18n';
import { WHATSAPP_CHANNEL_URL } from '../utils/config';
import { PWAInstallButton } from './PWAInstallButton';

export { WHATSAPP_CHANNEL_URL };

const HIDE_BALANCE_KEY = 'frusaweb_hide_balance_v1';
const HIDE_NET_PROFIT_KEY = 'frusaweb_hide_net_profit_v1';

function readBoolPref(key: string): boolean {
  try {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeBoolPref(key: string, val: boolean): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, val ? '1' : '0');
  } catch {
    // ignore storage quota errors
  }
}

interface TopDashboardProps {
  userName: string;
  currentBalance: number;
  netProfit: number;
  balanceBumpKey: number;
  t: Translations;
  onOpenCreateAccount: () => void;
  onOpenWithdrawal: () => void;
  onOpenBalance: () => void;
  onStartPosting: () => void;
  onOpenComments: () => void;
  onOpenContact: () => void;
  onChangeCountry: () => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatTzs(amount: number): string {
  return `TZS ${amount.toLocaleString('en-US')}`;
}

const LiveCalendarClock: React.FC = React.memo(() => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const dateNumeric = `${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`;
  const timeNumeric = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;

  return (
    <div
      aria-label={`${dateNumeric} ${timeNumeric}`}
      className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white/14 border border-white/20 shrink-0"
    >
      <Calendar className="w-3.5 h-3.5 text-amber-300 shrink-0 hidden sm:block" aria-hidden="true" />
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 text-right sm:text-left leading-tight">
        <span className="font-mono-num text-[10px] sm:text-xs font-semibold text-white whitespace-nowrap">
          {dateNumeric}
        </span>
        <span className="hidden sm:inline text-white/35" aria-hidden="true">
          |
        </span>
        <span className="font-mono-num text-[10px] sm:text-xs font-semibold text-amber-200 whitespace-nowrap">
          {timeNumeric}
        </span>
      </div>
    </div>
  );
});

LiveCalendarClock.displayName = 'LiveCalendarClock';

export const TopDashboard: React.FC<TopDashboardProps> = React.memo(
  ({
    userName,
    currentBalance,
    netProfit,
    balanceBumpKey,
    t,
    onOpenCreateAccount,
    onOpenWithdrawal,
    onOpenBalance,
    onStartPosting,
    onOpenComments,
    onOpenContact,
    onChangeCountry,
  }) => {
    const [highlight, setHighlight] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [hideBalance, setHideBalance] = useState<boolean>(() => readBoolPref(HIDE_BALANCE_KEY));
    const [hideNetProfit, setHideNetProfit] = useState<boolean>(() =>
      readBoolPref(HIDE_NET_PROFIT_KEY)
    );

    const toggleHideBalance = (e: React.MouseEvent) => {
      e.stopPropagation();
      setHideBalance((prev) => {
        const next = !prev;
        writeBoolPref(HIDE_BALANCE_KEY, next);
        return next;
      });
    };

    const toggleHideNetProfit = (e: React.MouseEvent) => {
      e.stopPropagation();
      setHideNetProfit((prev) => {
        const next = !prev;
        writeBoolPref(HIDE_NET_PROFIT_KEY, next);
        return next;
      });
    };

    useEffect(() => {
      if (balanceBumpKey === 0) return;
      setHighlight(true);
      const timeout = window.setTimeout(() => setHighlight(false), 1400);
      return () => window.clearTimeout(timeout);
    }, [balanceBumpKey]);

    const handleMenuAction = (fn: () => void) => {
      setMenuOpen(false);
      fn();
    };

    return (
      <>
        <header className="sticky top-0 z-30 w-full bg-[#DCF1FF]/95 backdrop-blur-md border-b border-sky-200/90 shadow-[0_8px_22px_-16px_rgba(2,132,199,0.28)]">
          <div className="w-full max-w-5xl mx-auto px-2.5 sm:px-6 pt-2.5 sm:pt-3.5 pb-2.5 sm:pb-3">
            {/* Airy Sky & Clouds Blue Dashboard Card */}
            <div className="relative overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_88%_10%,rgba(255,255,255,0.42),transparent_42%),radial-gradient(ellipse_at_12%_92%,rgba(224,242,254,0.36),transparent_44%),linear-gradient(135deg,#0369A1_0%,#0284C7_48%,#38BDF8_100%)] text-white shadow-[0_14px_30px_-14px_rgba(2,132,199,0.5)] border border-sky-200/55 px-3 py-2.5 sm:px-5 sm:py-3.5">

              {/* Top Row: Menu (Left) — FRUSAHUB (Center) — Live Clock (Right) */}
              <div
                dir="ltr"
                className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-2 pb-2 sm:pb-2.5 border-b border-white/20"
              >
                <div className="justify-self-start flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/18 hover:bg-white/28 active:scale-95 border border-white/25 text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                  >
                    <Menu className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={onChangeCountry}
                    aria-label="Home"
                    title="Home"
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/18 hover:bg-white/28 active:scale-95 border border-white/25 text-amber-200 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                  >
                    <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

                <div className="justify-self-center text-center select-none">
                  <span className="font-display font-extrabold text-base sm:text-xl tracking-tight whitespace-nowrap drop-shadow-[0_1px_4px_rgba(3,105,161,0.45)]">
                    <span className="text-white">FRUSA</span>
                    <span className="text-[#FEF08A]">HUB</span>
                  </span>
                </div>

                <div className="justify-self-end">
                  <LiveCalendarClock />
                </div>
              </div>

              {/* Personalized User Greeting Strip */}
              {userName && (
                <div className="relative pt-2 flex items-center justify-center gap-1.5 text-center">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 border border-white/40 text-amber-200 shrink-0">
                    <User className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <p className="font-display font-bold text-xs sm:text-sm text-sky-50 truncate max-w-full">
                    {t.helloPrefix},{' '}
                    <span className="text-white font-extrabold">{userName}</span>
                  </p>
                </div>
              )}

              {/* 3-Column Symmetrical Banking Tile Dock: Salio Lako, Net Profit & Toa Pesa */}
              <div className="relative pt-2.5 sm:pt-3 grid grid-cols-3 gap-2 sm:gap-3">
                {/* Tile 1: Salio Lako (Crisp Cloud-White Elevated Tile with Independent Hide/Show Toggle) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={onOpenBalance}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenBalance();
                    }
                  }}
                  className={`relative group min-w-0 rounded-2xl px-2 py-2.5 sm:px-4 sm:py-3.5 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 ${
                    highlight
                      ? 'bg-emerald-50 ring-2 ring-emerald-300 shadow-[0_10px_24px_-6px_rgba(52,211,153,0.55)]'
                      : 'bg-white hover:bg-sky-50 shadow-[0_10px_22px_-10px_rgba(3,105,161,0.42)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={toggleHideBalance}
                    aria-label={hideBalance ? t.showBalanceLabel : t.hideBalanceLabel}
                    aria-pressed={hideBalance}
                    title={hideBalance ? t.showBalanceLabel : t.hideBalanceLabel}
                    className="absolute top-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-sky-50 hover:bg-sky-100 text-[#0284C7] flex items-center justify-center transition-colors cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    {hideBalance ? (
                      <EyeOff className="w-3.5 h-3.5 stroke-[2.3]" aria-hidden="true" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 stroke-[2.3]" aria-hidden="true" />
                    )}
                  </button>
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Wallet className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.3]" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 text-[10.5px] sm:text-xs font-display font-bold text-slate-500 leading-tight truncate max-w-full">
                    {t.balanceLabel}
                  </span>
                  <p className="mt-1 font-mono-num tabular-nums font-extrabold text-[12px] min-[390px]:text-[13.5px] sm:text-lg text-[#0C4A6E] leading-none tracking-tight whitespace-nowrap truncate max-w-full">
                    {hideBalance ? (
                      <span className="tracking-widest text-slate-400">••••••</span>
                    ) : (
                      <>
                        <span className="text-[9.5px] sm:text-xs font-bold text-[#0284C7] mr-0.5 sm:mr-1">
                          TZS
                        </span>
                        {currentBalance.toLocaleString('en-US')}
                      </>
                    )}
                  </p>
                </div>

                {/* Tile 2: Net Profit (Crisp Mint-Emerald Elevated Tile with Independent Hide/Show Toggle) */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={onOpenBalance}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenBalance();
                    }
                  }}
                  className={`relative group min-w-0 rounded-2xl px-2 py-2.5 sm:px-4 sm:py-3.5 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 ${
                    highlight
                      ? 'bg-emerald-100 ring-2 ring-emerald-300 shadow-[0_10px_24px_-6px_rgba(16,185,129,0.6)]'
                      : 'bg-emerald-50 hover:bg-emerald-100/90 shadow-[0_10px_22px_-10px_rgba(6,78,59,0.45)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={toggleHideNetProfit}
                    aria-label={hideNetProfit ? t.showNetProfitLabel : t.hideNetProfitLabel}
                    aria-pressed={hideNetProfit}
                    title={hideNetProfit ? t.showNetProfitLabel : t.hideNetProfitLabel}
                    className="absolute top-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 flex items-center justify-center transition-colors cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    {hideNetProfit ? (
                      <EyeOff className="w-3.5 h-3.5 stroke-[2.3]" aria-hidden="true" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 stroke-[2.3]" aria-hidden="true" />
                    )}
                  </button>
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-emerald-500/15 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <TrendingUp className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.4]" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 text-[10.5px] sm:text-xs font-display font-bold text-emerald-800/80 leading-tight truncate max-w-full">
                    {t.netProfitTitle}
                  </span>
                  <p className="mt-1 font-mono-num tabular-nums font-extrabold text-[12px] min-[390px]:text-[13.5px] sm:text-lg text-emerald-950 leading-none tracking-tight whitespace-nowrap truncate max-w-full">
                    {hideNetProfit ? (
                      <span className="tracking-widest text-emerald-700/60">••••••</span>
                    ) : (
                      <>
                        <span className="text-[9.5px] sm:text-xs font-bold text-emerald-700 mr-0.5 sm:mr-1">
                          TZS
                        </span>
                        {netProfit.toLocaleString('en-US')}
                      </>
                    )}
                  </p>
                </div>

                {/* Tile 3: Toa Pesa (Vibrant Sunlit Amber Elevated Action Tile) */}
                <button
                  type="button"
                  onClick={onOpenWithdrawal}
                  className="group min-w-0 rounded-2xl bg-gradient-to-br from-[#FDE047] via-[#F59E0B] to-[#EA580C] hover:from-[#FEF08A] hover:via-[#FBBF24] hover:to-[#F97316] px-2 py-2.5 sm:px-4 sm:py-3.5 flex flex-col items-center justify-center text-center shadow-[0_12px_24px_-8px_rgba(234,88,12,0.55),inset_0_1px_0_rgba(255,255,255,0.75)] active:scale-[0.97] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0C4A6E] text-amber-200 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                  <span className="mt-1.5 text-[10.5px] sm:text-xs font-display font-bold text-[#082F49]/80 leading-tight truncate max-w-full">
                    {t.withdrawalTitle}
                  </span>
                  <span className="mt-1 font-display font-extrabold text-[12.5px] min-[390px]:text-[14px] sm:text-lg text-[#082F49] leading-none tracking-tight whitespace-nowrap truncate max-w-full">
                    {t.withdrawalMeaning}
                  </span>
                </button>
              </div>
            </div>

            {/* Action Row Directly Below Dashboard: Download App + FUNGUA AKAUNTI (Identical Rounded-Full Frames) */}
            <div className="mt-2.5 sm:mt-3 flex items-center gap-2.5 sm:gap-3.5 px-0.5">
              <PWAInstallButton variant="action" t={t} />

              <button
                type="button"
                onClick={onOpenCreateAccount}
                className="relative flex-1 min-w-0 h-[46px] sm:h-[50px] inline-flex items-center justify-center gap-2 px-3 sm:px-5 rounded-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] active:scale-[0.98] border-2 border-sky-200/90 text-white font-display font-extrabold text-[11.5px] min-[390px]:text-xs sm:text-sm tracking-tight transition-all animate-account-glow whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="relative inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/20 ring-1 ring-white/40 shrink-0">
                  <BadgeCheck className="w-4 h-4 text-amber-200 stroke-[2.4]" />
                </span>
                <span className="relative truncate">{t.openAccountBtn}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Slide-out Navigation Drawer Menu (3-line Menu at Top Left) */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 bg-slate-950/60 flex"
              onClick={() => setMenuOpen(false)}
            >
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                aria-label="Menu ya FRUSAHUB"
                className="w-[290px] max-w-[85vw] h-full bg-white shadow-2xl flex flex-col overflow-hidden"
              >
                {/* Drawer Header */}
                <div className="bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#38BDF8] text-white px-5 py-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-display font-extrabold text-lg tracking-tight block leading-tight">
                      <span className="text-white">FRUSA</span>
                      <span className="text-[#FEF08A]">HUB</span>
                    </span>
                    {userName && (
                      <p className="mt-0.5 text-xs font-semibold text-sky-50 truncate">
                        {t.helloPrefix}, <span className="text-white font-bold">{userName}</span>
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Funga Menu"
                    className="w-9 h-9 rounded-xl bg-white/18 hover:bg-white/28 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Quick Balance Preview inside Drawer */}
                <div className="px-4 pt-4 pb-2">
                  <div className="rounded-xl bg-[#EAF6FF] border border-sky-200/90 px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-medium text-sky-800/80">{t.balanceLabel}</p>
                      <p className="font-mono-num font-extrabold text-base text-[#0C4A6E]">
                        {hideBalance ? '••••••' : formatTzs(currentBalance)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={toggleHideBalance}
                      aria-label={hideBalance ? t.showBalanceLabel : t.hideBalanceLabel}
                      className="w-8 h-8 rounded-full bg-sky-100 hover:bg-sky-200/80 text-[#0284C7] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      {hideBalance ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
                  <PWAInstallButton variant="drawer" t={t} onAction={() => setMenuOpen(false)} />

                  <button
                    type="button"
                    onClick={() => handleMenuAction(onOpenCreateAccount)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full bg-sky-50 hover:bg-sky-100 text-[#0C4A6E] font-display font-bold text-sm transition-colors cursor-pointer text-left border border-sky-200/90"
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#0369A1] to-[#0EA5E9] text-white shrink-0">
                      <BadgeCheck className="w-4 h-4 text-amber-200 stroke-[2.4]" />
                    </span>
                    <span>{t.openAccountBtn}</span>
                  </button>

                  <a
                    href={WHATSAPP_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-950 font-display font-bold text-sm transition-colors cursor-pointer text-left border border-emerald-200/80"
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#059669] to-[#14B8A6] text-white shrink-0">
                      <Users className="w-4 h-4 text-white stroke-[2.4]" />
                    </span>
                    <span className="leading-tight">{t.joinWhatsAppGroupBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleMenuAction(onOpenBalance)}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl hover:bg-sky-50 text-slate-800 font-display font-semibold text-sm transition-colors cursor-pointer text-left"
                  >
                    <span className="flex items-center gap-3">
                      <Wallet className="w-5 h-5 text-[#0284C7] shrink-0" />
                      <span>{t.balanceLabel}</span>
                    </span>
                    <span className="font-mono-num text-xs font-bold text-[#0369A1]">
                      {hideBalance ? '••••••' : formatTzs(currentBalance)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMenuAction(onOpenWithdrawal)}
                    className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-amber-50 text-slate-800 font-display font-semibold text-sm transition-colors cursor-pointer text-left"
                  >
                    <ArrowUpRight className="w-5 h-5 text-orange-500 shrink-0" />
                    <span>{t.withdrawTitle}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMenuAction(onStartPosting)}
                    className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-sky-50 text-slate-800 font-display font-semibold text-sm transition-colors cursor-pointer text-left"
                  >
                    <LayoutGrid className="w-5 h-5 text-[#0369A1] shrink-0" />
                    <span>{t.startPostingBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMenuAction(onOpenComments)}
                    className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-sky-50 text-slate-800 font-display font-semibold text-sm transition-colors cursor-pointer text-left"
                  >
                    <MessageCircle className="w-5 h-5 text-sky-600 shrink-0" />
                    <span>{t.commentsMenuBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMenuAction(onOpenContact)}
                    className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-emerald-50 text-slate-800 font-display font-semibold text-sm transition-colors cursor-pointer text-left"
                  >
                    <Headphones className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>{t.customerService247}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMenuAction(onChangeCountry)}
                    className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl hover:bg-sky-50 text-slate-800 font-display font-semibold text-sm transition-colors cursor-pointer text-left"
                  >
                    <Globe2 className="w-5 h-5 text-[#0284C7] shrink-0" />
                    <span>{t.changeCountryBtn}</span>
                  </button>
                </nav>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }
);

TopDashboard.displayName = 'TopDashboard';
