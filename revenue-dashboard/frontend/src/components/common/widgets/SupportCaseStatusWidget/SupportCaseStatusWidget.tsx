import React from 'react';
import CaseStatusDonut from '@/components/common/charts/CaseStatusDonut';

interface SupportCaseStatusWidgetProps {
  buName?: string | null;
  productName?: string | null;
  subProductName?: string | null;
  itemProductName?: string | null;
}

/**
 * Combined widget displaying case status distribution
 */
const SupportCaseStatusWidget: React.FC<SupportCaseStatusWidgetProps> = ({
  buName,
  productName,
  subProductName,
  itemProductName
}) => {
  return (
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
  );
};

export default SupportCaseStatusWidget;
