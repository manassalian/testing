> **Document:** RegionDistribution Component Architecture
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active - Design Phase

# 🗺️ RegionDistribution Component Architecture

## 📋 Requirements

### Visual Design
- ✅ Europe map (excludes Russia & Turkey, includes Iceland)
- ✅ Blue gradient theme (5 shades for top 5 + 1 for others)
- ✅ Top 5 countries labeled below map
- ✅ "Others" label with dropdown for remaining 18 countries
- ✅ Interactive hover on map
- ✅ Click label → highlight country on map
- ✅ Click "Others" → show dropdown

### Data
**Total:** 23 European countries

**Top 5 (with customers + revenue):**
1. Norway (NO) - 68,800 customers | $XX.XM revenue
2. Finland (FI) - 18,076 customers | $XX.XM revenue
3. Denmark (DK) - 17,755 customers | $XX.XM revenue
4. Poland (PL) - 5,974 customers | $XX.XM revenue
5. Sweden (SE) - 3,373 customers | $XX.XM revenue

**Others:** 18 remaining countries (Belgium, Switzerland, Germany, Estonia, Spain, France, UK, Ireland, Iceland, Italy, Lithuania, Luxembourg, Latvia, Netherlands, Romania, Slovenia, Svalbard & Jan Mayen, Slovakia)

**Display Format:** Each label shows both metrics

---

## 🏗️ Component Architecture

### Layer 1: Data Hook
**File:** `hooks/useEuropeRegionData.ts`

**Purpose:** Fetch and transform data
```tsx
export function useEuropeRegionData() {
  return {
    topCountries: [...],  // Top 5
    otherCountries: [...], // Remaining 18
    getCountryData: (code) => {...},
    totalCustomers: 114k
  }
}
```

### Layer 2: Map Component
**File:** `storage/components/RegionDistribution/EuropeMap.tsx`

**Purpose:** Render interactive map
```tsx
<EuropeMap
  data={countryData}
  selectedCountry={selected}
  hoveredCountry={hovered}
  onCountryClick={handleClick}
  onCountryHover={handleHover}
  colorScale={blueGradient}
/>
```

### Layer 3: Legend Component
**File:** `storage/components/RegionDistribution/RegionLegend.tsx`

**Purpose:** Show labels and handle clicks
```tsx
<RegionLegend
  topCountries={top5}
  otherCountries={others}
  selectedCountry={selected}
  onCountrySelect={handleSelect}
/>
```

### Layer 4: Main Container
**File:** `storage/components/RegionDistribution/RegionDistribution.tsx`

**Purpose:** Compose map + legend + state
```tsx
const RegionDistribution = () => {
  const data = useEuropeRegionData();
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <EuropeMap data={data} selected={selected} />
      <RegionLegend data={data} onSelect={setSelected} />
    </div>
  );
}
```

---

## 🎨 Color Scheme (Blue Gradient)

### Shades (Dark to Light):
```tsx
const blueGradient = {
  rank1: '#1e40af', // Blue-800 - Norway (highest)
  rank2: '#2563eb', // Blue-600 - Finland
  rank3: '#3b82f6', // Blue-500 - Denmark
  rank4: '#60a5fa', // Blue-400 - Poland
  rank5: '#93c5fd', // Blue-300 - Sweden
  others: '#bfdbfe', // Blue-200 - Default for other countries
  selected: '#1e3a8a', // Blue-900 - When "other" country is selected
  hover: '#1e40af',   // Blue-800 - Hover state
  inactive: '#e2e8f0' // Slate-200 - Countries with no data
};
```

---

## 🗺️ Map Library

**Using:** `react-simple-maps` (already installed)

**GeoJSON:** Europe TopoJSON (exclude Russia, Turkey)

### Map Configuration:
```tsx
<ComposableMap
  projection="geoAzimuthalEqualArea"
  projectionConfig={{
    rotate: [-10, -53, 0],
    scale: 1200,
    center: [10, 55]  // Center on Nordic/Central Europe
  }}
>
  <Geographies geography={europeGeoJSON}>
    {({ geographies }) =>
      geographies.map((geo) => (
        <Geography
          key={geo.rsmKey}
          geography={geo}
          fill={getCountryColor(geo)}
          stroke="#fff"
          strokeWidth={0.5}
          onClick={() => handleClick(geo)}
          onMouseEnter={() => handleHover(geo)}
          style={{
            hover: { fill: blueGradient.hover },
            pressed: { fill: blueGradient.selected }
          }}
        />
      ))
    }
  </Geographies>
</ComposableMap>
```

---

## 🏷️ Legend/Labels Design

