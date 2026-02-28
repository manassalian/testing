/**
 * Chart Descriptions Configuration
 *
 * Centralised copy for the ℹ info tooltip shown on every chart.
 * Each entry maps to a specific chart component.
 *
 * Structure:
 *   title       – short chart name (shown as tooltip header)
 *   description – plain-language explanation of what the chart shows
 *   tip         – optional usage hint (how to read or act on it)
 */

import type { ChartInfoConfig } from '@/components/common/widgets/ChartInfoButton/ChartInfoButton';

export const CHART_INFO: Record<string, ChartInfoConfig> = {

  revenueTrend: {
    title: 'Monthly Revenue Trend',
    description: 'Shows total subscription revenue earned each month over the selected date range. Rising values indicate growth; dips may signal churn or seasonality.',
    tip: 'Hover over any point to see the exact monthly figure.',
  },

  regionDistribution: {
    title: 'Geographic Distribution',
    description: 'Displays where customers and revenue are coming from, broken down by country or region. Darker shading or larger dots indicate higher concentration.',
    tip: 'Use this to spot underserved regions or areas of strong adoption.',
  },

  monthlyChurnRate: {
    title: 'Monthly Churn Rate',
    description: 'Tracks the percentage of customers labelled Churned each month. A rising trend signals retention issues that may need attention.',
    tip: 'Churn labels are based on the most recent full month of data, not the end of your selected range.',
  },

  churnDistribution: {
    title: 'Overall Churn Distribution',
    description: 'Pie chart showing the current split between Active and Churned customers. The percentages reflect the full dataset, not just your selected date range.',
    tip: 'A larger Churned slice means a higher proportion of customers have had no recent revenue.',
  },

  riskBucketChart: {
    title: 'Customer Risk Distribution',
    description: 'Groups customers into risk categories (e.g. High, Medium, Low) based on their likelihood of churning. Helps prioritise outreach efforts.',
    tip: 'Focus on the High-risk bucket first — these customers are closest to churning.',
  },

  topCustomersByRevenue: {
    title: 'Top Customers by Revenue',
    description: 'Ranks the highest-revenue customers for the selected scope. Bar length represents each customer\'s total revenue contribution.',
    tip: 'Click a bar to drill into that customer\'s full detail view.',
  },

  monthlyTicketsRaised: {
    title: 'Monthly Tickets Raised',
    description: 'Shows the number of support tickets opened each month. A spike may indicate a product issue or increased customer activity.',
    tip: 'Compare against the Revenue Trend to see if support load correlates with growth.',
  },

  openVsClosedTickets: {
    title: 'Open vs Closed Tickets',
    description: 'Stacked bar chart comparing open and closed support tickets over time. Helps gauge how quickly issues are being resolved.',
    tip: 'A growing Open segment month-over-month suggests a backlog is building up.',
  },

  caseStatusDonut: {
    title: 'Case Status Distribution',
    description: 'Donut chart showing the current breakdown of all support cases by status (e.g. Open, In Progress, Closed). Reflects cases across the full dataset.',
    tip: 'A large Open slice relative to Closed may indicate unresolved customer issues.',
  },

  openedVsResolvedTimeline: {
    title: 'Opened vs Resolved Cases',
    description: 'Area chart comparing how many cases were opened versus resolved each month. When Opened consistently exceeds Resolved, the backlog is growing.',
    tip: 'Ideally, the Resolved area should stay at or above the Opened area each month.',
  },

  channelUsage: {
    title: 'Support Channel Usage',
    description: 'Pie chart showing which channels customers use to raise support cases (e.g. Email, Phone, Chat). Helps understand customer communication preferences.',
    tip: 'High usage of a single channel may indicate customers prefer that route or others are hard to access.',
  },

  busByChurnRate: {
    title: 'Business Units by Churn Rate',
    description: 'Bar chart ranking Business Units from highest to lowest churn rate. Each bar shows the percentage of customers in that BU currently labelled Churned.',
    tip: 'Click a bar to drill into that Business Unit and investigate the cause.',
  },

  productsByChurnRisk: {
    title: 'Products by Churn Risk',
    description: 'Ranks products by their churn rate within the selected Business Unit. A taller bar means a higher proportion of that product\'s customers are churned.',
    tip: 'Use this to identify which products need the most retention focus.',
  },

  productItemsByChurnRisk: {
    title: 'Product Items by Churn Risk',
    description: 'Horizontal bar chart ranking individual product items by churn rate. Longer bars indicate a higher share of churned customers for that item.',
    tip: 'Compare items side-by-side to find which specific offerings are struggling with retention.',
  },

  busByRevenue: {
    title: 'Business Units by Revenue',
    description: 'Bar chart ranking Business Units by their total revenue contribution. Taller bars indicate higher-revenue BUs within the selected division.',
    tip: 'Click a bar to drill into that Business Unit and see products and customers driving its revenue.',
  },

  productsByRevenue: {
    title: 'Products by Revenue',
    description: 'Bar chart ranking products by their total revenue within the selected Business Unit. Helps identify which products generate the most value.',
    tip: 'Compare revenue contributions across products to guide investment and go-to-market decisions.',
  },

  productItemsByRevenue: {
    title: 'Product Items by Revenue',
    description: 'Ranking of individual product items by revenue contribution. Shows which specific SKUs or variants drive the most value within the selected product.',
    tip: 'Use this to prioritize support and feature development for your highest-revenue items.',
  },

};
