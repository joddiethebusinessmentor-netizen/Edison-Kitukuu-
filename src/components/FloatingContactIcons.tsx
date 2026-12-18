import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, PhoneCall, Send, Users, X } from 'lucide-react';
import { getCommentsForLang, type SocialComment } from '../data/comments';
import type { AppLang, Translations } from '../utils/i18n';
import {
  NORMAL_CALL_NUMBER,
  NORMAL_CALL_URL,
  WHATSAPP_CHANNEL_URL,
  WHATSAPP_DIRECT_URL,
} from '../utils/config';

interface FloatingCommentsButtonProps {
  lang: AppLang;
  t: Translations;
  userName: string;
  isCommentsOpen: boolean;
  onSetCommentsOpen: (open: boolean) => void;
  isContactOpen: boolean;
  onSetContactOpen: (open: boolean) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'M';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export const FloatingContactIcons: React.FC<FloatingCommentsButtonProps> = React.memo(({
  lang,
  t,
  userName,
  isCommentsOpen,
  onSetCommentsOpen,
  isContactOpen,
  onSetContactOpen,
}) => {
  const [comments, setComments] = useState<SocialComment[]>([]);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (!isCommentsOpen) return;
    setComments((prev) => (prev.length > 0 ? prev : getCommentsForLang(lang)));
  }, [isCommentsOpen, lang]);

