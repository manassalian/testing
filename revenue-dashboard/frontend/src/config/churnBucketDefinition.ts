/**
 * Churn Bucket Definition Configuration
 *
 * Centralised source of truth for the "how we define churn risk buckets" copy
 * shown across the dashboard where risk categorization is displayed.
 *
 * Maps churn probability to risk categories:
 * - High Risk: probability ≥ 0.7
 * - Medium Risk: probability ≥ 0.4 and < 0.7
 * - Low Risk: probability < 0.4
 */

export interface RiskBucket {
  id: 'high' | 'medium' | 'low';
  label: string;
  threshold: string;
  description: string;
  color: string;
}

export const RISK_BUCKETS: RiskBucket[] = [
  {
    id: 'high',
    label: 'High Risk',
    threshold: 'Churn probability ≥ 70% (≥ 0.7)',
    description: 'Customers at immediate risk of churning. Require urgent retention efforts and personalized outreach.',
    color: 'rose',
  },
  {
    id: 'medium',
    label: 'Medium Risk',
    threshold: 'Churn probability ≥ 40% (≥ 0.4) and < 70%',
    description: 'Customers showing warning signs of potential churn. Monitor closely and proactive engagement recommended.',
    color: 'amber',
  },
  {
    id: 'low',
    label: 'Low Risk',
    threshold: 'Churn probability < 40% (< 0.4)',
    description: 'Customers with stable retention outlook. Continue standard engagement and satisfaction monitoring.',
    color: 'emerald',
  },
];

export const CHURN_BUCKET_DEFINITION = {
  title: 'Risk Bucket Definitions',
  description: 'Customers are categorized into risk buckets based on their predicted churn probability. These machine-learning derived probabilities help prioritize retention efforts.',
};
