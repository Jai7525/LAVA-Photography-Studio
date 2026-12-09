import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsapSetup';
import './FocusCursor.css';

export default function FocusCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState('default'); // 'default' | 'bracket' | 'hidden'
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3.out' });

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target;
      if (!target || !(target instanceof Element)) return;

      if (target.closest('input, textarea, select')) {
        setMode('hidden');
        setLabel('');
        return;
      }

      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor');
        setMode('bracket');
        setLabel(type === 'book' ? 'Book' : 'View');
      } else {
        setMode('default');
        setLabel('');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={`focus-cursor focus-cursor--${mode}`}
      aria-hidden="true"
    >
      <span className="focus-cursor__ring" />
      <span className="focus-cursor__brackets">
        <i className="b-tl" />
        <i className="b-tr" />
        <i className="b-bl" />
        <i className="b-br" />
      </span>
      {label && <span className="focus-cursor__label">{label}</span>}
    </div>
  );
}
