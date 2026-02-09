import React, { useMemo, useState } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import CustomerRegistry from './CustomerRegistry/CustomerRegistry';

interface Stage4ItemProps {
    itemId: string;
    onCustomerSelect: (customer: any) => void;
}

const Stage4Item: React.FC<Stage4ItemProps> = ({ itemId, onCustomerSelect }) => {
    const [searchQuery, setSearchQuery] = useState('');

    // Mock Customer Data (Logic-Hook target)
    const customers = useMemo(() => {
        return Array.from({ length: 15 }).map((_, i) => ({
            id: `CUST-${1000 + i}`,
            name: ['Global Tech', 'Nexus Corp', 'Starlight Inc', 'Veridian Solutions', 'Aether systems'][i % 5] + ` ${i + 1}`,
            revenue: (Math.random() * 50000 + 5000).toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
            riskScore: Math.floor(Math.random() * 100),
            status: Math.random() > 0.7 ? 'At Risk' : 'Healthy',
            lastActive: `${Math.floor(Math.random() * 30)} days ago`,
            trend: Math.random() > 0.5 ? 'up' : 'down'
        }));
    }, [itemId]);

    const filteredCustomers = customers.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full space-y-6 p-10 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                {/* Header & Search logic */}
                <div className="space-y-1">
                    <h3 className="text-[14px] font-black text-slate-800 uppercase tracking-widest leading-none">
                        Granular Customer Matrix for {itemId}
                    </h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Total Records: {filteredCustomers.length} • Diagnostic Scan Active
                    </p>
                </div>

                <div className="flex gap-4">
                    {/* Search Bar... */}
                    <div className="relative group">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" />
                        <input
                            type="text"
                            placeholder="SEARCH BY CUST ID OR NAME..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-10 w-80 bg-white/80 border border-slate-200 rounded-xl pl-10 pr-4 text-[11px] font-bold text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50/50 transition-all shadow-sm"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-5 bg-white border border-slate-200 text-slate-600 rounded-xl text-[11px] font-black uppercase hover:bg-slate-50 transition-colors shadow-sm">
                        <Filter size={14} /> Filter
                    </button>
                    <button className="flex items-center gap-2 px-5 bg-slate-900 text-white rounded-xl text-[11px] font-black uppercase hover:bg-slate-800 transition-colors shadow-xl shadow-slate-200">
                        <Download size={14} /> Export CSV
                    </button>
                </div>
            </div>

            {/* Customer Registry Feature */}
            <CustomerRegistry customers={filteredCustomers} onSelect={onCustomerSelect} />
        </div>
    );
};

export default Stage4Item;
