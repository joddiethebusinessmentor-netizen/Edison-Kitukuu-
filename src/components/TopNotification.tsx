import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import type { SocialNetwork } from '../data/socialNetworks';
import type { Translations } from '../utils/i18n';

export interface PostNotificationData {
  id: number;
  productName: string;
  network: SocialNetwork;
  payout: number;
}

interface TopNotificationProps {
  notification: PostNotificationData | null;
  t: Translations;
  onDismiss: () => void;
}

export const TopNotification: React.FC<TopNotificationProps> = ({
  notification,
  t,
  onDismiss,
}) => {
  return (
    <div className="fixed top-3 sm:top-4 left-0 right-0 z-[60] flex justify-center px-3 sm:px-4 pointer-events-none">
      <AnimatePresence mode="wait">
        {notification && (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: -48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -36, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto w-full max-w-lg rounded-2xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] text-white border border-sky-200/60 shadow-[0_20px_50px_-12px_rgba(2,132,199,0.6)] p-3.5 sm:p-4 flex items-center gap-3.5"
          >
            <div
              className={`w-12 h-12 rounded-xl ${notification.network.bgClass} text-white flex items-center justify-center shrink-0 shadow-md ring-2 ring-white/20`}
            >
              {notification.network.renderIcon('w-6 h-6')}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs sm:text-sm font-medium text-white leading-snug">
                <span className="font-display font-bold text-amber-300">{t.congratsWord}</span>{' '}
                {t.postedOnFormat(notification.productName, notification.network.name)}
              </p>
              <div className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm font-mono-num font-bold text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{t.paidAmountFormat(notification.payout.toLocaleString('en-US'))}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Close"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