### Layout:
```
┌──────────────────────────────────┐
│         Map (Europe)             │
│                                  │
└──────────────────────────────────┘
┌──────────────────────────────────┐
│ Labels (Horizontal Row)          │
│ [NO] [FI] [DK] [PL] [SE] [Others▼]│
└──────────────────────────────────┘
```

### Label Component:
```tsx
{/* Top 5 Labels */}
{topCountries.map((country, index) => (
  <button
    onClick={() => selectCountry(country.code)}
    className={cn(
      'px-3 py-2 rounded-lg transition-all flex flex-col items-center gap-1',
      selected === country.code && blueGradient[`rank${index + 1}`],
      'hover:scale-105'
    )}
  >
    <span className="font-bold text-sm">{country.code}</span>
    <span className="text-xs text-slate-600">{formatNumber(country.customers)}</span>
    <span className="text-xs font-semibold text-slate-700">${formatRevenue(country.revenue)}</span>
  </button>
))}

{/* Others Dropdown */}
<Dropdown>
  <DropdownTrigger>
    <button>Others ▼</button>
  </DropdownTrigger>
  <DropdownContent>
    {otherCountries.map(country => (
      <DropdownItem onClick={() => selectCountry(country.code)}>
        {country.name} ({country.customers})
      </DropdownItem>
    ))}
  </DropdownContent>
</Dropdown>
```

---

## 🔧 Interactive Features

### 1. **Hover on Map**
```tsx
onMouseEnter={(geo) => {
  setHovered(geo.properties.ISO_A2);
  setTooltip({
    country: geo.properties.NAME,
    customers: getCustomers(geo.properties.ISO_A2)
  });
}}
```

### 2. **Click on Map**
```tsx
onClick={(geo) => {
  const code = geo.properties.ISO_A2;
  setSelected(code);
  // Scroll to label if needed
}}
```

### 3. **Click on Label**
```tsx
onClick={(countryCode) => {
  setSelected(countryCode);
  // Highlight country on map
  // Zoom to country (optional)
}}
```

### 4. **Click "Others" Dropdown**
```tsx
<Dropdown>
  {otherCountries.map(country => (
    <button onClick={() => {
      setSelected(country.code);
      setDropdownOpen(false);
      // Highlight on map
    }}>
      {country.name}
    </button>
  ))}
</Dropdown>
```

---

## 📊 Data Structure

### TypeScript Types:
```tsx
interface CountryData {
  code: string;        // ISO 2-letter code (NO, FI, etc.)
  name: string;        // Full name (Norway, Finland, etc.)
  customers: number;   // Customer count
  revenue: number;     // Revenue in millions ($XX.XM)
  rank?: number;       // 1-5 for top countries
  color: string;       // Hex color for map
}

interface RegionData {
  topCountries: CountryData[];     // Top 5
  otherCountries: CountryData[];   // Remaining 18
  totalCustomers: number;
  getCountryByCode: (code: string) => CountryData | null;
}
```

### Hook Return:
```tsx
export function useEuropeRegionData(): RegionData {
  return useMemo(() => {
    const top = [
      { code: 'NO', name: 'Norway', customers: 68800, rank: 1, color: '#1e40af' },
      { code: 'FI', name: 'Finland', customers: 18076, rank: 2, color: '#2563eb' },
      { code: 'DK', name: 'Denmark', customers: 17755, rank: 3, color: '#3b82f6' },
      { code: 'PL', name: 'Poland', customers: 5974, rank: 4, color: '#60a5fa' },
      { code: 'SE', name: 'Sweden', customers: 3373, rank: 5, color: '#93c5fd' },
    ];

    const others = [
      { code: 'BE', name: 'Belgium', customers: 1200, color: '#bfdbfe' },
      { code: 'CH', name: 'Switzerland', customers: 980, color: '#bfdbfe' },
      // ... remaining 16 countries
    ];

    return { topCountries: top, otherCountries: others, ... };
  }, []);
}
```

---

## 🗂️ File Structure

```
RegionDistribution/
├── RegionDistribution.tsx       ← Main container
├── EuropeMap.tsx                ← Map visualization
├── RegionLegend.tsx             ← Labels & dropdown
├── CountryDropdown.tsx          ← "Others" dropdown
├── index.ts                     ← Exports
└── ARCHITECTURE.md              ← This file

hooks/
└── useEuropeRegionData.ts       ← Data hook

utils/
└── europeGeoJSON.ts             ← Europe map data (exclude RU, TR)
```

---

## 🎯 Component Props

