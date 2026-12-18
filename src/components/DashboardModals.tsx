import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ShieldCheck,
  ArrowRight,
  Wallet,
  TrendingUp,
  Check,
  AlertCircle,
  Eye,
  EyeOff,
  History,
  ArrowLeft,
  Phone,
  Clock,
  Calendar,
  Hash,
} from 'lucide-react';
import type { Translations } from '../utils/i18n';
import { REGISTRATION_PROMO_CODE, REGISTRATION_URL } from '../utils/config';

export type InfoModalType = 'withdrawal_denied' | 'create_account_info' | 'balance_info' | null;

type WithdrawalView = 'form' | 'processing' | 'failed' | 'history';

interface WithdrawalTransaction {
  id: string;
  code: string;
  phone: string;
  amount: number;
  date: string;
  time: string;
  status: 'Pending';
}

const WITHDRAWAL_HISTORY_KEY = 'frusaweb_withdrawal_history_v1';
const MIN_WITHDRAWAL_AMOUNT = 5000;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function generateTransactionCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const now = new Date();
  const stamp = `${String(now.getFullYear()).slice(-2)}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}`;
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `FH${stamp}${suffix}`;
}

function loadWithdrawalHistory(): WithdrawalTransaction[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(WITHDRAWAL_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WithdrawalTransaction =>
        Boolean(item) &&
        typeof item.code === 'string' &&
        typeof item.phone === 'string' &&
        typeof item.amount === 'number'
    );
  } catch {
    return [];
  }
}

function saveWithdrawalHistory(items: WithdrawalTransaction[]): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(WITHDRAWAL_HISTORY_KEY, JSON.stringify(items.slice(0, 50)));
  } catch {
    // Ignore storage errors
  }
}

type RegistrationFieldKey =
  | 'username'
  | 'phone'
  | 'cdn'
  | 'psw'
  | 'psw-confirm'
  | 'agreeTerms';

const OPEN_ACCOUNT_URL = REGISTRATION_URL;

const COUNTRY_OPTIONS = [
  { flag: '🇹🇿', name: 'Tanzania' },
  { flag: '🇰🇪', name: 'Kenya' },
  { flag: '🇺🇬', name: 'Uganda' },
  { flag: '🇷🇼', name: 'Rwanda' },
  { flag: '🇧🇮', name: 'Burundi' },
  { flag: '🇨🇩', name: 'DR Congo' },
  { flag: '🇸🇸', name: 'South Sudan' },
  { flag: '🇪🇹', name: 'Ethiopia' },
  { flag: '🇲🇼', name: 'Malawi' },
  { flag: '🇿🇲', name: 'Zambia' },
  { flag: '🇲🇿', name: 'Mozambique' },
  { flag: '🇿🇦', name: 'South Africa' },
  { flag: '🇳🇬', name: 'Nigeria' },
  { flag: '🇬🇭', name: 'Ghana' },
  { flag: '🇪🇬', name: 'Egypt' },
] as const;

