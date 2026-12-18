/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  lazy,
  startTransition,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { MotionConfig } from 'motion/react';
import { PRODUCTS, type ProductItem } from './data/products';
import type { SocialNetwork } from './data/socialNetworks';
import { getLangForCountry, TRANSLATIONS } from './utils/i18n';
import { TopDashboard } from './components/TopDashboard';
import { WelcomeGate } from './components/WelcomeGate';
import { ProductCard } from './components/ProductCard';
import type { PostFlowStage } from './components/PostFlowModal';
import { TopNotification, type PostNotificationData } from './components/TopNotification';
import { LivePayoutToast } from './components/LivePayoutToast';
import { FloatingContactIcons } from './components/FloatingContactIcons';
import type { InfoModalType } from './components/DashboardModals';

const ProductDetailsModal = lazy(() =>
  import('./components/ProductDetailsModal').then((m) => ({
    default: m.ProductDetailsModal,
  }))
);
const PostFlowModal = lazy(() =>
  import('./components/PostFlowModal').then((m) => ({
    default: m.PostFlowModal,
  }))
);
const DashboardNoticeModal = lazy(() =>
  import('./components/DashboardModals').then((m) => ({
    default: m.DashboardNoticeModal,
  }))
);
import {
  createShuffledPayoutQueue,
  type PayoutAlertItem,
} from './data/payoutNotifications';
import {
  playPayoutNotificationSound,
  playRewardNotificationSound,
  primeAudioContext,
} from './utils/sound';
import {
  loadPersistedUserStateFromIDB,
  loadPersistedUserStateSync,
  pickBestPersistedState,
  savePersistedUserState,
  USER_STATE_STORAGE_KEY,
} from './utils/storage';

const STORAGE_LAST_FIRST_ID = 'bidhaahub_last_first_id_v2';
const WELCOME_COMPLETED_KEY = 'frusaweb_welcome_completed_v1';
const DEFAULT_USER_NAME = 'Mwanachama';
const DEFAULT_COUNTRY = 'Tanzania';
const DEFAULT_BALANCE = 0;
const DEFAULT_NET_PROFIT = 0;