### EuropeMap Props:
```tsx
interface EuropeMapProps {
  data: RegionData;
  selectedCountry: string | null;
  hoveredCountry: string | null;
  onCountryClick: (code: string) => void;
  onCountryHover: (code: string | null) => void;
}
```

### RegionLegend Props:
```tsx
interface RegionLegendProps {
  topCountries: CountryData[];
  otherCountries: CountryData[];
  selectedCountry: string | null;
  onCountrySelect: (code: string) => void;
}
```

---

## 🎨 Visual Mockup

```
┌────────────────────────────────────────────────┐
│                                                │
│          🗺️ Europe Map                         │
│                                                │
│     [Countries colored in blue gradient]      │
│     [Hover: "Norway: 68.8k | $45.2M"]        │
│     [Click selects country]                   │
│                                                │
├────────────────────────────────────────────────┤
│  Labels (Interactive - Show customers + revenue):          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌─────┐│
│  │  NO  │ │  FI  │ │  DK  │ │  PL  │ │  SE  │ │Others▼│
│  │ 68.8k│ │ 18.1k│ │ 17.8k│ │ 5.9k │ │ 3.4k │ │  18 ││
│  │ $45M │ │ $12M │ │ $11M │ │ $4M  │ │ $2M  │ │     ││
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └─────┘│
│                                              │        │
│                                        Dropdown:      │
│                         BE ($X.XM), CH, DE... │
└────────────────────────────────────────────────┘
```

---

## 🔄 State Management

```tsx
const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
const [dropdownOpen, setDropdownOpen] = useState(false);

// Click on label
const handleLabelClick = (code: string) => {
  setSelectedCountry(code);
  // Optionally zoom map to country
};

// Click on map
const handleMapClick = (code: string) => {
  setSelectedCountry(code);
  // Update legend highlight
};

// Hover on map
const handleMapHover = (code: string | null) => {
  setHoveredCountry(code);
  // Show tooltip
};
```

---

## 📦 Dependencies

**Already installed:**
- ✅ `react-simple-maps` - Map rendering
- ✅ `d3-geo` - Geographic projections
- ✅ `topojson-client` - TopoJSON parsing

**Need to add:**
- [ ] Europe TopoJSON file (I'll create this)
- [ ] Custom hook for data
- [ ] Dropdown component (or use existing Selector)

---

## 🎯 Implementation Steps

### Phase 1: Data & Hook (15 min)
1. Create `useEuropeRegionData` hook
2. Define country data with top 5 + others
3. Create color mapping function

### Phase 2: Map Component (30 min)
1. Get Europe TopoJSON (exclude RU, TR)
2. Create `EuropeMap.tsx`
3. Implement click/hover handlers
4. Add tooltip on hover

### Phase 3: Legend Component (20 min)
1. Create `RegionLegend.tsx`
2. Show top 5 as buttons
3. Create "Others" dropdown
4. Wire up click handlers

### Phase 4: Integration (10 min)
1. Combine in `RegionDistribution.tsx`
2. Connect state management
3. Test all interactions

### Phase 5: Polish (15 min)
1. Fine-tune colors
2. Add animations
3. Test edge cases

**Total:** ~90 minutes

---

## 🎨 Color Gradient Logic

```tsx
const getCountryColor = (countryCode: string): string => {
  const country = data.getCountryByCode(countryCode);

  if (!country) return '#e2e8f0'; // No data (slate-200)

  if (country.rank) {
    // Top 5 - gradient from dark to light
    return blueGradient[`rank${country.rank}`];
  }

  if (selectedCountry === countryCode) {
    return blueGradient.selected; // Dark blue when selected
  }

  return blueGradient.others; // Light blue for others
};
```

---

## 🔗 Interaction Flow

```
User clicks "FI" label
  ↓
setSelectedCountry('FI')
  ↓
Map updates: Finland highlighted in rank2 color
  ↓
Label shows active state

---

User clicks "Others" dropdown
  ↓
Dropdown opens with 18 countries
  ↓
User clicks "Belgium"
  ↓
setSelectedCountry('BE')
  ↓
Map updates: Belgium highlighted in selected color
  ↓
Dropdown closes
```

---

## 📐 Bento Grid Size

**Recommended:** `6x3` (50% width × 450px tall)

**Why?**
- ✅ Europe map needs vertical space
- ✅ Legend needs horizontal space
- ✅ 450px gives good aspect ratio
- ✅ Matches other large charts

---

## 🚀 Next Steps

Ready to implement? I'll create:

1. **useEuropeRegionData** hook
2. **EuropeMap** component
3. **RegionLegend** component
4. **RegionDistribution** main component
5. **Europe TopoJSON** data file

Say "implement RegionDistribution" to start! 🗺️
