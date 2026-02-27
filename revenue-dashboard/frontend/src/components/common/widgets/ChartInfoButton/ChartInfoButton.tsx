import React, { useState, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { Info } from 'lucide-react';

export interface ChartInfoConfig {
  title: string;
  description: string;
  tip?: string;
}

interface ChartInfoButtonProps {
  info: ChartInfoConfig;
}

const TOOLTIP_WIDTH = 280;
const SCREEN_MARGIN = 8;
const HIDE_DELAY_MS = 120;

const ChartInfoButton: React.FC<ChartInfoButtonProps> = ({ info }) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const cancelHide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  const handleMouseEnter = useCallback(() => {
    cancelHide();
    if (!triggerRef.current) return;
    const r = triggerRef.current.getBoundingClientRect();
    const rawLeft = r.right - TOOLTIP_WIDTH;
    const left = Math.max(SCREEN_MARGIN, Math.min(rawLeft, window.innerWidth - TOOLTIP_WIDTH - SCREEN_MARGIN));
    setCoords({ top: r.bottom + 6, left });
    setVisible(true);
  }, [cancelHide]);

  const handleMouseLeave = useCallback(() => {
    hideTimer.current = setTimeout(() => setVisible(false), HIDE_DELAY_MS);
  }, []);

  const tooltip = visible
    ? ReactDOM.createPortal(
        <div
          onMouseEnter={cancelHide}
          onMouseLeave={handleMouseLeave}
          style={{ position: 'fixed', top: coords.top, left: coords.left, width: TOOLTIP_WIDTH, zIndex: 99999 }}
          className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
        >
          <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-100 bg-slate-50">
            <Info size={11} className="text-brand-600 flex-shrink-0" />
            <span className="text-xs font-bold text-slate-800">{info.title}</span>
          </div>
          <div className="px-3 py-2.5 space-y-2">
            <p className="text-xs text-slate-600 leading-relaxed">{info.description}</p>
            {info.tip && (
              <div className="flex items-start gap-1.5 p-2 bg-brand-50 rounded-lg border border-brand-100">
                <p className="text-xs text-brand-700 leading-snug">{info.tip}</p>
              </div>
            )}
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button
        ref={triggerRef}
        aria-label="Chart information"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all duration-150 cursor-default select-none"
      >
        <Info size={20} />
      </button>
      {tooltip}
    </>
  );
};

export default ChartInfoButton;
