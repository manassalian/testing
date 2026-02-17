import React from 'react';
import OpenVsResolvedChart from '@/components/common/charts/OpenVsResolvedChart';
import CaseStatusDonut from '@/components/common/charts/CaseStatusDonut';

interface SupportCaseStatusWidgetProps {
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}

/**
 * Combined widget displaying both Open vs Resolved comparison
 * and overall case status distribution
 */
const SupportCaseStatusWidget: React.FC<SupportCaseStatusWidgetProps> = ({
  buName,
  productName,
  subProductName,
  itemProductName
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Open vs Resolved Bar Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Open vs Resolved Cases
        </h3>
        <div className="h-80">
          <OpenVsResolvedChart
            buName={buName}
            productName={productName}
            subProductName={subProductName}
            itemProductName={itemProductName}
          />
        </div>
      </div>

      {/* Overall Status Donut Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Case Status Distribution
        </h3>
        <div className="h-80">
          <CaseStatusDonut
            buName={buName}
            productName={productName}
            subProductName={subProductName}
            itemProductName={itemProductName}
          />
        </div>
      </div>
    </div>
  );
};

export default SupportCaseStatusWidget;