function readWelcomeCompleted(): boolean {
  try {
    if (typeof window === 'undefined') return false;
    if (new URLSearchParams(window.location.search).get('autostart') === '1') {
      return true;
    }
    return window.localStorage.getItem(WELCOME_COMPLETED_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Full Fisher-Yates random shuffle so every new visit mixes all 198 products
 * across every category cleanly and never repeats the prior top item.
 */
function shuffleProductsFresh(items: ProductItem[]): ProductItem[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  try {
    const prevFirst = window.localStorage.getItem(STORAGE_LAST_FIRST_ID);
    if (prevFirst && String(arr[0]?.id) === prevFirst && arr.length > 1) {
      const swapIdx = 1 + Math.floor(Math.random() * (arr.length - 1));
      [arr[0], arr[swapIdx]] = [arr[swapIdx], arr[0]];
    }
    if (arr[0]) {
      window.localStorage.setItem(STORAGE_LAST_FIRST_ID, String(arr[0].id));
    }
  } catch {
    // Ignore storage errors
  }
  return arr;
}

export default function App() {
  // Synchronously restore earnings immediately while showing WelcomeGate first for new visitors
  const [initialPersisted] = useState(() => loadPersistedUserStateSync());
  const [hasEntered, setHasEntered] = useState<boolean>(() => readWelcomeCompleted());

  const [userName, setUserName] = useState<string>(
    () => initialPersisted?.userName || DEFAULT_USER_NAME
  );
  const [userCountry, setUserCountry] = useState<string>(
    () => initialPersisted?.userCountry || DEFAULT_COUNTRY
  );

  // Permanently accumulates & persists across reloads
  const [currentBalance, setCurrentBalance] = useState<number>(
    () => initialPersisted?.currentBalance ?? DEFAULT_BALANCE
  );
  const [netProfit, setNetProfit] = useState<number>(
    () => initialPersisted?.netProfit ?? DEFAULT_NET_PROFIT
  );
  const [balanceBumpKey, setBalanceBumpKey] = useState<number>(0);

  // Fresh randomly shuffled catalog per visit/refresh (234 unique real Marketplace products, steady while scrolling)
  const [shuffledProducts] = useState<ProductItem[]>(() => shuffleProductsFresh(PRODUCTS));

  const [renderedCount, setRenderedCount] = useState<number>(10);
  const [postedIds, setPostedIds] = useState<Set<number>>(() => new Set());
  const postedIdsRef = useRef<Set<number>>(postedIds);
  postedIdsRef.current = postedIds;

  // Post flow state machine
  const [postStage, setPostStage] = useState<PostFlowStage>('idle');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<SocialNetwork | null>(null);

  // Bottom reward notification state (stays visible for 7.5 seconds)
  const [notification, setNotification] = useState<PostNotificationData | null>(null);

  // Bottom live withdrawal payout toast (160 unique alerts, 7s visible -> 20s pause)
  const [livePayoutAlert, setLivePayoutAlert] = useState<PayoutAlertItem | null>(null);

  // Dashboard notice modals, Product details modal & Comments drawer
  const [noticeModal, setNoticeModal] = useState<InfoModalType>(null);
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(() => {
    if (typeof window === 'undefined') return null;
    const param = new URLSearchParams(window.location.search).get('bidhaa');
    if (!param) return null;
    return (
      PRODUCTS.find((p) => p.slug === param || String(p.id) === param) ?? null
    );
  });
  const [isCommentsOpen, setIsCommentsOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);

  const productsFeedRef = useRef<HTMLElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const flowTimerRef = useRef<number | null>(null);
  const notifTimerRef = useRef<number | null>(null);
  const payoutQueueRef = useRef<PayoutAlertItem[]>(createShuffledPayoutQueue());
  const payoutIdxRef = useRef<number>(0);
  const payoutHideTimerRef = useRef<number | null>(null);
  const hasPostNotifRef = useRef<boolean>(false);
  const hasHydratedDeepStorageRef = useRef<boolean>(false);
  const stateRef = useRef({
    userName,
    userCountry,
    currentBalance,
    netProfit,
  });

  useEffect(() => {
    stateRef.current = {
      userName,
      userCountry,
      currentBalance,
      netProfit,
    };
  }, [userName, userCountry, currentBalance, netProfit]);

  const activeLang = useMemo(
    () => (userCountry ? getLangForCountry(userCountry) : 'sw'),
    [userCountry]
  );
  const t = TRANSLATIONS[activeLang];

  // Restore & sync persisted balance from IndexedDB, Cache Storage, cookies & across tabs without ever overwriting with 0
  useEffect(() => {
    let cancelled = false;

    void loadPersistedUserStateFromIDB().then((deepState) => {
      if (cancelled) return;
      hasHydratedDeepStorageRef.current = true;

      const curr = stateRef.current;
      const best = pickBestPersistedState([
        deepState,
        initialPersisted,
        {
          userName: curr.userName || DEFAULT_USER_NAME,
          userCountry: curr.userCountry || DEFAULT_COUNTRY,
          currentBalance: curr.currentBalance,
          netProfit: curr.netProfit,
          updatedAt: Date.now(),
        },
      ]);

      if (!best) return;

      const resolvedBalance = Math.max(curr.currentBalance, best.currentBalance);
      const resolvedProfit = Math.max(curr.netProfit, best.netProfit);

      if (resolvedBalance !== curr.currentBalance || resolvedProfit !== curr.netProfit) {
        stateRef.current = {
          ...curr,
          currentBalance: resolvedBalance,
          netProfit: resolvedProfit,
        };
        setCurrentBalance(resolvedBalance);
        setNetProfit(resolvedProfit);
      }

      // Refresh all 4 durable layers (localStorage, 2-year cookie, IndexedDB, Cache Storage)
      if (resolvedBalance > 0 || resolvedProfit > 0 || deepState || initialPersisted) {
        savePersistedUserState({
          userName: curr.userName || best.userName || DEFAULT_USER_NAME,
          userCountry: curr.userCountry || best.userCountry || DEFAULT_COUNTRY,
          currentBalance: resolvedBalance,
          netProfit: resolvedProfit,
          updatedAt: Date.now(),
        });
      }
    });

    const handleStorageSync = (event: StorageEvent) => {
      if (event.key !== USER_STATE_STORAGE_KEY) return;
      const latest = loadPersistedUserStateSync();
      if (!latest) return;
      const curr = stateRef.current;
      const nextBalance = Math.max(curr.currentBalance, latest.currentBalance);
      const nextProfit = Math.max(curr.netProfit, latest.netProfit);
      setUserName(latest.userName || DEFAULT_USER_NAME);
      setUserCountry(latest.userCountry || DEFAULT_COUNTRY);
      setCurrentBalance(nextBalance);
      setNetProfit(nextProfit);
    };

    const flushOnLeave = () => {
      const curr = stateRef.current;
      if (!hasHydratedDeepStorageRef.current && curr.currentBalance === 0 && curr.netProfit === 0) {
        return;
      }
      savePersistedUserState({
        userName: curr.userName || DEFAULT_USER_NAME,
        userCountry: curr.userCountry || DEFAULT_COUNTRY,
        currentBalance: curr.currentBalance,
        netProfit: curr.netProfit,
        updatedAt: Date.now(),
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushOnLeave();
      }
    };

    window.addEventListener('storage', handleStorageSync);
    window.addEventListener('pagehide', flushOnLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      cancelled = true;
      window.removeEventListener('storage', handleStorageSync);
      window.removeEventListener('pagehide', flushOnLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [initialPersisted]);

  // Continuously persist earnings once deep storage hydration has completed (or immediately when > 0)
  useEffect(() => {
    if (!hasHydratedDeepStorageRef.current && currentBalance === 0 && netProfit === 0) {
      return;
    }
    savePersistedUserState({
      userName: userName || DEFAULT_USER_NAME,
      userCountry: userCountry || DEFAULT_COUNTRY,
      currentBalance,
      netProfit,
      updatedAt: Date.now(),
    });
  }, [userName, userCountry, currentBalance, netProfit]);

  // Non-blocking IntersectionObserver infinite batching (loads 10 cards smoothly ahead of viewport)
  useEffect(() => {
    if (renderedCount >= shuffledProducts.length) return;
    const sentinel = loadMoreRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      const timer = window.setTimeout(() => {
        startTransition(() => {
          setRenderedCount((prev) => Math.min(prev + 10, shuffledProducts.length));
        });
      }, 150);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startTransition(() => {
            setRenderedCount((prev) => Math.min(prev + 10, shuffledProducts.length));
          });
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [renderedCount, shuffledProducts.length]);

  useEffect(() => {
    hasPostNotifRef.current = Boolean(notification);
  }, [notification]);

  // Unlock Web Audio on first user touch/click/key
  useEffect(() => {
    const unlock = () => {
      primeAudioContext();
    };
    window.addEventListener('pointerdown', unlock, { passive: true, once: true });
    window.addEventListener('touchstart', unlock, { passive: true, once: true });
    window.addEventListener('keydown', unlock, { passive: true, once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Bottom live withdrawal alerts: visible 7s -> disappear -> wait 20s -> next alert
  useEffect(() => {
    let cancelled = false;
    let nextTimerId: number | null = null;

    const scheduleNext = (delayMs: number) => {
      if (cancelled) return;
      if (nextTimerId !== null) window.clearTimeout(nextTimerId);
      nextTimerId = window.setTimeout(triggerNextPayoutAlert, delayMs);
    };

    const triggerNextPayoutAlert = () => {
      if (cancelled) return;
      if (payoutIdxRef.current >= payoutQueueRef.current.length) return;

      if ((typeof document !== 'undefined' && document.hidden) || hasPostNotifRef.current) {
        scheduleNext(20000);
        return;
      }

      const nextAlert = payoutQueueRef.current[payoutIdxRef.current];
      payoutIdxRef.current += 1;

      setLivePayoutAlert(nextAlert);
      playPayoutNotificationSound();

      if (payoutHideTimerRef.current !== null) {
        window.clearTimeout(payoutHideTimerRef.current);
      }
      payoutHideTimerRef.current = window.setTimeout(() => {
        if (cancelled) return;
        setLivePayoutAlert((curr) => (curr && curr.id === nextAlert.id ? null : curr));
        scheduleNext(20000);
      }, 7000);
    };

    scheduleNext(20000);

    return () => {
      cancelled = true;
      if (nextTimerId !== null) window.clearTimeout(nextTimerId);
      if (payoutHideTimerRef.current !== null) {
        window.clearTimeout(payoutHideTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (flowTimerRef.current !== null) window.clearTimeout(flowTimerRef.current);
      if (notifTimerRef.current !== null) window.clearTimeout(notifTimerRef.current);
      if (payoutHideTimerRef.current !== null) window.clearTimeout(payoutHideTimerRef.current);
    };
  }, []);

  const handleStartPosting = useCallback(() => {
    if (productsFeedRef.current) {
      productsFeedRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handlePostClick = useCallback((product: ProductItem) => {
    if (postedIdsRef.current.has(product.id)) return;
    primeAudioContext();
    if (flowTimerRef.current !== null) {
      window.clearTimeout(flowTimerRef.current);
    }

    setActiveProduct(product);
    setSelectedNetwork(null);
    setPostStage('preloading');

    flowTimerRef.current = window.setTimeout(() => {
      setPostStage('selecting');
    }, 1000);
  }, []);

  const handleSelectNetwork = useCallback(
    (network: SocialNetwork) => {
      if (!activeProduct) return;
      primeAudioContext();

      if (flowTimerRef.current !== null) {
        window.clearTimeout(flowTimerRef.current);
      }

      const postedProduct = activeProduct;
      setSelectedNetwork(network);
      setPostStage('posting');

      flowTimerRef.current = window.setTimeout(() => {
        setPostStage('idle');
        setActiveProduct(null);
        setSelectedNetwork(null);

        setPostedIds((prev) => {
          const next = new Set(prev);
          next.add(postedProduct.id);
          return next;
        });

        const latest = stateRef.current;
        const nextBalance = latest.currentBalance + postedProduct.payout;
        const nextProfit = latest.netProfit + postedProduct.payout;

        stateRef.current = {
          ...latest,
          currentBalance: nextBalance,
          netProfit: nextProfit,
        };

        setCurrentBalance(nextBalance);
        setNetProfit(nextProfit);
        setBalanceBumpKey((prev) => prev + 1);

        savePersistedUserState({
          userName: latest.userName || DEFAULT_USER_NAME,
          userCountry: latest.userCountry || DEFAULT_COUNTRY,
          currentBalance: nextBalance,
          netProfit: nextProfit,
          updatedAt: Date.now(),
        });

        playRewardNotificationSound();
        setLivePayoutAlert(null);

        const nextNotif: PostNotificationData = {
          id: Date.now(),
          productName: postedProduct.name,
          network,
          payout: postedProduct.payout,
        };
        setNotification(nextNotif);

        if (notifTimerRef.current !== null) {
          window.clearTimeout(notifTimerRef.current);
        }
        notifTimerRef.current = window.setTimeout(() => {
          setNotification((curr) => (curr && curr.id === nextNotif.id ? null : curr));
        }, 7500);
      }, 4000);
    },
    [activeProduct]
  );

  const handleClosePostModal = useCallback(() => {
    if (flowTimerRef.current !== null) {
      window.clearTimeout(flowTimerRef.current);
    }
    setPostStage('idle');
    setActiveProduct(null);
    setSelectedNetwork(null);
  }, []);

  const handleOpenCreateAccount = useCallback(() => setNoticeModal('create_account_info'), []);
  const handleOpenWithdrawal = useCallback(() => setNoticeModal('withdrawal_denied'), []);
  const handleOpenBalance = useCallback(() => setNoticeModal('balance_info'), []);
  const handleOpenComments = useCallback(() => setIsCommentsOpen(true), []);
  const handleOpenContact = useCallback(() => setIsContactOpen(true), []);

  const total = shuffledProducts.length;
  const visibleLimit = Math.min(renderedCount, total);
  const { leftSlots, rightSlots } = useMemo(() => {
    const left: number[] = [];
    const right: number[] = [];
    for (let i = 0; i < visibleLimit; i++) {
      if (i % 2 === 0) left.push(i);
      else right.push(i);
    }
    return { leftSlots: left, rightSlots: right };
  }, [visibleLimit]);

  const handleEnterSite = useCallback((enteredName: string, enteredCountry: string) => {
    setUserName(enteredName);
    setUserCountry(enteredCountry);
    setHasEntered(true);
    try {
      window.localStorage.setItem(WELCOME_COMPLETED_KEY, '1');
    } catch {
      // ignore storage errors
    }
    const curr = stateRef.current;
    savePersistedUserState({
      userName: enteredName,
      userCountry: enteredCountry,
      currentBalance: curr.currentBalance,
      netProfit: curr.netProfit,
      updatedAt: Date.now(),
    });
  }, []);

  const handleChangeCountry = useCallback(() => {
    setHasEntered(false);
  }, []);

  if (!hasEntered) {
    return (
      <WelcomeGate
        initialName={userName === DEFAULT_USER_NAME ? '' : userName}
        initialCountry=""
        onEnter={handleEnterSite}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div dir={t.dir} className="min-h-screen bg-[linear-gradient(180deg,#D8F0FF_0%,#ECF7FF_42%,#F7FCFF_100%)] pb-36">
        {/* Bottom Reward Notification Banner (stays visible for 7.5 seconds) */}
        <TopNotification
          notification={notification}
          t={t}
          onDismiss={() => setNotification(null)}
        />

        {/* Bottom Live Random Non-Repeating Withdrawal Payout Notification (every 20s, visible 7s) */}
        <LivePayoutToast
          alert={notification ? null : livePayoutAlert}
          lang={activeLang}
          onDismiss={() => setLivePayoutAlert(null)}
        />

        {/* Sticky Top Dashboard with Menu, FRUSAHUB, Clock, Symmetrical Banking Dock & Action Bar */}
        <TopDashboard
          userName={userName}
          currentBalance={currentBalance}
          netProfit={netProfit}
          balanceBumpKey={balanceBumpKey}
          t={t}
          onOpenCreateAccount={handleOpenCreateAccount}
          onOpenWithdrawal={handleOpenWithdrawal}
          onOpenBalance={handleOpenBalance}
          onStartPosting={handleStartPosting}
          onOpenComments={handleOpenComments}
          onOpenContact={handleOpenContact}
          onChangeCountry={handleChangeCountry}
        />

        {/* 231 Unique Real Marketplace Products in Smooth Native 2-Column Staggered Feed */}
        <main
          id="products-feed"
          ref={productsFeedRef}
          className="w-full max-w-5xl mx-auto px-2.5 sm:px-6 pt-3.5 sm:pt-5 overflow-x-clip scroll-mt-60"
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-6 items-start">
            {/* Left Column */}
            <div className="flex flex-col gap-3.5 sm:gap-6">
              {leftSlots.map((slotIndex) => {
                const product = shuffledProducts[slotIndex];
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    slotIndex={slotIndex}
                    isPosted={postedIds.has(product.id)}
                    t={t}
                    onPostClick={handlePostClick}
                    onSeeDetails={setDetailProduct}
                  />
                );
              })}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-3.5 sm:gap-6 pt-6 sm:pt-10">
              {rightSlots.map((slotIndex) => {
                const product = shuffledProducts[slotIndex];
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    slotIndex={slotIndex}
                    isPosted={postedIds.has(product.id)}
                    t={t}
                    onPostClick={handlePostClick}
                    onSeeDetails={setDetailProduct}
                  />
                );
              })}
            </div>
          </div>

          {visibleLimit < total && <div ref={loadMoreRef} aria-hidden="true" className="h-12 w-full" />}
        </main>

        {/* Lazy-loaded Product Details Modal */}
        {detailProduct && (
          <Suspense fallback={null}>
            <ProductDetailsModal
              product={detailProduct}
              isPosted={postedIds.has(detailProduct.id)}
              t={t}
              onClose={() => setDetailProduct(null)}
              onPostClick={(prod) => {
                setDetailProduct(null);
                handlePostClick(prod);
              }}
            />
          </Suspense>
        )}

        {/* Lazy-loaded POST Flow Modal */}
        {postStage !== 'idle' && (
          <Suspense fallback={null}>
            <PostFlowModal
              stage={postStage}
              product={activeProduct}
              selectedNetwork={selectedNetwork}
              currentBalance={currentBalance}
              t={t}
              onSelectNetwork={handleSelectNetwork}
              onClose={handleClosePostModal}
            />
          </Suspense>
        )}

        {/* Lazy-loaded Dashboard Modals (Toa Pesa, FUNGUA AKAUNTI, Salio Lako) */}
        {noticeModal && (
          <Suspense fallback={null}>
            <DashboardNoticeModal
              modalType={noticeModal}
              userName={userName}
              currentBalance={currentBalance}
              netProfit={netProfit}
              t={t}
              onClose={() => setNoticeModal(null)}
              onSwitchModal={setNoticeModal}
              onStartPosting={handleStartPosting}
            />
          </Suspense>
        )}

        {/* Floating Bottom-Left Comments Icon + Bottom-Right WhatsApp Contact Modal Trigger */}
        <FloatingContactIcons
          lang={activeLang}
          t={t}
          userName={userName}
          isCommentsOpen={isCommentsOpen}
          onSetCommentsOpen={setIsCommentsOpen}
          isContactOpen={isContactOpen}
          onSetContactOpen={setIsContactOpen}
        />
      </div>
    </MotionConfig>
  );
}
