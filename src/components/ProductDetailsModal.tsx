import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
  Tag,
  Link2,
  Check,
  Sparkles,
  Send,
} from 'lucide-react';
import type { ProductItem } from '../data/products';
import type { Translations } from '../utils/i18n';

interface ProductDetailsModalProps {
  product: ProductItem | null;
  isPosted: boolean;
  t: Translations;
  onClose: () => void;
  onPostClick: (product: ProductItem) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  isPosted,
  t,
  onClose,
  onPostClick,
}) => {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [product]);

  const productLink = product
    ? `${typeof window !== 'undefined' ? window.location.origin : 'https://bidhaahub.site'}/?bidhaa=${product.slug}`
    : '';

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/65"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg max-h-[90vh] rounded-t-3xl sm:rounded-2xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] text-white shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-amber-200 shrink-0" />
                <h2 className="font-display font-extrabold text-sm sm:text-base tracking-tight truncate">
                  Maelezo ya Bidhaa
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Funga"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer touch-manipulation shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 space-y-4">
              {/* Top Product Summary: Framed Photo + Title + Price + Payout */}
              <div className="flex gap-3.5 items-start">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-white border border-slate-200/90 shadow-xs shrink-0 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    width={420}
                    height={420}
                    decoding="async"
                    className="w-full h-full object-contain bg-white"
                  />
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-900 leading-snug">
                    {product.name}
                  </h3>

                  {/* Market Price */}
                  <div className="rounded-xl bg-amber-50/90 border border-amber-200/90 px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-900/80">
                      <Tag className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{t.marketPriceLabel}</span>
                    </div>
                    <p className="mt-0.5 font-mono-num font-extrabold text-base sm:text-lg text-slate-950">
                      TZS {product.price.toLocaleString('en-US')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sifa za Bidhaa */}
              <div className="rounded-2xl bg-[#EAF6FF] border border-sky-200/85 p-3.5 sm:p-4 space-y-2.5">
                <h4 className="font-display font-extrabold text-xs sm:text-sm text-[#0C4A6E] uppercase tracking-wide">
                  {t.productSpecsTitle}
                </h4>
                <ul className="space-y-2">
                  {product.specs.map((spec, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-[13.5px] text-slate-800 leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Matumizi ya Bidhaa */}
              <div className="rounded-2xl bg-sky-50/75 border border-sky-200/80 p-3.5 sm:p-4 space-y-1.5">
                <h4 className="font-display font-extrabold text-xs sm:text-sm text-[#0C4A6E] uppercase tracking-wide">
                  Matumizi ya Bidhaa
                </h4>
                <p className="text-xs sm:text-[13.5px] text-slate-800 leading-relaxed">
                  {product.usage}
                </p>
              </div>

              {/* Link ya Bidhaa (Display only, no copy button) */}
              <div className="rounded-2xl bg-white border border-sky-200/85 p-3.5 space-y-2 shadow-xs">
                <span className="inline-flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-sm text-[#0C4A6E]">
                  <Link2 className="w-4 h-4 text-[#0284C7] shrink-0" />
                  <span>Link ya Bidhaa</span>
                </span>
                <div className="rounded-xl bg-[#EAF6FF] border border-sky-100 px-3 py-2 text-[11px] sm:text-xs font-mono text-slate-700 break-all select-none">
                  {productLink}
                </div>
              </div>
            </div>

            {/* Bottom Fixed POST Action */}
            <div className="shrink-0 border-t border-sky-100 bg-white px-4 sm:px-5 py-3.5">
              {isPosted ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full py-3.5 px-5 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 font-display font-extrabold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 cursor-not-allowed select-none"
                >
                  <Check className="w-5 h-5 stroke-[2.6]" />
                  <span>{t.postedBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onPostClick(product)}
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] active:scale-[0.98] text-white font-display font-extrabold text-sm sm:text-base tracking-wide shadow-[0_10px_24px_-6px_rgba(2,132,199,0.5)] flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{t.postBtn}</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
