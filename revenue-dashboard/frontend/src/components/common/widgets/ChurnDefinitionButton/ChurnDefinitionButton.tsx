import React, { useState, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { Info, CheckCircle2, XCircle, RefreshCw, CalendarClock } from 'lucide-react';
import { getChurnDefinition } from '@/config/churnDefinition';

interface ChurnDefinitionButtonProps {
  buName?: string | null;
  productName?: string | null;
}

const TOOLTIP_WIDTH = 541;
const SCREEN_MARGIN = 8;
const HIDE_DELAY_MS = 120; // grace period so small mouse movements don't flicker

const ChurnDefinitionButton: React.FC<ChurnDefinitionButtonProps> = ({ buName, productName }) => {
  const def = getChurnDefinition(buName, productName);
  const triggerRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const [statusFlipNote, filterNote] = def.note
    ? def.note.split('\n\n')
    : [undefined, undefined];

  const cancelHide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  const handleMouseEnter = useCallback(() => {
    cancelHide();
    if (!triggerRef.current) return;
    const r = triggerRef.current.getBoundingClientRect();
    const left = r.right + 8;
    const top = Math.min(
      r.top + r.height / 2,
      window.innerHeight - TOOLTIP_WIDTH / 2 - SCREEN_MARGIN
    );
    setCoords({ top, left });
    setVisible(true);
  }, [cancelHide]);

  const handleMouseLeave = useCallback(() => {
    hideTimer.current = setTimeout(() => setVisible(false), HIDE_DELAY_MS);
  }, []);

  const [statusFlip, filter] = [statusFlipNote, filterNote];

  const tooltip = visible
    ? ReactDOM.createPortal(
        <div
          onMouseEnter={cancelHide}
          onMouseLeave={handleMouseLeave}
          style={{ position: 'fixed', top: coords.top, left: coords.left, width: TOOLTIP_WIDTH, height: TOOLTIP_WIDTH, zIndex: 99999, transform: 'translateY(-50%)', overflowY: 'auto' }}
          className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50">
            <Info size={21} className="text-brand-600 flex-shrink-0" />
            <span className="text-base font-bold text-slate-800">{def.title}</span>
          </div>

          <div className="px-6 py-5 space-y-5">

            {/* Active / Churned */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                <CheckCircle2 size={21} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-emerald-800">Active</p>
                  <p className="text-sm text-emerald-700 leading-snug mt-0.5">Had revenue in the latest month</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-rose-50 rounded-lg border border-rose-100">
                <XCircle size={21} className="text-rose-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-rose-800">Churned</p>
                  <p className="text-sm text-rose-700 leading-snug mt-0.5">No revenue in the latest month</p>
                </div>
              </div>
            </div>

            {/* Churn rate */}
            <p className="text-sm text-slate-600 leading-snug">
              <span className="font-semibold text-slate-700">Churn rate</span> % of all customers currently labelled Churned.
            </p>

            <div className="border-t border-slate-100" />

            {/* Status-flip */}
            {statusFlip && (
              <div className="flex items-start gap-3">
                <RefreshCw size={19} className="text-slate-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-500 leading-snug">{statusFlip}</p>
              </div>
            )}

            {/* Filter caveat */}
            {filter && (
              <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100">
                <CalendarClock size={21} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-800 leading-snug">{filter}</p>
              </div>
            )}

          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <div
        ref={triggerRef}
        role="button"
        aria-label="How churn is defined"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:text-brand-700 hover:bg-brand-50/60 transition-all duration-150 whitespace-nowrap cursor-default select-none"
      >
        <Info size={18} className="flex-shrink-0" />
        <span className="text-xl font-semibold">Churn Definition</span>
      </div>
      {tooltip}
    </>
  );
};

export default ChurnDefinitionButton;
