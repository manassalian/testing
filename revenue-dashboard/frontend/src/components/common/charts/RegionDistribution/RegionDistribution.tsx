import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { ChevronDown, Check, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '@/utils/classnames';
import { ChartLoader } from '@/components/common';
import { useGeographicRevenueData } from '@/hooks/useGeographicRevenueData';
import { useGeographicDivisionRevenue } from '@/hooks/customer/useGeographicDivisionRevenue';
import { getISOFromName } from '@/utils/countryMapping';
import worldMap from 'world-atlas/countries-110m.json';

// Approximate [longitude, latitude] center for common country codes
const COUNTRY_CENTERS: Record<string, [number, number]> = {
    NO: [10.7, 63.0], DK: [10.0, 56.0], SE: [18.0, 62.0], SJ: [17.0, 78.0],
    FI: [26.0, 65.0], GB: [-2.0, 54.0], IE: [-8.2, 53.4], IS: [-19.0, 65.0],
    DE: [10.0, 51.0], FR: [2.0, 46.5], NL: [5.3, 52.1], BE: [4.5, 50.5],
    CH: [8.2, 46.8], AT: [14.5, 47.5], IT: [12.5, 42.0], ES: [-3.7, 40.4],
    PT: [-8.0, 39.5], PL: [20.0, 52.0], CZ: [15.5, 49.8], SK: [19.5, 48.7],
    HU: [19.0, 47.0], RO: [25.0, 45.9], BG: [25.5, 42.7], GR: [21.8, 39.1],
    HR: [15.5, 45.1], SI: [14.5, 46.1], LT: [23.9, 55.9], LV: [24.6, 56.9],
    EE: [25.0, 58.6], LU: [6.1, 49.8], MT: [14.4, 35.9], CY: [33.0, 35.1],
};

const MAX_VISIBLE_LABELS = 10;

/**
 * RegionDistribution - Interactive Europe Map with Controls
 *
 * DESIGN: Editorial Analytics with Professional Map Controls
 * - Zoom in/out controls
 * - Expand/collapse mode
 * - Smart tooltip positioning (avoids obstruction)
 * - Draggable map (pan to explore)
 * - Supports BU-level filtering via buId prop
 *
 * File: RegionDistribution.tsx
 */

interface RegionDistributionProps {
    buId?: string | null;
    productName?: string | null;
    subProductName?: string | null;
    itemProductName?: string | null;
    divisionName?: string | null;
}

const RegionDistribution: React.FC<RegionDistributionProps> = ({ buId, productName, subProductName, itemProductName, divisionName }) => {
    // For division-level, use the specialized division hook; otherwise use the general geographic hook
    const { isLoading, ...data } = divisionName
        ? useGeographicDivisionRevenue(divisionName)
        : useGeographicRevenueData(buId, productName, subProductName, itemProductName);
    const [selectedCountry, setSelectedCountry] = useState<string | null>('NO');
    const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [zoom, setZoom] = useState(100); // 100 = baseline (was 80%), can only zoom IN
    const [mapCenter, setMapCenter] = useState<[number, number]>([15, 58]);

    // Debug logging
    React.useEffect(() => {
        console.log('[RegionDistribution] Hook data received:', {
            divisionName,
            buId,
            isLoading,
            dataKeys: Object.keys(data),
            topCountriesCount: data.topCountries?.length,
            otherCountriesCount: data.otherCountries?.length,
            allCountriesCount: data.allCountries?.length,
            totalCustomers: data.totalCustomers,
            totalRevenue: data.totalRevenue,
            hasGetCountryByCode: !!data.getCountryByCode,
            error: data.error?.message
        });
    }, [data, divisionName, buId, isLoading]);

    if (isLoading) {
        console.log('[RegionDistribution] Loading state - showing ChartLoader');
        return <ChartLoader />;
    }

    // Check for error
    if (data.error) {
        console.error('[RegionDistribution] Error in hook:', data.error);
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p className="text-red-500 font-semibold">Error loading geographic data: {data.error.message}</p>
            </div>
        );
    }

    // Check if no data
    if (!data.allCountries || data.allCountries.length === 0) {
        console.warn('[RegionDistribution] No data available to display');
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p className="text-slate-400 font-semibold">No geographic data available</p>
            </div>
        );
    }

    const handleCountrySelect = (code: string) => {
        setSelectedCountry(prev => prev === code ? null : code);
        setDropdownOpen(false);
    };

    const handleLabelClick = (code: string) => {
        handleCountrySelect(code);
        const coords = COUNTRY_CENTERS[code];
        if (coords) setMapCenter(coords);
    };

    // Button zoom: +20 increments only (can't zoom out below 100)
    const handleZoomIn = () => {
        setZoom(prev => {
            const next = prev + 20;
            return Math.min(Math.round(next / 20) * 20, 300);
        });
    };

    const handleZoomOut = () => {
        setZoom(prev => {
            const next = prev - 20;
            return Math.max(Math.round(next / 20) * 20, 100); // Min is 100
        });
    };

    // Mouse wheel zoom: Continuous (100-300)
    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        setZoom(prev => {
            const delta = e.deltaY > 0 ? -5 : 5;
            return Math.max(100, Math.min(300, prev + delta)); // Min is 100
        });
    };

    const getCountryColor = (geoCode: string | null): string => {
        if (!geoCode) return '#f8fafc'; // slate-50 for unmapped countries

        const country = data.getCountryByCode(geoCode);

        // If not a data country (part of the map but no revenue data)
        if (!country) return '#f8fafc'; // slate-50

        // Hover should take precedence over selection visually
        if (hoveredCountry === geoCode) {
            return '#1e293b';
        }

        if (selectedCountry === geoCode) {
            return country.rank ? country.color : '#03045e';
        }

        return country.color;
    };

    const formatNumber = (num: number) => {
        if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
        return num.toString();
    };

    const formatRevenue = (rev: number): string => {
        if (rev >= 1000000) return `$${(rev / 1000000).toFixed(1)}M`;
        if (rev >= 1000) return `$${(rev / 1000).toFixed(0)}K`;
        return `$${rev.toFixed(0)}`;
    };

    const selectedData = selectedCountry ? data.getCountryByCode(selectedCountry) : null;
    const isOtherSelected = selectedCountry && !data.topCountries.find(c => c.code === selectedCountry);

    // Sort all countries descending by revenue (client-side only, no hook/API changes)
    const sortedAllCountries = [...(data.allCountries || [])].sort((a, b) => (b.revenue ?? 0) - (a.revenue ?? 0));

    return (
        <div className="relative w-full h-full flex gap-3 bg-white rounded-2xl overflow-hidden">
            {/* LEFT: Map Section */}
            <div className="flex-[3] flex flex-col">
                {/* Zoom Controls */}
                <div className="px-3 py-1.5 border-b border-slate-200/50 flex items-center justify-end">
                    <div className="flex items-center gap-1 bg-slate-50 rounded-lg p-0.5 border border-slate-200">
                        <button
                            onClick={handleZoomOut}
                            disabled={zoom <= 100}
                            className={cn(
                                'p-1.5 rounded-md transition-all',
                                zoom <= 100
                                    ? 'text-slate-300 cursor-not-allowed'
                                    : 'text-slate-600 hover:bg-white hover:shadow-sm'
                            )}
                            title="Zoom Out (−20)"
                        >
                            <ZoomOut size={14} />
                        </button>
                        <span className="text-[10px] font-bold text-slate-600 px-2 tabular-nums min-w-[42px] text-center">
                            {zoom}%
                        </span>
                        <button
                            onClick={handleZoomIn}
                            disabled={zoom >= 300}
                            className={cn(
                                'p-1.5 rounded-md transition-all',
                                zoom >= 300
                                    ? 'text-slate-300 cursor-not-allowed'
                                    : 'text-slate-600 hover:bg-white hover:shadow-sm'
                            )}
                            title="Zoom In (+20)"
                        >
                            <ZoomIn size={14} />
                        </button>
                    </div>
                </div>

                {/* Map Container with Zoom - Scroll to zoom */}
                <div
                    className="flex-1 relative overflow-hidden bg-gradient-to-br from-brand-50/20 to-slate-50/30 cursor-grab active:cursor-grabbing"
                    onWheel={handleWheel}
                >
                    <ComposableMap
                        projection="geoMercator"
                        projectionConfig={{
                            scale: 600,
                            center: [15, 58]
                        }}
                        style={{ width: '100%', height: '100%' }}
                    >
                        <ZoomableGroup zoom={(zoom - 20) / 100} center={mapCenter}>
                            <Geographies geography={worldMap}>
                                {({ geographies }) =>
                                    geographies.map((geo) => {
                                        const countryName = geo.properties.name || '';
                                        const code = getISOFromName(countryName);
                                        const country = code ? data.getCountryByCode(code) : null;

                                        // Render all countries, but style differently if no data
                                        const isEuropeRegion = geo.properties.continent === 'Europe' || (geo.geometry.coordinates[0][0][0] > -30 && geo.geometry.coordinates[0][0][0] < 50 && geo.geometry.coordinates[0][0][1] > 30);
                                        // Simple heuristic for Europe/View area if property missing

                                        // For now, render everything in the view

                                        return (
                                            <Geography
                                                key={geo.rsmKey}
                                                geography={geo}
                                                fill={getCountryColor(code)}
                                                stroke={country ? "#ffffff" : "#cbd5e1"} // White stroke for active, slate-300 for inactive
                                                strokeWidth={0.5 / ((zoom - 20) / 100)}
                                                onClick={() => country && handleCountrySelect(code as string)}
                                                onMouseEnter={() => country && setHoveredCountry(code)}
                                                onMouseLeave={() => setHoveredCountry(null)}
                                                style={{
                                                    default: {
                                                        outline: 'none',
                                                        transition: 'fill 200ms ease',
                                                    },
                                                    hover: {
                                                        fill: country ? '#1e293b' : '#f8fafc', // Dark greyish-black for active
                                                        cursor: country ? 'pointer' : 'default',
                                                        outline: 'none',
                                                    },
                                                    pressed: {
                                                        fill: country ? '#0f172a' : '#f8fafc',
                                                        outline: 'none'
                                                    }
                                                }}
                                            />
                                        );
                                    })
                                }
                            </Geographies>
                        </ZoomableGroup>
                    </ComposableMap>

                    {/* Smart Positioned Hover Tooltip - Top Right (won't obstruct map) */}
                    {hoveredCountry && data.getCountryByCode(hoveredCountry) && (
                        <div className="absolute top-3 right-3 animate-in fade-in slide-in-from-top-2 duration-150 pointer-events-none">
                            <div className="bg-white/98 backdrop-blur-lg border border-slate-300 rounded-xl shadow-2xl overflow-hidden min-w-[180px]">
                                {/* Colored accent bar */}
                                <div
                                    className="h-1 w-full"
                                    style={{
                                        background: `linear-gradient(90deg, ${data.getCountryByCode(hoveredCountry)?.color}, ${data.getCountryByCode(hoveredCountry)?.color}80)`
                                    }}
                                />

                                <div className="px-3 py-2.5">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div
                                            className="w-2 h-2 rounded-full ring-2 ring-offset-1"
                                            style={{
                                                backgroundColor: data.getCountryByCode(hoveredCountry)?.color,
                                                boxShadow: `0 0 0 2px ${data.getCountryByCode(hoveredCountry)?.color}40`
                                            }}
                                        />
                                        <span className="font-black text-xs text-slate-900 tracking-tight">
                                            {data.getCountryByCode(hoveredCountry)?.name}
                                        </span>
                                    </div>

                                    <div className="space-y-1 text-[10px] pl-4 border-l-2 border-slate-100">
                                        <div className="flex items-center justify-between gap-4">
                                            <span className="text-slate-500 font-medium">Customers</span>
                                            <span className="font-bold text-slate-900 tabular-nums">
                                                {data.getCountryByCode(hoveredCountry)?.customers.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between gap-4">
                                            <span className="text-slate-500 font-medium">Revenue</span>
                                            <span
                                                className="font-bold tabular-nums"
                                                style={{ color: data.getCountryByCode(hoveredCountry)?.color }}
                                            >
                                                {formatRevenue(data.getCountryByCode(hoveredCountry)?.revenue || 0)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>

            {/* RIGHT: Labels Sidebar */}
            <div className="flex-[1] flex flex-col border-l border-slate-200/50 bg-gradient-to-b from-slate-50/40 to-white">
                {/* Sidebar Header */}
                <div className="px-3 pt-2 pb-2 border-b border-slate-200/50">
                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-wider">
                        {sortedAllCountries.length <= MAX_VISIBLE_LABELS ? 'All Markets' : 'Top Markets'}
                    </h4>
                </div>

                {/* Country Labels */}
                <div className="flex-1 p-2 space-y-1.5 overflow-y-auto">
                    {(sortedAllCountries.length <= MAX_VISIBLE_LABELS ? sortedAllCountries : data.topCountries).map((country, idx) => (
                        <div
                            key={country.code}
                            onClick={() => handleLabelClick(country.code)}
                            onMouseEnter={() => setHoveredCountry(country.code)}
                            onMouseLeave={() => setHoveredCountry(null)}
                            className={cn(
                                'w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg transition-all duration-200 cursor-pointer',
                                selectedCountry === country.code
                                    ? 'bg-slate-100/80'
                                    : hoveredCountry === country.code
                                        ? 'bg-slate-50'
                                        : 'hover:bg-slate-50'
                            )}
                            style={{ animationDelay: `${idx * 60}ms` }}
                        >
                            <div
                                className="w-5 h-5 rounded-full flex-shrink-0 transition-all duration-300"
                                style={{
                                    backgroundColor: country.color,
                                    boxShadow: hoveredCountry === country.code
                                        ? `0 0 0 3px ${country.color}25, 0 4px 12px ${country.color}35`
                                        : '0 2px 6px rgba(0,0,0,0.08)',
                                    transform: hoveredCountry === country.code ? 'scale(1.1)' : 'scale(1)'
                                }}
                            />
                            <span className="font-black text-sm text-slate-800 tracking-tight flex-1">
                                {country.code}
                            </span>
                            {selectedCountry === country.code && (
                                <Check size={11} className="text-brand-600" />
                            )}
                        </div>
                    ))}

                    {/* Others Dropdown — only shown when total exceeds MAX_VISIBLE_LABELS */}
                    {sortedAllCountries.length > MAX_VISIBLE_LABELS && (
                        <div className="relative pt-2">
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className={cn(
                                    'w-full flex items-center justify-between px-3 py-1.5 rounded-lg transition-all duration-200',
                                    isOtherSelected || dropdownOpen ? 'bg-slate-100/80' : 'hover:bg-slate-50'
                                )}
                            >
                                <div className="flex items-center gap-2.5">
                                    <div className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                                        <ChevronDown
                                            size={12}
                                            className={cn('text-brand-700 transition-transform duration-300', dropdownOpen && 'rotate-180')}
                                        />
                                    </div>
                                    <span className="font-black text-sm text-slate-800">Others</span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                                    {data.otherCountries.length}
                                </span>
                            </button>

                            {dropdownOpen && (
                                <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-300 rounded-xl shadow-lg z-50 max-h-[300px] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="p-1.5 border-b border-slate-100 bg-slate-50">
                                        <span className="text-[9px] font-black text-slate-600 uppercase tracking-wider px-2">
                                            Select ({data.otherCountries.length})
                                        </span>
                                    </div>
                                    <div className="max-h-[250px] overflow-y-auto p-1">
                                        {data.otherCountries.sort((a, b) => b.customers - a.customers).map((country) => (
                                            <button
                                                key={country.code}
                                                onClick={() => handleLabelClick(country.code)}
                                                onMouseEnter={() => setHoveredCountry(country.code)}
                                                onMouseLeave={() => setHoveredCountry(null)}
                                                className={cn(
                                                    'w-full px-2 py-1.5 flex items-center gap-2 hover:bg-brand-50 rounded-lg transition-all text-left',
                                                    selectedCountry === country.code && 'bg-brand-100 shadow-sm'
                                                )}
                                            >
                                                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: country.color }} />
                                                <span className="text-sm font-black text-slate-800 flex-1">{country.code}</span>
                                                {selectedCountry === country.code && <Check size={11} className="text-brand-600" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RegionDistribution;
