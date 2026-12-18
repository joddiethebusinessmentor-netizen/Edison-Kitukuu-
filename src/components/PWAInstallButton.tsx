import React, { useState } from 'react';
import { Download, Smartphone, X, Share, MoreVertical, CheckCircle2 } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { Translations } from '../utils/i18n';

interface PWAInstallButtonProps {
  variant?: 'action' | 'drawer';
  t: Translations;
  onAction?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = React.memo(
  ({ variant = 'action', t, onAction }) => {
    const { isInstalled, isIOS, isInstalling, install } = usePWAInstall();
    const [showGuide, setShowGuide] = useState(false);

    // Automatically hide when running as an installed standalone app
    if (isInstalled) {
      return null;
    }

    const handleDownloadClick = async () => {
      const result = await install();
      if (result === 'installed') {
        onAction?.();
        return;
      }
      if (result === 'manual_guide') {
        setShowGuide(true);
      }
    };

    return (
      <>
        {variant === 'action' ? (
          <button
            type="button"
            onClick={handleDownloadClick}
            disabled={isInstalling}
            className="flex-1 min-w-0 h-[46px] sm:h-[50px] inline-flex items-center justify-center gap-2 px-3 sm:px-5 rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#14B8A6] hover:from-[#047857] hover:to-[#0D9488] active:scale-[0.98] disabled:opacity-75 border-2 border-emerald-200/80 text-white font-display font-extrabold text-[11.5px] min-[390px]:text-xs sm:text-sm tracking-tight shadow-[0_10px_22px_-8px_rgba(16,185,129,0.55)] transition-all whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/20 ring-1 ring-white/40 shrink-0">
              <Download className="w-4 h-4 text-white stroke-[2.5]" aria-hidden="true" />
            </span>
            <span className="truncate">
              {isInstalling ? t.downloadingAppBtn : t.downloadAppBtn}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleDownloadClick}
            disabled={isInstalling}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-950 font-display font-bold text-sm transition-colors cursor-pointer text-left border border-emerald-200/80"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-[#059669] to-[#14B8A6] text-white shrink-0">
              <Download className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </span>
            <span>{isInstalling ? t.downloadingAppBtn : t.downloadAppBtn}</span>
          </button>
        )}

        {/* Fallback modal ONLY for browsers that block native 1-tap prompt (e.g. iOS Safari or in-app WebView) */}
        {showGuide && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/65"
            onClick={() => setShowGuide(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] px-5 py-3.5 text-white flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-amber-200 shrink-0" />
                  <h3 className="font-display font-extrabold text-base tracking-tight">
                    {t.pwaInstallTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                {isIOS ? (
                  <ol className="space-y-3 text-sm text-slate-700 font-medium">
                    <li className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-sky-100 text-[#0369A1] font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <span>
                        {t.pwaIosStep1}{' '}
                        <Share className="inline w-4 h-4 text-[#0284C7] -mt-0.5" />
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-sky-100 text-[#0369A1] font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <span>{t.pwaIosStep2}</span>
                    </li>
                  </ol>
                ) : (
                  <ol className="space-y-3 text-sm text-slate-700 font-medium">
                    <li className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-sky-100 text-[#0369A1] font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <span>
                        {t.pwaAndroidStep1}{' '}
                        <MoreVertical className="inline w-4 h-4 text-slate-900 -mt-0.5" />
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-sky-100 text-[#0369A1] font-display font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <span>{t.pwaAndroidStep2}</span>
                    </li>
                  </ol>
                )}

                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] text-white font-display font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-200" />
                  <span>{t.okBtn}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }
);

PWAInstallButton.displayName = 'PWAInstallButton';
