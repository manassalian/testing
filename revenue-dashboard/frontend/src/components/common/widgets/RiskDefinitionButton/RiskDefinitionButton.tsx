import React, { useState, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { Info } from 'lucide-react';
import { RISK_BUCKETS, CHURN_BUCKET_DEFINITION } from '@/config/churnBucketDefinition';

const TOOLTIP_WIDTH = 620;
const SCREEN_MARGIN = 8;
const HIDE_DELAY_MS = 120;

const RiskDefinitionButton: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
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

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; border: string; icon: string; text: string }> = {
      rose: {
        bg: 'bg-rose-50',
        border: 'border-rose-100',
        icon: 'text-rose-500',
        text: 'text-rose-800',
      },
      amber: {
        bg: 'bg-amber-50',
        border: 'border-amber-100',
        icon: 'text-amber-500',
        text: 'text-amber-800',
      },
      emerald: {
        bg: 'bg-emerald-50',
        border: 'border-emerald-100',
        icon: 'text-emerald-500',
        text: 'text-emerald-800',
      },
    };
    return colorMap[color] || colorMap.emerald;
  };

  const tooltip = visible
    ? ReactDOM.createPortal(
        <div
          onMouseEnter={cancelHide}
          onMouseLeave={handleMouseLeave}
          style={{ position: 'fixed', top: coords.top, left: coords.left, width: TOOLTIP_WIDTH, zIndex: 99999, transform: 'translateY(-50%)', overflowY: 'auto', maxHeight: '90vh' }}
          className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50">
            <Info size={21} className="text-brand-600 flex-shrink-0" />
            <span className="text-base font-bold text-slate-800">{CHURN_BUCKET_DEFINITION.title}</span>
          </div>

          <div className="px-6 py-5 space-y-4">

            {/* Description */}
            <p className="text-sm text-slate-600 leading-snug">
              {CHURN_BUCKET_DEFINITION.description}
            </p>

            <div className="border-t border-slate-100" />

            {/* Risk Buckets */}
            <div className="space-y-3">
              {RISK_BUCKETS.map((bucket) => {
                const colors = getColorClasses(bucket.color);
                return (
                  <div key={bucket.id} className={`flex items-start gap-3 p-4 ${colors.bg} rounded-lg border ${colors.border}`}>
                    <div className="flex-shrink-0 mt-0.5">
                      <div className={`w-3 h-3 rounded-full ${colors.icon.replace('text-', 'bg-')}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold ${colors.text}`}>{bucket.label}</p>
                      <p className={`text-xs ${colors.text} opacity-75 leading-snug mt-1`}>
                        {bucket.threshold}
                      </p>
                      <p className="text-xs text-slate-600 leading-snug mt-2">
                        {bucket.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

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
        aria-label="Risk bucket definitions"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:text-brand-700 hover:bg-brand-50/60 transition-all duration-150 whitespace-nowrap cursor-default select-none"
      >
        <Info size={18} className="flex-shrink-0" />
        <span className="text-xl font-semibold">Risk Bucket Definition</span>
      </div>
      {tooltip}
    </>
  );
};

export default RiskDefinitionButton;
