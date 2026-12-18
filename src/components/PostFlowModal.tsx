import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, X } from 'lucide-react';
import type { ProductItem } from '../data/products';
import { SOCIAL_NETWORKS, type SocialNetwork } from '../data/socialNetworks';
import type { Translations } from '../utils/i18n';

export type PostFlowStage = 'idle' | 'preloading' | 'selecting' | 'posting';

interface PostFlowModalProps {
  stage: PostFlowStage;
  product: ProductItem | null;
  selectedNetwork: SocialNetwork | null;
  currentBalance: number;
  t: Translations;
  onSelectNetwork: (network: SocialNetwork) => void;
  onClose: () => void;
}

const ModernRingLoader: React.FC<{ accentColor?: string }> = ({ accentColor = '#10B981' }) => (
  <div className="relative w-16 h-16 flex items-center justify-center" role="status" aria-label="Loading">
    <svg className="w-16 h-16 animate-spin-modern" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.14)" strokeWidth="4" />
      <path
        d="M 32 4 A 28 28 0 0 1 60 32"
        stroke={accentColor}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
    <svg className="absolute w-10 h-10 animate-spin-modern-reverse" viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="17" stroke="rgba(255,255,255,0.1)" strokeWidth="3.5" />
      <path
        d="M 22 5 A 17 17 0 0 1 39 22"
        stroke="#FBBF24"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
    <div className="absolute w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
  </div>
);

export const PostFlowModal: React.FC<PostFlowModalProps> = ({
  stage,
  product,
  selectedNetwork,
  currentBalance,
  t,
  onSelectNetwork,
  onClose,
}) => {
  const isOpen = stage !== 'idle' && product !== null;

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          key="post-flow-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65"
          onClick={stage === 'selecting' ? onClose : undefined}
        >
          {/* Stage 1: Pure modern loading icon with ZERO words */}
          {stage === 'preloading' && (
            <motion.div
              key="stage-preloading"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center p-7 rounded-3xl bg-[#0369A1]/95 border border-sky-200/50 shadow-2xl"
            >
              <ModernRingLoader accentColor="#7DD3FC" />
            </motion.div>
          )}

          {/* Stage 2: Social Media Picker with Calm "Salio lako" Frame at the Very Top */}
          {stage === 'selecting' && (
            <motion.div
              key="stage-selecting"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white border border-sky-200 shadow-2xl overflow-hidden"
            >
              {/* Very Top Calm & Refined Balance Frame ("Salio lako") */}
              <div className="px-4 pt-4 pb-3 bg-[#EAF6FF] border-b border-sky-100">
                <div className="flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] border border-sky-200/50 px-4 py-3 text-white shadow-sm">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-white/18 border border-white/25 flex items-center justify-center text-amber-200 shrink-0">
                      <Wallet className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-sky-50 leading-tight">
                        {t.balanceLabel}
                      </p>
                      <p className="font-mono-num text-base sm:text-lg font-extrabold text-white tracking-tight leading-tight mt-0.5">
                        TZS {currentBalance.toLocaleString('en-US')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Selected Product Summary */}
              <div className="px-5 py-3 border-b border-sky-100 bg-white">
                <p className="font-display font-bold text-sm sm:text-[15px] text-[#0C4A6E] truncate">
                  {product.name}
                </p>
              </div>

              {/* Social Media Network Icons Grid */}
              <div className="p-4 sm:p-5 grid grid-cols-3 sm:grid-cols-4 gap-3">
                {SOCIAL_NETWORKS.map((network) => (
                  <button
                    key={network.id}
                    type="button"
                    onClick={() => onSelectNetwork(network)}
                    className="group flex flex-col items-center gap-2 p-2.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    <span
                      className={`w-12 h-12 rounded-2xl ${network.bgClass} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                    >
                      {network.renderIcon('w-6 h-6')}
                    </span>
                    <span className="text-[11px] sm:text-xs font-medium text-slate-800 text-center leading-tight">
                      {network.name}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Stage 3: Modern loading animation WITH POSTING for 4 seconds */}
          {stage === 'posting' && (
            <motion.div
              key="stage-posting"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center gap-4 px-10 py-8 rounded-3xl bg-[#0369A1]/95 border border-sky-200/50 shadow-2xl"
            >
              <ModernRingLoader accentColor={selectedNetwork?.ringColor ?? '#7DD3FC'} />
              <span className="font-display font-extrabold text-base tracking-[0.2em] text-white">
                {t.postingWord}
              </span>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
