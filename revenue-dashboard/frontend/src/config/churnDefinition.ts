/**
 * Churn Definition Configuration
 *
 * Centralised source of truth for the "how we define churn" copy shown
 * across all dashboard levels (Division → BU → Product → SubProduct → Item).
 *
 * HOW TO OVERRIDE PER BU OR PRODUCT
 * ----------------------------------
 * Add an entry to the `overrides` map below using one of these keys:
 *   - "bu:<BusinessUnitName>"         e.g. "bu:EG Healthcare"
 *   - "product:<ProductName>"         e.g. "product:TeleHealth"
 *   - "bu:<BU>|product:<Product>"     combined override (most specific wins)
 *
 * The `getChurnDefinition` helper applies the most-specific matching rule.
 */

export interface ChurnDefinitionConfig {
  /** Short modal title */
  title: string;
  /** 2–3 plain-language bullet points (no markdown, no jargon) */
  bullets: string[];
  /** Optional single-sentence note shown below the bullets */
  note?: string;
}

// ─── Default definition (applies to ALL BUs and products) ────────────────────

const DEFAULT_DEFINITION: ChurnDefinitionConfig = {
  title: 'How We Define Churn',
  bullets: [
    'Active — customer had revenue in the latest month of our data.',
    'Churned — customer had no revenue in the latest month of our data.',
    'Churn rate — :percentage of all customers currently labelled Churned.',
  ],
  note: 'Status can change month to month, a Churned customer might become Active again as soon as revenue is recorded.\n\nThe date filter affects what the charts display, but Active / Churned labels always reflect the last month in the full dataset, not the end of your selected range.',
};

// ─── Per-BU or per-product overrides ─────────────────────────────────────────
// Keys follow the pattern documented at the top of this file.
// Leave this empty until a BU or product needs different copy.

const OVERRIDES: Record<string, Partial<ChurnDefinitionConfig>> = {
  // Example (uncomment and fill in when needed):
  // 'bu:EG Healthcare': {
  //   bullets: [
  //     'A customer is Active if they had any paid subscription in the most recent month.',
  //     'A customer is Churned if no subscription payment was recorded last month.',
  //   ],
  // },
};

// ─── Public helper ────────────────────────────────────────────────────────────

/**
 * Returns the churn definition copy for the given context.
 * Falls back gracefully: combined key → BU key → product key → default.
 *
 * @param buName      Business unit name (optional)
 * @param productName Product name (optional)
 */
export function getChurnDefinition(
  buName?: string | null,
  productName?: string | null,
): ChurnDefinitionConfig {
  const candidates: string[] = [];

  if (buName && productName) {
    candidates.push(`bu:${buName}|product:${productName}`);
  }
  if (buName) candidates.push(`bu:${buName}`);
  if (productName) candidates.push(`product:${productName}`);

  for (const key of candidates) {
    if (OVERRIDES[key]) {
      return { ...DEFAULT_DEFINITION, ...OVERRIDES[key] };
    }
  }

  return DEFAULT_DEFINITION;
}
