import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const OPEN_DELAY = 250;
const EASE = [0.7, 0, 0.2, 1] as const;

// Listens for the Join Form's "close the curtains" moment.
export const CURTAIN_EVENT = 'choir:curtain-close';

export function useCurtainOpen(): boolean {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOpen(true), OPEN_DELAY);
    return () => window.clearTimeout(id);
  }, []);
  return open;
}

export function useJoinCurtains(): boolean {
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    let reopen = 0;
    const on = () => {
      setClosed(true);
      reopen = window.setTimeout(() => setClosed(false), 2000);
    };
    window.addEventListener(CURTAIN_EVENT, on);
    return () => {
      window.removeEventListener(CURTAIN_EVENT, on);
      window.clearTimeout(reopen);
    };
  }, []);
  return closed;
}

const FOLD_STYLES: React.CSSProperties = {
  backgroundImage:
    'repeating-linear-gradient(90deg, rgba(0,0,0,0.38) 0 9px, rgba(255,255,255,0.05) 9px 13px, rgba(0,0,0,0.3) 13px 30px), linear-gradient(180deg, #6a1224, #5a0f1e 45%, #2e050b)',
  boxShadow: 'inset 0 0 60px rgba(0,0,0,0.7)',
};

const MOBILE_W = 24;
const DESKTOP_W = '9vw';

// One shared timing so both side curtains and the valance move exactly together.
const OPEN_TRANSITION = { duration: 2.2, ease: EASE, delay: 0.2 } as const;
const CLOSE_TRANSITION = { duration: 1.6, ease: EASE } as const;
const REDUCED_TRANSITION = { duration: 0.01, ease: 'linear' } as const;

function Panel({ side, open, closed }: { side: 'left' | 'right'; open: boolean; closed: boolean }) {
  const reduce = useReducedMotion();
  const isStart = side === 'left';
  // Closed: the two panels overlap and cover the screen. Open: a narrow strip at the edge.
  const targetW = closed || !open ? '50%' : `clamp(${MOBILE_W}px, ${DESKTOP_W}, 180px)`;
  const sway = reduce || closed || !open ? 0 : isStart ? 1.6 : -1.6;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 bottom-0 z-40 pointer-events-none"
      style={{
        [isStart ? 'left' : 'right']: 0,
        width: targetW,
        ...FOLD_STYLES,
      }}
      initial={{ width: '50%' }}
      animate={{ width: targetW, rotate: sway }}
      transition={reduce ? REDUCED_TRANSITION : closed || !open ? CLOSE_TRANSITION : OPEN_TRANSITION}
    >
      {/* gold fringe at the bottom */}
      <div
        className="absolute bottom-0 inset-x-0 h-4"
        style={{
          background:
            'repeating-linear-gradient(90deg, #c9a24a 0 3px, transparent 3px 7px), linear-gradient(180deg, #8f6e26, #c9a24a)',
          opacity: 0.9,
        }}
      />
      {/* tassel rope */}
      <div
        className="absolute top-[30%] inset-x-2 h-2 rounded-full"
        style={{
          background: 'linear-gradient(90deg, #8f6e26, #dcc078, #8f6e26)',
          boxShadow: '0 2px 6px rgba(0,0,0,0.6)',
        }}
      />
      <div
        className="absolute top-[30%] w-5 h-8 rounded-b-full"
        style={{
          background: 'linear-gradient(180deg, #dcc078, #8f6e26)',
          [isStart ? 'right' : 'left']: '-2px',
          top: 'calc(30% + 2px)',
        }}
      />
    </motion.div>
  );
}

export default function GlobalCurtains() {
  const open = useCurtainOpen();
  const closed = useJoinCurtains();
  const reduce = useReducedMotion();

  return (
    <>
      <Panel side="left" open={open} closed={closed} />
      <Panel side="right" open={open} closed={closed} />

      {/* valance across the top with gold trim */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-40 pointer-events-none velvet border-b-2 border-gold/60"
        style={{
          ...FOLD_STYLES,
          boxShadow: '0 6px 24px rgba(0,0,0,0.7)',
        }}
        initial={{ y: 0 }}
        animate={{ y: closed ? 0 : open ? '-46%' : 0 }}
        transition={reduce ? REDUCED_TRANSITION : closed || !open ? CLOSE_TRANSITION : OPEN_TRANSITION}
      >
        <div className="h-10 sm:h-14" />
        {/* scalloped bottom edge */}
        <div
          className="h-4 w-full"
          style={{
            background:
              'radial-gradient(circle at 12px -6px, transparent 14px, rgba(90,15,30,0.9) 14px) repeat-x',
            backgroundSize: '24px 16px',
          }}
        />
        {/* marquee bulbs under the valance */}
        <div className="absolute inset-x-0 -bottom-2 flex justify-around px-6">
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className="bulb"
              style={{ animationDelay: `${(i % 6) * 0.35}s`, transform: 'scale(0.8)' }}
            />
          ))}
        </div>
      </motion.div>
    </>
  );
}