function detectEmbeddedFrame(): boolean {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

function safeScrollIntoView(el: HTMLElement | null) {
  if (!el) return;
  try {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch {
    try {
      el.scrollIntoView(true);
    } catch {
      // Ignore on legacy browsers without scrollIntoView support
    }
  }
}

interface DashboardNoticeModalProps {
  modalType: InfoModalType;
  userName?: string;
  currentBalance: number;
  netProfit: number;
  t: Translations;
  onClose: () => void;
  onSwitchModal?: (next: InfoModalType) => void;
  onStartPosting?: () => void;
}

export const DashboardNoticeModal: React.FC<DashboardNoticeModalProps> = ({
  modalType,
  currentBalance,
  netProfit,
  t,
  onClose,
  onSwitchModal,
  onStartPosting,
}) => {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [country, setCountry] = useState('Tanzania');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<RegistrationFieldKey | null>(null);
  const [isEmbeddedPreview] = useState<boolean>(() => detectEmbeddedFrame());

  // Withdrawal flow state
  const [withdrawView, setWithdrawView] = useState<WithdrawalView>('form');
  const [withdrawPhone, setWithdrawPhone] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawError, setWithdrawError] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<WithdrawalTransaction[]>(() =>
    loadWithdrawalHistory()
  );
  const withdrawTimerRef = useRef<number | null>(null);

  const rowRefs = useRef<Record<RegistrationFieldKey, HTMLDivElement | null>>({
    username: null,
    phone: null,
    cdn: null,
    psw: null,
    'psw-confirm': null,
    agreeTerms: null,
  });

  const inputRefs = useRef<Record<RegistrationFieldKey, HTMLInputElement | null>>({
    username: null,
    phone: null,
    cdn: null,
    psw: null,
    'psw-confirm': null,
    agreeTerms: null,
  });

  useEffect(() => {
    if (!modalType) return;
    if (modalType === 'create_account_info') {
      setFormError(null);
      setErrorField(null);
    }
    if (modalType === 'withdrawal_denied') {
      if (withdrawTimerRef.current !== null) {
        window.clearTimeout(withdrawTimerRef.current);
        withdrawTimerRef.current = null;
      }
      setWithdrawView('form');
      setWithdrawError(null);
      setTransactions(loadWithdrawalHistory());
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      if (withdrawTimerRef.current !== null) {
        window.clearTimeout(withdrawTimerRef.current);
        withdrawTimerRef.current = null;
      }
    };
  }, [modalType]);

  const handleWithdrawSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedPhone = withdrawPhone.replace(/[^\d+]/g, '').trim();
    const numericAmount = Number(withdrawAmount.replace(/[^\d]/g, ''));

    if (cleanedPhone.length < 9) {
      setWithdrawError(t.invalidPhoneError);
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount < MIN_WITHDRAWAL_AMOUNT) {
      setWithdrawError(t.minWithdrawError);
      return;
    }

    setWithdrawError(null);

    const now = new Date();
    const newTx: WithdrawalTransaction = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      code: generateTransactionCode(),
      phone: cleanedPhone,
      amount: Math.floor(numericAmount),
      date: `${pad2(now.getDate())}/${pad2(now.getMonth() + 1)}/${now.getFullYear()}`,
      time: `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`,
      status: 'Pending',
    };

    setTransactions((prev) => {
      const next = [newTx, ...prev];
      saveWithdrawalHistory(next);
      return next;
    });

    setWithdrawView('processing');

    if (withdrawTimerRef.current !== null) {
      window.clearTimeout(withdrawTimerRef.current);
    }
    // 10 to 14 seconds processing duration
    const durationMs = 10000 + Math.floor(Math.random() * 4001);
    withdrawTimerRef.current = window.setTimeout(() => {
      withdrawTimerRef.current = null;
      setWithdrawView('failed');
    }, durationMs);
  };

  const clearFieldError = (field: RegistrationFieldKey) => {
    if (errorField === field) {
      setErrorField(null);
      setFormError(null);
    }
  };

  const focusAndHighlightError = (field: RegistrationFieldKey, message: string) => {
    setErrorField(field);
    setFormError(message);
    safeScrollIntoView(rowRefs.current[field]);
    const targetInput = inputRefs.current[field];
    if (targetInput && field !== 'agreeTerms') {
      try {
        targetInput.focus({ preventScroll: true });
      } catch {
        targetInput.focus();
      }
    }
  };

  const handleRegistrationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const cleanUser = username.trim();
    const cleanPhone = phone.trim();
    const cleanName = fullName.trim();

    if (!cleanUser) {
      e.preventDefault();
      focusAndHighlightError('username', 'Weka username yako (mfano: hamisijohn)');
      return;
    }
    if (/\s/.test(cleanUser)) {
      e.preventDefault();
      focusAndHighlightError('username', 'Username isiwe na nafasi (mfano: hamisijohn)');
      return;
    }
    if (cleanPhone.length < 9) {
      e.preventDefault();
      focusAndHighlightError('phone', 'Weka namba sahihi ya simu (mfano: 0745248537)');
      return;
    }
    if (cleanName.length < 3) {
      e.preventDefault();
      focusAndHighlightError('cdn', 'Weka majina ya usajili wa namba (mfano: Fidelis Josephat)');
      return;
    }
    if (password.length < 4) {
      e.preventDefault();
      focusAndHighlightError('psw', 'Weka password yenye herufi au namba angalau 4 (mfano: 12345)');
      return;
    }
    if (password !== confirmPassword) {
      e.preventDefault();
      focusAndHighlightError('psw-confirm', 'Password hazifanani — weka tena password ile ile ya juu');
      return;
    }
    if (!agreeTerms) {
      e.preventDefault();
      focusAndHighlightError('agreeTerms', 'Weka tiki kwenye kiduara cha kijani kukubali vigezo vya app');
      return;
    }

    setErrorField(null);
    setFormError(null);
  };

  // Compute live step-by-step guided finger target
  const usernameDone = username.trim().length >= 3 && !/\s/.test(username.trim());
  const phoneDone = phone.trim().length >= 9;
  const fullNameDone = fullName.trim().length >= 3;
  const passwordDone = password.length >= 4;
  const confirmDone = confirmPassword.length >= 4 && confirmPassword === password;
  const allReady =
    usernameDone && phoneDone && fullNameDone && passwordDone && confirmDone && agreeTerms;

  const guidedField: RegistrationFieldKey | 'submit' =
    errorField ??
    (!usernameDone
      ? 'username'
      : !phoneDone
      ? 'phone'
      : !fullNameDone
      ? 'cdn'
      : !passwordDone
      ? 'psw'
      : !confirmDone
      ? 'psw-confirm'
      : !agreeTerms
      ? 'agreeTerms'
      : 'submit');

  const isGuideModal = modalType === 'create_account_info';

  // Use 16px on mobile inputs to prevent iOS Safari auto-zoom while typing
  const inputBaseClass =
    'w-full rounded-full px-3 py-1.5 sm:py-2 text-[16px] sm:text-[13.5px] font-semibold outline-none transition-colors border leading-tight';

  const getInputTone = (value: string, field: RegistrationFieldKey) => {
    if (errorField === field) {
      return 'bg-rose-50 text-slate-900 border-2 border-rose-500 placeholder:text-rose-400 focus:bg-white focus:border-rose-600';
    }
    if (value.trim().length > 0) {
      return 'bg-sky-50/85 text-slate-900 border-sky-500 placeholder:text-slate-400 focus:bg-white focus:border-[#0369A1]';
    }
    return 'bg-[#0369A1] text-white border-[#075985] placeholder:text-sky-100/85 focus:bg-white focus:text-slate-900 focus:border-[#0284C7] focus:placeholder:text-slate-400';
  };

  const getRowTone = (field: RegistrationFieldKey) => {
    if (errorField === field) {
      return 'bg-rose-50/90 ring-2 ring-inset ring-rose-400';
    }
    if (guidedField === field) {
      return 'bg-sky-50/65';
    }
    return 'bg-white';
  };

  const renderPointer = (field: RegistrationFieldKey) => {
    if (errorField === field) {
      return (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center text-lg sm:text-xl leading-none animate-finger-left select-none shrink-0"
          title="Rekebisha hapa"
        >
          👈
        </span>
      );
    }
    if (guidedField === field) {
      return (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center text-lg sm:text-xl leading-none animate-finger-left select-none shrink-0"
          title="Jaza hapa sasa"
        >
          👈
        </span>
      );
    }
    return (
      <ArrowRight
        className="w-4 h-4 text-[#0284C7] stroke-[2.5] shrink-0"
        aria-hidden="true"
      />
    );
  };

  const handleFieldFocus = (field: RegistrationFieldKey) => {
    setTimeout(() => {
      safeScrollIntoView(rowRefs.current[field]);
    }, 180);
  };

  return (
    <AnimatePresence>
      {modalType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-1.5 sm:p-4 bg-slate-950/65"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${
              isGuideModal ? 'max-w-xl max-h-[94vh] max-h-[94dvh] flex flex-col' : 'max-w-md'
            } rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={`absolute z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer touch-manipulation ${
                modalType === 'withdrawal_denied'
                  ? 'top-2 right-2 text-white/85 hover:text-white hover:bg-white/20'
                  : 'top-1 right-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* 1. TOA PESA — CENTERED WITHDRAWAL FLOW + KUMBUKUMBU YA MIAMALA */}
            {modalType === 'withdrawal_denied' && (
              <div className="flex flex-col max-h-[88vh] max-h-[88dvh]">
                {/* Top Header with Side Button: Kumbukumbu ya Miamala */}
                <div className="bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] pl-4 pr-12 py-3.5 text-white flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    {withdrawView === 'history' && (
                      <button
                        type="button"
                        onClick={() => setWithdrawView('form')}
                        aria-label="Rudi Toa Pesa"
                        className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    )}
                    <h2 className="font-display font-extrabold text-base sm:text-lg tracking-tight truncate">
                      {withdrawView === 'history' ? t.txHistoryBtn : t.withdrawTitle}
                    </h2>
                  </div>

                  {withdrawView !== 'processing' && withdrawView !== 'history' && (
                    <button
                      type="button"
                      onClick={() => setWithdrawView('history')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-display font-bold text-[11px] sm:text-xs whitespace-nowrap transition-colors cursor-pointer shrink-0"
                    >
                      <History className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>{t.txHistoryBtn}</span>
                    </button>
                  )}
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain">
                  {/* FORM VIEW */}
                  {withdrawView === 'form' && (
                    <form onSubmit={handleWithdrawSubmit} noValidate className="space-y-4">
                      {/* Phone Number Field */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="withdraw-phone"
                          className="block text-xs sm:text-sm font-display font-bold text-slate-800"
                        >
                          {t.phoneNumberLabel}
                        </label>
                        <input
                          id="withdraw-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={withdrawPhone}
                          onChange={(e) => {
                            setWithdrawPhone(e.target.value.replace(/[^\d+]/g, ''));
                            if (withdrawError) setWithdrawError(null);
                          }}
                          placeholder="07XXXXXXXX"
                          required
                          className="w-full rounded-xl bg-sky-50/70 border border-sky-200 px-3.5 py-3 text-base sm:text-sm font-mono-num tabular-nums font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:ring-2 focus:ring-sky-500/20 outline-none transition-colors"
                        />
                      </div>

                      {/* Amount Field (Minimum TZS 5,000) */}
                      <div className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <label
                            htmlFor="withdraw-amount"
                            className="block text-xs sm:text-sm font-display font-bold text-slate-800"
                          >
                            {t.withdrawAmountLabel}
                          </label>
                          <span className="text-[11px] font-semibold text-slate-500">
                            {t.minWithdrawHint}
                          </span>
                        </div>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono-num font-bold text-xs text-slate-500 pointer-events-none">
                            TZS
                          </span>
                          <input
                            id="withdraw-amount"
                            type="number"
                            inputMode="numeric"
                            min={MIN_WITHDRAWAL_AMOUNT}
                            value={withdrawAmount}
                            onChange={(e) => {
                              setWithdrawAmount(e.target.value.replace(/[^\d]/g, ''));
                              if (withdrawError) setWithdrawError(null);
                            }}
                            placeholder="5000"
                            required
                            className="w-full rounded-xl bg-sky-50/70 border border-sky-200 pl-12 pr-3.5 py-3 text-base sm:text-sm font-mono-num tabular-nums font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:ring-2 focus:ring-sky-500/20 outline-none transition-colors"
                          />
                        </div>
                        {withdrawAmount.length > 0 && Number(withdrawAmount) < MIN_WITHDRAWAL_AMOUNT && (
                          <p className="text-xs font-bold text-rose-600">
                            {t.minWithdrawError}
                          </p>
                        )}
                      </div>

                      {withdrawError && (
                        <div
                          role="alert"
                          className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 flex items-center gap-2 text-xs font-bold text-rose-700"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                          <span>{withdrawError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={
                          !withdrawAmount ||
                          Number(withdrawAmount) < MIN_WITHDRAWAL_AMOUNT ||
                          withdrawPhone.replace(/[^\d+]/g, '').length < 9
                        }
                        className="w-full py-3.5 px-5 min-h-[50px] rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] text-white font-display font-extrabold text-sm sm:text-base tracking-tight shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer touch-manipulation"
                      >
                        <span>{t.sendMoneyBtn}</span>
                        <ArrowRight className="w-4 h-4 text-amber-200 shrink-0" />
                      </button>
                    </form>
                  )}

                  {/* PROCESSING VIEW (10 to 14 seconds) */}
                  {withdrawView === 'processing' && (
                    <div className="py-10 flex flex-col items-center justify-center text-center gap-5">
                      <div className="relative w-16 h-16 flex items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="w-16 h-16 rounded-full border-4 border-sky-100 border-t-[#0284C7] border-r-[#38BDF8] animate-spin-modern"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute w-10 h-10 rounded-full border-4 border-transparent border-b-amber-400 animate-spin-modern-reverse"
                        />
                      </div>
                      <p className="font-display font-extrabold text-base sm:text-lg text-[#0C4A6E] tracking-tight">
                        {t.processingLabel}
                      </p>
                    </div>
                  )}

                  {/* FAILED / UNRECOGNIZED NUMBER VIEW (Exact User Message + Fungua Akaunti) */}
                  {withdrawView === 'failed' && (
                    <div className="py-2 space-y-5 text-center">
                      <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 text-amber-700 flex items-center justify-center">
                        <AlertCircle className="w-6 h-6 stroke-[2.3]" />
                      </div>

                      <p className="text-sm sm:text-[15.5px] text-slate-900 leading-relaxed font-semibold px-1">
                        {t.withdrawUnrecognizedMsg}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSwitchModal?.('create_account_info')}
                        className="w-full py-3.5 px-5 min-h-[52px] rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] active:scale-[0.99] border border-sky-200/80 text-white font-display font-extrabold text-sm sm:text-base tracking-tight animate-account-glow flex items-center justify-center gap-2 transition-all cursor-pointer touch-manipulation"
                      >
                        <span>{t.openAccountCta}</span>
                        <ArrowRight className="w-4 h-4 text-amber-200 shrink-0" />
                      </button>
                    </div>
                  )}

                  {/* PROFESSIONAL KUMBUKUMBU YA MIAMALA VIEW (No Copy Button) */}
                  {withdrawView === 'history' && (
                    <div className="space-y-3">
                      {transactions.length === 0 ? (
                        <div className="py-10 text-center space-y-2">
                          <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                            <History className="w-6 h-6" />
                          </div>
                          <p className="text-sm font-semibold text-slate-500">
                            {t.noTransactionsYet}
                          </p>
                        </div>
                      ) : (
                        transactions.map((tx) => (
                          <div
                            key={tx.id}
                            className="rounded-xl bg-white border border-slate-200 shadow-2xs overflow-hidden"
                          >
                            {/* Receipt Top Bar: Amount + Status */}
                            <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-2">
                              <span className="font-mono-num tabular-nums font-extrabold text-sm sm:text-base text-[#0C4A6E]">
                                TZS {tx.amount.toLocaleString('en-US')}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] font-display font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                                <Clock className="w-3 h-3 shrink-0" />
                                <span>{tx.status}</span>
                              </span>
                            </div>

                            {/* Structured Professional Receipt Rows */}
                            <div className="px-3.5 py-2.5 divide-y divide-slate-100 text-xs">
                              <div className="py-1.5 flex items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                  <span>{t.phoneNumberLabel}</span>
                                </span>
                                <span className="font-mono-num tabular-nums font-bold text-slate-900">
                                  {tx.phone}
                                </span>
                              </div>

                              <div className="py-1.5 flex items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                  <span>{t.txDateLabel}</span>
                                </span>
                                <span className="font-mono-num tabular-nums font-semibold text-slate-800">
                                  {tx.date}
                                </span>
                              </div>

                              <div className="py-1.5 flex items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                  <span>{t.txTimeLabel}</span>
                                </span>
                                <span className="font-mono-num tabular-nums font-semibold text-slate-800">
                                  {tx.time}
                                </span>
                              </div>

                              <div className="py-1.5 flex items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                                  <Hash className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                  <span>{t.txCodeLabel}</span>
                                </span>
                                <span className="font-mono-num font-bold text-[#0C4A6E] tracking-wide select-none">
                                  {tx.code}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. FUNGUA AKAUNTI — INTERACTIVE STEP-BY-STEP FORM WITH FINGER GUIDE */}
            {isGuideModal && (
              <form
                method="POST"
                action={OPEN_ACCOUNT_URL}
                target={isEmbeddedPreview ? '_blank' : undefined}
                onSubmit={handleRegistrationSubmit}
                noValidate
                className="flex flex-col min-h-0 flex-1 overflow-hidden"
              >
                {/* Hidden promo code submitted automatically */}
                <input type="hidden" name="regNo" value={REGISTRATION_PROMO_CODE} />

                {/* Compact Header */}
                <div className="px-4 py-2.5 border-b border-sky-100 text-center shrink-0">
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-[#0C4A6E] tracking-tight pr-6">
                    FUNGUA AKAUNTI
                  </h2>
                </div>

                {/* Smooth Scrollable Form Body (Extra bottom room for mobile keyboard scrolling) */}
                <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-2 sm:px-3.5 pt-2 pb-28 sm:pb-4 space-y-2">
                  {/* Prominent Top Fee Notice */}
                  <div className="rounded-xl bg-sky-50 border border-sky-200 px-2.5 sm:px-3 py-2">
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                      <p className="text-[13px] sm:text-[14.5px] text-slate-900 leading-snug font-bold">
                        Ada ya kufungua akaunti verified ili uweze kuanza kutoa pesa zako ni 15500 tu malipo ya mara moja
                      </p>
                    </div>
                  </div>

                  {/* Global Error Banner pointing directly to what went wrong */}
                  {formError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-rose-50 border border-rose-300 px-3 py-2 flex items-center gap-2 text-rose-800 text-xs sm:text-[13px] font-bold"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Interactive Form (Left) <- Finger / Arrow -> Weka... Instructions & Examples (Right) */}
                  <div className="rounded-xl bg-white border border-sky-200/85 overflow-hidden">
                    <div className="grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-1.5 bg-[#EAF6FF] border-b border-sky-200/85 text-[11px] sm:text-xs font-display font-bold text-[#0C4A6E]">
                      <span>Jaza Taarifa Zako Hapa</span>
                      <span className="text-xs select-none" aria-hidden="true">👈</span>
                      <span>Mfano wa Kujaza</span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {/* 1. Username */}
                      <div
                        ref={(el) => {
                          rowRefs.current.username = el;
                        }}
                        className={`grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-2 transition-colors ${getRowTone(
                          'username',
                        )}`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline justify-between gap-1 px-0.5">
                            <label
                              htmlFor="reg-username"
                              className="text-[11px] sm:text-[12px] font-semibold text-slate-800 truncate flex items-center gap-1"
                            >
                              <span>Ingiza username</span>
                              {usernameDone && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </label>
                            <span className="text-[9px] sm:text-[10px] font-medium text-[#D14343] shrink-0">
                              required*
                            </span>
                          </div>
                          <input
                            ref={(el) => {
                              inputRefs.current.username = el;
                            }}
                            id="reg-username"
                            type="text"
                            name="username"
                            value={username}
                            onFocus={() => handleFieldFocus('username')}
                            onChange={(e) => {
                              setUsername(e.target.value.replace(/\s+/g, ''));
                              clearFieldError('username');
                            }}
                            placeholder="username"
                            autoComplete="username"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            required
                            className={`${inputBaseClass} ${getInputTone(username, 'username')}`}
                          />
                          {errorField === 'username' && (
                            <p className="text-[10.5px] font-bold text-rose-700 leading-tight px-1">
                              {formError}
                            </p>
                          )}
                        </div>

                        {renderPointer('username')}

                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[10.5px] sm:text-[12px] text-slate-800 leading-[1.22] font-medium">
                            Weka majina yako mawili bila kuacha nafasi
                          </p>
                          <p className="text-[11.5px] sm:text-[13px] text-[#0C4A6E] leading-[1.2] font-extrabold">
                            Mfano: <span className="text-[#0284C7]">hamisijohn</span>
                          </p>
                        </div>
                      </div>

                      {/* 2. Phone */}
                      <div
                        ref={(el) => {
                          rowRefs.current.phone = el;
                        }}
                        className={`grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-2 transition-colors ${getRowTone(
                          'phone',
                        )}`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline justify-between gap-1 px-0.5">
                            <label
                              htmlFor="reg-phone"
                              className="text-[11px] sm:text-[12px] font-semibold text-slate-800 truncate flex items-center gap-1"
                            >
                              <span>Ingiza namba ya simu</span>
                              {phoneDone && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </label>
                            <span className="text-[9px] sm:text-[10px] font-medium text-[#D14343] shrink-0">
                              required*
                            </span>
                          </div>
                          <input
                            ref={(el) => {
                              inputRefs.current.phone = el;
                            }}
                            id="reg-phone"
                            type="tel"
                            inputMode="tel"
                            name="phone"
                            value={phone}
                            onFocus={() => handleFieldFocus('phone')}
                            onChange={(e) => {
                              setPhone(e.target.value.replace(/[^\d+]/g, ''));
                              clearFieldError('phone');
                            }}
                            placeholder="07**********"
                            autoComplete="tel"
                            required
                            className={`${inputBaseClass} font-mono-num tabular-nums ${getInputTone(
                              phone,
                              'phone',
                            )}`}
                          />
                          {errorField === 'phone' && (
                            <p className="text-[10.5px] font-bold text-rose-700 leading-tight px-1">
                              {formError}
                            </p>
                          )}
                        </div>

                        {renderPointer('phone')}

                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[10.5px] sm:text-[12px] text-slate-800 leading-[1.22] font-medium">
                            Weka namba ya simu yenye uwezo wa kupokea pesa
                          </p>
                          <p className="text-[11.5px] sm:text-[13px] text-[#0C4A6E] leading-[1.2] font-extrabold">
                            Mfano:{' '}
                            <span className="font-mono-num tabular-nums text-[#0284C7]">
                              0745248537
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* 3. Full Name (cdn) */}
                      <div
                        ref={(el) => {
                          rowRefs.current.cdn = el;
                        }}
                        className={`grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-2 transition-colors ${getRowTone(
                          'cdn',
                        )}`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline justify-between gap-1 px-0.5">
                            <label
                              htmlFor="reg-cdn"
                              className="text-[11px] sm:text-[12px] font-semibold text-slate-800 truncate flex items-center gap-1"
                            >
                              <span>Ingiza majina ya namba</span>
                              {fullNameDone && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </label>
                            <span className="text-[9px] sm:text-[10px] font-medium text-[#D14343] shrink-0">
                              required*
                            </span>
                          </div>
                          <input
                            ref={(el) => {
                              inputRefs.current.cdn = el;
                            }}
                            id="reg-cdn"
                            type="text"
                            name="cdn"
                            value={fullName}
                            onFocus={() => handleFieldFocus('cdn')}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              clearFieldError('cdn');
                            }}
                            placeholder="Joe Joe"
                            autoComplete="name"
                            required
                            className={`${inputBaseClass} ${getInputTone(fullName, 'cdn')}`}
                          />
                          {errorField === 'cdn' && (
                            <p className="text-[10.5px] font-bold text-rose-700 leading-tight px-1">
                              {formError}
                            </p>
                          )}
                        </div>

                        {renderPointer('cdn')}

                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[10.5px] sm:text-[12px] text-slate-800 leading-[1.22] font-medium">
                            Weka majina ya usajili wa hiyo namba
                          </p>
                          <p className="text-[11.5px] sm:text-[13px] text-[#0C4A6E] leading-[1.2] font-extrabold">
                            Mfano: <span className="text-[#0284C7]">Fidelis Josephat</span>
                          </p>
                        </div>
                      </div>

                      {/* 4. Password (psw) */}
                      <div
                        ref={(el) => {
                          rowRefs.current.psw = el;
                        }}
                        className={`grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-2 transition-colors ${getRowTone(
                          'psw',
                        )}`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline justify-between gap-1 px-0.5">
                            <label
                              htmlFor="reg-psw"
                              className="text-[11px] sm:text-[12px] font-semibold text-slate-800 truncate flex items-center gap-1"
                            >
                              <span>Password yako</span>
                              {passwordDone && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </label>
                            <span className="text-[9px] sm:text-[10px] font-medium text-[#D14343] shrink-0">
                              required*
                            </span>
                          </div>
                          <div className="relative">
                            <input
                              ref={(el) => {
                                inputRefs.current.psw = el;
                              }}
                              id="reg-psw"
                              type={showPassword ? 'text' : 'password'}
                              name="psw"
                              minLength={4}
                              value={password}
                              onFocus={() => handleFieldFocus('psw')}
                              onChange={(e) => {
                                setPassword(e.target.value);
                                clearFieldError('psw');
                              }}
                              placeholder="****"
                              autoComplete="new-password"
                              required
                              className={`${inputBaseClass} pr-9 font-mono-num ${getInputTone(
                                password,
                                'psw',
                              )}`}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((prev) => !prev)}
                              aria-label={showPassword ? 'Ficha password' : 'Onyesha password'}
                              className={`absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full cursor-pointer touch-manipulation ${
                                password.length > 0 || errorField === 'psw'
                                  ? 'text-slate-600'
                                  : 'text-emerald-200'
                              }`}
                            >
                              {showPassword ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                          {errorField === 'psw' && (
                            <p className="text-[10.5px] font-bold text-rose-700 leading-tight px-1">
                              {formError}
                            </p>
                          )}
                        </div>

                        {renderPointer('psw')}

                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[10.5px] sm:text-[12px] text-slate-800 leading-[1.22] font-medium">
                            Weka password yoyote
                          </p>
                          <p className="text-[11.5px] sm:text-[13px] text-[#0C4A6E] leading-[1.2] font-extrabold">
                            Mfano:{' '}
                            <span className="font-mono-num tabular-nums text-[#0284C7]">12345</span>
                          </p>
                        </div>
                      </div>

                      {/* 5. Confirm Password (psw-confirm) */}
                      <div
                        ref={(el) => {
                          rowRefs.current['psw-confirm'] = el;
                        }}
                        className={`grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-2 transition-colors ${getRowTone(
                          'psw-confirm',
                        )}`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline justify-between gap-1 px-0.5">
                            <label
                              htmlFor="reg-psw-confirm"
                              className="text-[11px] sm:text-[12px] font-semibold text-slate-800 truncate flex items-center gap-1"
                            >
                              <span>Rudia password</span>
                              {confirmDone && (
                                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              )}
                            </label>
                            <span className="text-[9px] sm:text-[10px] font-medium text-[#D14343] shrink-0">
                              required*
                            </span>
                          </div>
                          <input
                            ref={(el) => {
                              inputRefs.current['psw-confirm'] = el;
                            }}
                            id="reg-psw-confirm"
                            type={showPassword ? 'text' : 'password'}
                            name="psw-confirm"
                            minLength={4}
                            value={confirmPassword}
                            onFocus={() => handleFieldFocus('psw-confirm')}
                            onChange={(e) => {
                              setConfirmPassword(e.target.value);
                              clearFieldError('psw-confirm');
                            }}
                            placeholder="****"
                            autoComplete="new-password"
                            required
                            className={`${inputBaseClass} font-mono-num ${getInputTone(
                              confirmPassword,
                              'psw-confirm',
                            )}`}
                          />
                          {errorField === 'psw-confirm' && (
                            <p className="text-[10.5px] font-bold text-rose-700 leading-tight px-1">
                              {formError}
                            </p>
                          )}
                        </div>

                        {renderPointer('psw-confirm')}

                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[10.5px] sm:text-[12px] text-slate-800 leading-[1.22] font-medium">
                            Weka tena password ile ile
                          </p>
                          <p className="text-[11.5px] sm:text-[13px] text-[#0C4A6E] leading-[1.2] font-extrabold">
                            Mfano:{' '}
                            <span className="font-mono-num tabular-nums text-[#0284C7]">12345</span>
                          </p>
                        </div>
                      </div>

                      {/* 6. Country (country) */}
                      <div className="grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-2 bg-white">
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline justify-between gap-1 px-0.5">
                            <label
                              htmlFor="reg-country"
                              className="text-[11px] sm:text-[12px] font-semibold text-slate-800 truncate flex items-center gap-1"
                            >
                              <span>Chagua taifa</span>
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            </label>
                            <span className="text-[9px] sm:text-[10px] font-medium text-[#D14343] shrink-0">
                              required*
                            </span>
                          </div>
                          <select
                            id="reg-country"
                            name="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full rounded-full bg-[#0369A1] text-white border border-[#075985] px-3 py-1.5 sm:py-2 text-[16px] sm:text-[13.5px] font-semibold outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                          >
                            {COUNTRY_OPTIONS.map((c) => (
                              <option key={c.name} value={c.name} className="bg-white text-slate-900">
                                {c.flag} {c.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <ArrowRight
                          className="w-4 h-4 text-[#0284C7] stroke-[2.5] shrink-0"
                          aria-hidden="true"
                        />

                        <div className="min-w-0 space-y-0.5">
                          <p className="text-[10.5px] sm:text-[12px] text-slate-800 leading-[1.22] font-medium">
                            Weka taifa lako
                          </p>
                          <p className="text-[11.5px] sm:text-[13px] text-[#0C4A6E] leading-[1.2] font-extrabold">
                            Mfano: <span className="text-[#0284C7]">Tanzania</span>
                          </p>
                        </div>
                      </div>

                      {/* 7. Agree Terms (agreeTerms) */}
                      <div
                        ref={(el) => {
                          rowRefs.current.agreeTerms = el;
                        }}
                        className={`grid grid-cols-[1.1fr_auto_1fr] gap-1.5 sm:gap-2.5 items-center px-2 sm:px-3 py-2.5 transition-colors ${
                          errorField === 'agreeTerms'
                            ? 'bg-rose-50 ring-2 ring-inset ring-rose-400'
                            : guidedField === 'agreeTerms'
                            ? 'bg-emerald-50/85'
                            : 'bg-emerald-50/35'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <label
                            htmlFor="reg-agree"
                            className="min-w-0 flex items-center gap-2 cursor-pointer select-none touch-manipulation min-h-[40px]"
                          >
                            <input
                              ref={(el) => {
                                inputRefs.current.agreeTerms = el;
                              }}
                              id="reg-agree"
                              type="checkbox"
                              name="agreeTerms"
                              value="YES"
                              checked={agreeTerms}
                              onChange={(e) => {
                                setAgreeTerms(e.target.checked);
                                clearFieldError('agreeTerms');
                              }}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                agreeTerms
                                  ? 'bg-[#4CAF50] border-[#4CAF50] text-white'
                                  : errorField === 'agreeTerms'
                                  ? 'bg-white border-rose-500'
                                  : 'bg-white border-[#4CAF50]'
                              }`}
                            >
                              {agreeTerms && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[11px] sm:text-[12px] text-slate-900 leading-[1.2] font-semibold">
                                Bonyeza kibox kukubali vigezo vya app
                              </span>
                              <span className="block text-[9px] sm:text-[10px] font-medium text-[#D14343] leading-none mt-0.5">
                                required*
                              </span>
                            </span>
                          </label>
                          {errorField === 'agreeTerms' && (
                            <p className="text-[10.5px] font-bold text-rose-700 leading-tight px-1">
                              {formError}
                            </p>
                          )}
                        </div>

                        {renderPointer('agreeTerms')}

                        <p className="text-[11px] sm:text-[12.5px] text-[#0C4A6E] font-extrabold leading-[1.22]">
                          {agreeTerms
                            ? 'Umekubali vigezo ✓'
                            : 'Weka tiki kwenye kiduara hiki'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Final SIGN UP Instruction */}
                  <div className="rounded-xl bg-amber-50 border border-amber-300/90 px-2.5 sm:px-3 py-2 text-center">
                    <p className="text-[12px] sm:text-[13px] text-slate-900 font-bold leading-snug">
                      Ukimaliza bonyeza neno{' '}
                      <span className="inline-block px-2 py-0.5 rounded-md bg-[#0369A1] text-amber-200 font-display font-extrabold text-[11px] tracking-wide align-middle mx-0.5">
                        SIGN UP
                      </span>{' '}
                      ili ukalipie upate akaunti verified
                    </p>
                  </div>
                </div>

                {/* Pinned Bottom SIGN UP Button (with bouncing finger once all fields are ready) */}
                <div className="shrink-0 border-t border-sky-100 bg-white px-3 sm:px-4 py-2 space-y-1">
                  {allReady && (
                    <div className="flex items-center justify-center gap-1.5 text-[#0369A1] text-xs font-extrabold">
                      <span className="inline-block animate-finger-down" aria-hidden="true">
                        👇
                      </span>
                      <span>Tayari! Bonyeza SIGN UP hapa chini sasa</span>
                      <span className="inline-block animate-finger-down" aria-hidden="true">
                        👇
                      </span>
                    </div>
                  )}
                  <button
                    type="submit"
                    name="sign_up_reg"
                    value="Sign up"
                    className="relative w-full py-3 px-4 min-h-[48px] rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] active:scale-[0.99] border border-sky-200/80 text-white font-display font-extrabold text-sm sm:text-base tracking-wide shadow-lg flex items-center justify-center gap-2 text-center transition-all cursor-pointer touch-manipulation whitespace-nowrap"
                  >
                    <span>SIGN UP</span>
                    <ArrowRight className="w-4 h-4 text-amber-200 shrink-0" />
                  </button>
                </div>
              </form>
            )}

            {/* 3. SALIO LAKO SUMMARY (from 3-line Menu) */}
            {modalType === 'balance_info' && (
              <div className="p-6 sm:p-7 space-y-5">
                <div className="text-center pb-3 border-b border-sky-100">
                  <h2 className="font-display font-extrabold text-xl text-[#0C4A6E]">
                    Salio Lako
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="rounded-2xl bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#38BDF8] border border-sky-200/50 p-4 text-white">
                    <div className="flex items-center gap-2 text-amber-200 text-xs font-medium">
                      <Wallet className="w-4 h-4 text-amber-200" />
                      <span>Salio la Sasa</span>
                    </div>
                    <p className="mt-1 font-mono-num font-extrabold text-2xl text-white">
                      TZS {currentBalance.toLocaleString('en-US')}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 text-slate-900">
                    <div className="flex items-center gap-2 text-emerald-800 text-xs font-medium">
                      <TrendingUp className="w-4 h-4 text-emerald-600" />
                      <span>Faida Halisi</span>
                    </div>
                    <p className="mt-1 font-mono-num font-bold text-xl text-emerald-950">
                      TZS {netProfit.toLocaleString('en-US')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onSwitchModal?.('withdrawal_denied')}
                    className="py-3 px-4 rounded-xl bg-gradient-to-b from-[#FDE047] via-[#F59E0B] to-[#EA580C] hover:from-[#FEF08A] hover:to-[#F97316] text-[#082F49] font-display font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    Toa Pesa
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartPosting?.();
                    }}
                    className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] text-white font-display font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Anza Kupost
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
