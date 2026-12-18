import React, { useCallback, useState } from 'react';
import { Check, Eye, Package } from 'lucide-react';
import type { ProductItem } from '../data/products';
import type { Translations } from '../utils/i18n';

interface ProductCardProps {
  product: ProductItem;
  slotIndex: number;
  isPosted: boolean;
  t: Translations;
  onPostClick: (product: ProductItem) => void;
  onSeeDetails: (product: ProductItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product, slotIndex, isPosted, t, onPostClick, onSeeDetails }) => {
    const isAboveFold = slotIndex < 6;
    const [retryCount, setRetryCount] = useState(0);
    const [imgFailed, setImgFailed] = useState(false);

    const handleImageError = useCallback(() => {
      if (retryCount < 1) {
        setRetryCount((c) => c + 1);
      } else {
        setImgFailed(true);
      }
    }, [retryCount]);

    const imgSrc = retryCount > 0 ? `${product.image}?r=${retryCount}` : product.image;

    return (
      <article
        className={`flex flex-col h-full rounded-[20px] bg-white border border-sky-200/90 shadow-[0_6px_18px_-10px_rgba(2,132,199,0.25)] p-1.5 sm:p-2 overflow-hidden [contain:layout_style] ${
          isAboveFold ? '' : 'product-card-opt'
        }`}
      >
        {/* Instant 1:1 Product Photo (zero per-card state re-renders on load) */}
        <button
          type="button"
          onClick={() => onSeeDetails(product)}
          aria-label={`See details for ${product.name}`}
          className="relative w-full aspect-square rounded-[13px] bg-white border border-sky-100 overflow-hidden cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {product.image && !imgFailed ? (
            <img
              src={imgSrc}
              alt={product.name}
              width={420}
              height={420}
              loading={isAboveFold ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={slotIndex < 4 ? 'high' : isAboveFold ? 'auto' : 'low'}
              onError={handleImageError}
              className="w-full h-full object-contain bg-white"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-sky-50/70 text-slate-400 p-3 text-center">
              <Package className="w-8 h-8 text-sky-300" aria-hidden="true" />
              <span className="text-[11px] font-medium text-slate-500 line-clamp-2">
                {product.name}
              </span>
            </div>
          )}
        </button>

        {/* Product Body: Name + Cloud-Sky See Details + Sky Blue POST */}
        <div className="flex flex-col flex-1 justify-between px-1.5 sm:px-2 pt-2.5 pb-1 gap-2 bg-white">
          <h2 className="font-display font-semibold text-xs sm:text-[15px] text-[#0C4A6E] leading-snug line-clamp-2 min-h-[2.05rem] sm:min-h-[2.6rem]">
            {product.name}
          </h2>

          <div className="flex flex-col gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={() => onSeeDetails(product)}
              className="w-full py-1.5 sm:py-2 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 active:scale-[0.98] text-[#0369A1] border border-sky-200/90 hover:border-sky-300 font-display font-bold text-[11px] sm:text-xs tracking-wide flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Eye className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
              <span>{t.seeDetailsBtn}</span>
            </button>

            {isPosted ? (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300/80 font-display font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-1.5 cursor-not-allowed select-none whitespace-nowrap"
              >
                <Check className="w-4 h-4 stroke-[2.6] shrink-0" />
                <span>{t.postedBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onPostClick(product)}
                className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] active:scale-[0.98] text-white font-display font-bold text-xs sm:text-sm tracking-wide shadow-xs transition-colors duration-150 cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 whitespace-nowrap"
              >
                {t.postBtn}
              </button>
            )}
          </div>
        </div>
      </article>
    );
  }
);

ProductCard.displayName = 'ProductCard';
