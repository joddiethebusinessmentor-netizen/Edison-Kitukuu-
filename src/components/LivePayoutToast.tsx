import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { formatPayoutAlertMessage, type PayoutAlertItem } from '../data/payoutNotifications';
import type { AppLang } from '../utils/i18n';

interface LivePayoutToastProps {
  alert: PayoutAlertItem | null;
  lang: AppLang;
  onDismiss: () => void;
}

export const LivePayoutToast: React.FC<LivePayoutToastProps> = ({
  alert,
  lang,
  onDismiss,
}) => {
  return (
    <div className="fixed bottom-28 sm:bottom-32 left-0 right-0 z-[55] flex justify-center px-3 sm:px-4 pointer-events-none">
      <AnimatePresence mode="wait">
        {alert && (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: 42, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto relative overflow-hidden w-full max-w-md rounded-2xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] text-white border border-sky-200/70 shadow-[0_18px_44px_-12px_rgba(2,132,199,0.65),0_0_22px_-6px_rgba(56,189,248,0.4)] px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center gap-3"
          >
            {/* Gold Verification Badge */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-[#082F49] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(251,191,36,0.55)]">
              <CheckCircle2 className="w-5 h-5 stroke-[2.3]" />
            </div>

            {/* Payout Message */}
            <p className="flex-1 min-w-0 font-display font-bold text-xs sm:text-sm text-white leading-snug">
              {formatPayoutAlertMessage(alert, lang)}
            </p>

            {/* Close button */}
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close"
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