  useEffect(() => {
    if (comments.length > 0) {
      setComments(getCommentsForLang(lang));
      setLikedIds({});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;

    const newComment: SocialComment = {
      id: `user-${Date.now()}`,
      author: userName || 'Mwanachama',
      text: cleaned,
      timeAgo: '',
      likes: 1,
      avatarBg: 'bg-[#0284C7]',
    };

    setComments((prev) => [newComment, ...prev]);
    setLikedIds((prev) => ({ ...prev, [newComment.id]: true }));
    setDraft('');
  };

  return (
    <>
      {/* Bottom Left: Lightweight Composited Comment Button */}
      <div className="fixed bottom-5 left-5 z-40">
        <button
          type="button"
          onClick={() => onSetCommentsOpen(true)}
          aria-label={t.commentsTitle}
          className="relative w-15 h-15 sm:w-16 sm:h-16 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-full group"
        >
          {/* Single lightweight GPU-composited sonar ring */}
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full border-2 border-sky-400/75 animate-sonar-wave pointer-events-none"
          />

          {/* Main Luminous Cloud-Sky Comment Orb */}
          <span className="relative w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full bg-gradient-to-br from-[#7DD3FC] via-[#0EA5E9] to-[#0369A1] border-2 border-white/90 text-white flex items-center justify-center group-hover:scale-105 active:scale-95 transition-transform animate-msg-glow">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="relative z-10 w-7 h-7 sm:w-8 sm:h-8"
              aria-hidden="true"
            >
              <path
                d="M12 3C6.753 3 2.5 6.805 2.5 11.5c0 2.02.79 3.876 2.108 5.335-.252 1.484-.95 2.752-1.464 3.49a.45.45 0 0 0 .394.703c1.82-.09 3.595-.672 4.864-1.367A10.6 10.6 0 0 0 12 20c5.247 0 9.5-3.805 9.5-8.5S17.247 3 12 3Z"
                fill="currentColor"
              />
              <circle cx="8.25" cy="11.5" r="1.25" fill="#0284C7" />
              <circle cx="12" cy="11.5" r="1.25" fill="#0284C7" />
              <circle cx="15.75" cy="11.5" r="1.25" fill="#0284C7" />
            </svg>
          </span>

          {/* Twinkling Gold Spark Indicator */}
          <span
            aria-hidden="true"
            className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-amber-300 border-2 border-white animate-spark-twinkle pointer-events-none"
          />
        </button>
      </div>

      {/* Bottom Right: Customer Service 24/7 + Lightweight WhatsApp Floating Button */}
      <div className="fixed bottom-5 right-4 sm:right-5 z-40">
        <button
          type="button"
          onClick={() => onSetContactOpen(true)}
          aria-label={t.customerService247}
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full group"
        >
          {/* Crisp Label positioned to the LEFT side of the WhatsApp icon */}
          <span className="px-3.5 sm:px-4.5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] text-white border-2 border-sky-200 font-display font-extrabold text-xs sm:text-sm leading-tight whitespace-nowrap tracking-tight animate-wa-pill-glow">
            <span>{t.customerService247}</span>
          </span>

          {/* Vivid Emerald WhatsApp Orb with single lightweight GPU-composited pulse */}
          <span className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center rounded-full shrink-0">
            <span
              aria-hidden="true"
              className="absolute inset-1 rounded-full border-2 border-emerald-400/80 animate-sonar-wave pointer-events-none"
            />

            <span className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-gradient-to-br from-[#4ADE80] via-[#16A34A] to-[#0D7A38] border-2 border-white/90 text-white flex items-center justify-center group-hover:scale-105 active:scale-95 transition-transform animate-wa-glow">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="relative z-10 w-9 h-9 sm:w-10 sm:h-10"
                aria-hidden="true"
              >
                <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.008c0 1.766.461 3.49 1.337 5.01L2 22l5.122-1.343a9.97 9.97 0 0 0 4.909 1.292h.004c5.522 0 10.007-4.485 10.007-10.008 0-2.674-1.041-5.188-2.932-7.079A9.943 9.943 0 0 0 12.031 2Zm5.826 14.287c-.247.696-1.438 1.332-1.994 1.414-.51.076-1.155.108-1.864-.117-.43-.137-.981-.319-1.689-.624-2.972-1.283-4.913-4.274-5.061-4.472-.149-.198-1.208-1.607-1.208-3.066 0-1.458.764-2.176 1.036-2.473.272-.297.594-.371.792-.371.198 0 .396.002.569.01.183.009.427-.07.668.51.248.594.842 2.054.916 2.203.074.148.124.321.025.519-.099.198-.149.322-.297.495-.148.173-.312.386-.446.519-.148.148-.303.309-.13.606.173.297.769 1.269 1.651 2.055 1.135 1.012 2.092 1.326 2.389 1.474.297.149.47.124.643-.074.174-.198.743-.866.941-1.163.198-.297.396-.247.668-.148.273.099 1.733.817 2.03.965.297.149.495.223.569.347.074.124.074.718-.173 1.414Z" />
              </svg>
            </span>

            {/* Twinkling Live Dot */}
            <span
              aria-hidden="true"
              className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-lime-300 border-2 border-white animate-spark-twinkle pointer-events-none"
            />
          </span>
        </button>
      </div>

      {/* Contact Modal: WhatsApp Direct + Normal Phone Call + Official WhatsApp Channel */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65"
            onClick={() => onSetContactOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl bg-white border border-sky-200 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] px-5 py-4 flex items-center justify-between text-white">
                <div>
                  <h2 className="font-display font-extrabold text-base sm:text-lg tracking-tight">
                    {t.customerServiceTitle}
                  </h2>
                  <p className="text-xs text-sky-50 mt-0.5">
                    {t.customerServiceSub}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSetContactOpen(false)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full bg-white/18 hover:bg-white/28 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Action Buttons: WhatsApp Agent + Wasiliana nasi kawaida + WhatsApp Channel */}
              <div className="p-5 space-y-3">
                <a
                  href={WHATSAPP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onSetContactOpen(false)}
                  aria-label={t.contactAgentWhatsAppBtn}
                  className="w-full py-3.5 px-4 min-h-[54px] rounded-full bg-gradient-to-r from-[#16A34A] via-[#15803D] to-[#166534] hover:from-[#22C55E] hover:to-[#15803D] active:scale-[0.98] text-white font-display font-extrabold text-sm sm:text-base shadow-[0_10px_22px_-6px_rgba(22,163,74,0.5)] flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.008c0 1.766.461 3.49 1.337 5.01L2 22l5.122-1.343a9.97 9.97 0 0 0 4.909 1.292h.004c5.522 0 10.007-4.485 10.007-10.008 0-2.674-1.041-5.188-2.932-7.079A9.943 9.943 0 0 0 12.031 2Zm5.826 14.287c-.247.696-1.438 1.332-1.994 1.414-.51.076-1.155.108-1.864-.117-.43-.137-.981-.319-1.689-.624-2.972-1.283-4.913-4.274-5.061-4.472-.149-.198-1.208-1.607-1.208-3.066 0-1.458.764-2.176 1.036-2.473.272-.297.594-.371.792-.371.198 0 .396.002.569.01.183.009.427-.07.668.51.248.594.842 2.054.916 2.203.074.148.124.321.025.519-.099.198-.149.322-.297.495-.148.173-.312.386-.446.519-.148.148-.303.309-.13.606.173.297.769 1.269 1.651 2.055 1.135 1.012 2.092 1.326 2.389 1.474.297.149.47.124.643-.074.174-.198.743-.866.941-1.163.198-.297.396-.247.668-.148.273.099 1.733.817 2.03.965.297.149.495.223.569.347.074.124.074.718-.173 1.414Z" />
                  </svg>
                  <span className="text-center leading-tight">{t.contactAgentWhatsAppBtn}</span>
                </a>

                <a
                  href={NORMAL_CALL_URL}
                  onClick={() => onSetContactOpen(false)}
                  aria-label={`${t.contactNormalCallBtn} (${NORMAL_CALL_NUMBER})`}
                  className="w-full py-3.5 px-4 min-h-[54px] rounded-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] active:scale-[0.98] border-2 border-sky-200/80 text-white font-display font-extrabold text-sm sm:text-base shadow-[0_10px_22px_-8px_rgba(2,132,199,0.5)] flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/20 ring-1 ring-white/40 shrink-0">
                    <PhoneCall className="w-4 h-4 text-white stroke-[2.4]" aria-hidden="true" />
                  </span>
                  <span className="text-center leading-tight">{t.contactNormalCallBtn}</span>
                </a>

                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onSetContactOpen(false)}
                  aria-label={t.joinWhatsAppGroupBtn}
                  className="w-full py-3.5 px-4 min-h-[54px] rounded-full bg-gradient-to-r from-[#059669] via-[#10B981] to-[#14B8A6] hover:from-[#047857] hover:to-[#0D9488] active:scale-[0.98] border-2 border-emerald-200/80 text-white font-display font-extrabold text-sm sm:text-base shadow-[0_10px_22px_-8px_rgba(16,185,129,0.55)] flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/20 ring-1 ring-white/40 shrink-0">
                    <Users className="w-4 h-4 text-white stroke-[2.4]" aria-hidden="true" />
                  </span>
                  <span className="text-center leading-tight">{t.joinWhatsAppGroupBtn}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Social-Media-Style Comments Drawer / Modal */}
      <AnimatePresence>
        {isCommentsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/60"
            onClick={() => onSetCommentsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg h-[82vh] sm:h-[78vh] rounded-t-3xl sm:rounded-2xl bg-white border border-sky-200 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#38BDF8] text-white shrink-0">
                <h2 className="font-display font-bold text-sm sm:text-base text-white">
                  {t.commentsTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => onSetCommentsOpen(false)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/18 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3.5 bg-[#EAF6FF]">
                {comments.map((item) => {
                  const isLiked = !!likedIds[item.id];
                  const likeCount = item.likes + (isLiked && !item.id.startsWith('user-') ? 1 : 0);

                  return (
                    <div key={item.id} className="flex items-start gap-2.5">
                      <div
                        className={`w-8 h-8 rounded-full ${item.avatarBg} text-white font-display font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5 select-none`}
                      >
                        {getInitials(item.author)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="inline-block max-w-full rounded-2xl bg-white border border-sky-100 shadow-2xs px-3.5 py-2">
                          <p className="font-display font-bold text-xs text-[#0C4A6E] leading-tight">
                            {item.author}
                          </p>
                          <p className="text-[13px] text-slate-800 leading-snug mt-0.5 break-words">
                            {item.text}
                          </p>
                        </div>

                        <div className="mt-1 px-2 flex items-center gap-3.5 text-[11px] text-slate-500">
                          <button
                            type="button"
                            onClick={() => handleToggleLike(item.id)}
                            className={`inline-flex items-center gap-1 font-semibold transition-colors cursor-pointer ${
                              isLiked ? 'text-rose-600' : 'text-slate-500 hover:text-[#0284C7]'
                            }`}
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-600 text-rose-600' : ''}`}
                            />
                            <span className="font-mono-num">{likeCount}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handlePostComment}
                className="shrink-0 border-t border-sky-100 bg-white px-3.5 py-3 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-full bg-[#0284C7] text-white font-display font-bold text-[11px] flex items-center justify-center shrink-0">
                  {getInitials(userName || 'M')}
                </div>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t.commentPlaceholder}
                  className="flex-1 rounded-full bg-[#EAF6FF] border border-sky-200 px-4 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] hover:from-[#075985] hover:to-[#0284C7] disabled:opacity-45 text-white font-display font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer disabled:cursor-not-allowed shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.sendCommentBtn}</span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

FloatingContactIcons.displayName = 'FloatingContactIcons';
