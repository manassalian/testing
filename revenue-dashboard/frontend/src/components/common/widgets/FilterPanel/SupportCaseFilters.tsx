/**
 * SupportCaseFilters Component
 *
 * Filter panel for support case metrics with level and metric grouping selectors
 */

import React from 'react';
import Selector from '../Selector/Selector';
import { LEVEL_OPTIONS, METRIC_GROUPING_OPTIONS } from '@/types/domain/filters';
import type { SupportCaseFilters } from '@/types/domain/filters';

interface SupportCaseFiltersPanelProps {
  filters: SupportCaseFilters;
  onChange: (filters: SupportCaseFilters) => void;
}

export function SupportCaseFiltersPanel({
  filters,
  onChange,
}: SupportCaseFiltersPanelProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6">
      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
        Support Case Filters
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Level Selector */}
        <Selector
          label="Level"
          value={filters.level}
          options={LEVEL_OPTIONS}
          onChange={(val) =>
            onChange({ ...filters, level: val as SupportCaseFilters['level'] })
          }
        />

        {/* Metric Grouping Selector */}
        <Selector
          label="Group By"
          value={filters.metricGrouping || ''}
          options={[
            { id: '', name: 'No Grouping', description: 'Show totals only' },
            ...METRIC_GROUPING_OPTIONS,
          ]}
          onChange={(val) =>
            onChange({
              ...filters,
              metricGrouping: val ? (val as SupportCaseFilters['metricGrouping']) : null,
            })
          }
        />

        {/* Clear Filters Button */}
        <div className="flex items-end">
          <button
            onClick={() => onChange({ level: 'overall', metricGrouping: null })}
            className="w-full h-11 px-4 py-2 text-sm text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 border border-indigo-200 rounded-lg font-semibold transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
}
