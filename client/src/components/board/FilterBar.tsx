import React, { useState, useEffect } from 'react';
import { Search, Filter, X, User, Tag, Clock } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useBoardMembers } from '../../hooks/useBoards';
import { useLabels } from '../../hooks/useCards';
import Popover from '../ui/Popover';
import type { Label, Member } from '../../types';

interface FilterBarProps {
    boardId: string;
}

const FilterBar: React.FC<FilterBarProps> = () => {
    const {
        searchQuery, setSearchQuery,
        filters, setFilter, clearFilters
    } = useUIStore();

    const [searchInput, setSearchInput] = useState(searchQuery);
    const [openPopover, setOpenPopover] = useState<'labels' | 'members' | null>(null);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchQuery(searchInput);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchInput, setSearchQuery]);

    const activeFilterCount = filters.labelIds.length + filters.memberIds.length + (filters.dateFilter ? 1 : 0);

    return (
        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-2 px-4 rounded-lg mb-4 border border-white/20 relative z-20">
            {/* Search */}
            <div className="relative group">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 group-focus-within:text-white transition-colors" />
                <input
                    className="bg-white/10 hover:bg-white/20 focus:bg-white/30 text-white text-sm pl-10 pr-4 py-1.5 rounded-full outline-none transition-all w-48 focus:w-64 placeholder:text-white/40"
                    placeholder="Search cards..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
            </div>

            <div className="h-6 w-px bg-white/20 mx-1" />

            <div className="flex items-center gap-2">
                <Filter size={16} className="text-white/60" />
                <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">Filters:</span>

                {/* Labels Filter */}
                <div className="relative">
                    <button
                        onClick={() => setOpenPopover(openPopover === 'labels' ? null : 'labels')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filters.labelIds.length > 0 ? 'bg-trello-blue text-white' : 'text-white hover:bg-white/10'}`}
                    >
                        <Tag size={12} />
                        <span>Labels {filters.labelIds.length > 0 && `(${filters.labelIds.length})`}</span>
                    </button>
                    {openPopover === 'labels' && (
                        <Popover title="Filter by labels" onClose={() => setOpenPopover(null)}>
                            <LabelsFilter />
                        </Popover>
                    )}
                </div>

                {/* Members Filter */}
                <div className="relative">
                    <button
                        onClick={() => setOpenPopover(openPopover === 'members' ? null : 'members')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filters.memberIds.length > 0 ? 'bg-trello-blue text-white' : 'text-white hover:bg-white/10'}`}
                    >
                        <User size={12} />
                        <span>Members {filters.memberIds.length > 0 && `(${filters.memberIds.length})`}</span>
                    </button>
                    {openPopover === 'members' && (
                        <Popover title="Filter by members" onClose={() => setOpenPopover(null)}>
                            <MembersFilter />
                        </Popover>
                    )}
                </div>

                {/* Due Date Filter */}
                <div className="relative">
                    <button
                        onClick={() => setOpenPopover(openPopover === 'dates' as any ? null : 'dates' as any)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filters.dateFilter ? 'bg-orange-500 text-white shadow-md' : 'text-white hover:bg-white/10'}`}
                    >
                        <Clock size={12} />
                        <span>Dates {filters.dateFilter === 'overdue' ? '(Overdue)' : filters.dateFilter ? '(Active)' : ''}</span>
                    </button>
                    {openPopover === 'dates' as any && (
                        <Popover title="Filter by due date" onClose={() => setOpenPopover(null)}>
                            <DateFilter />
                        </Popover>
                    )}
                </div>
            </div>

            {activeFilterCount > 0 && (
                <button
                    onClick={clearFilters}
                    className="ml-auto text-white/60 hover:text-white text-xs font-medium flex items-center gap-1 transition-colors"
                >
                    <X size={14} />
                    <span>Clear all</span>
                </button>
            )}
        </div>
    );
};

const LabelsFilter: React.FC = () => {
    const { data: labels } = useLabels();
    const { filters, setFilter } = useUIStore();

    const toggleLabel = (id: string) => {
        const newIds = filters.labelIds.includes(id)
            ? filters.labelIds.filter(i => i !== id)
            : [...filters.labelIds, id];
        setFilter('labelIds', newIds);
    };

    return (
        <div className="space-y-1.5 p-1 max-h-64 overflow-y-auto">
            {labels?.map((l: Label) => (
                <div
                    key={l.id}
                    onClick={() => toggleLabel(l.id)}
                    className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-colors ${filters.labelIds.includes(l.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                >
                    <div className="h-4 w-4 rounded border border-gray-300 flex items-center justify-center bg-white">
                        {filters.labelIds.includes(l.id) && <div className="h-2 w-2 bg-trello-blue rounded-sm" />}
                    </div>
                    <div className="h-6 flex-1 rounded px-2 flex items-center text-xs font-bold text-white shadow-sm" style={{ backgroundColor: l.color }}>
                        {l.name}
                    </div>
                </div>
            ))}
        </div>
    );
};

const MembersFilter: React.FC = () => {
    const { data: members } = useBoardMembers();
    const { filters, setFilter } = useUIStore();

    const toggleMember = (id: string) => {
        const newIds = filters.memberIds.includes(id)
            ? filters.memberIds.filter(i => i !== id)
            : [...filters.memberIds, id];
        setFilter('memberIds', newIds);
    };

    return (
        <div className="space-y-1.5 p-1 max-h-64 overflow-y-auto">
            {members?.map((m: Member) => (
                <div
                    key={m.id}
                    onClick={() => toggleMember(m.id)}
                    className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-colors ${filters.memberIds.includes(m.id) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                >
                    <div className="h-4 w-4 rounded border border-gray-300 flex items-center justify-center bg-white">
                        {filters.memberIds.includes(m.id) && <div className="h-2 w-2 bg-trello-blue rounded-sm" />}
                    </div>
                    {m.avatarUrl ? (
                        <img src={m.avatarUrl} className="h-6 w-6 rounded-full" alt={m.name} />
                    ) : (
                        <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold">
                            {m.name.charAt(0)}
                        </div>
                    )}
                    <span className="text-sm font-medium text-gray-700">{m.name}</span>
                </div>
            ))}
        </div>
    );
};

const DateFilter: React.FC = () => {
    const { filters, setFilter } = useUIStore();

    const options = [
        { id: 'overdue', label: 'Overdue' },
        { id: 'next-day', label: 'Due in the next day' },
        { id: 'next-week', label: 'Due in the next week' },
        { id: 'next-month', label: 'Due in the next month' },
        { id: 'none', label: 'No due date' },
    ];

    return (
        <div className="space-y-1 p-1 w-64">
            {options.map((opt) => (
                <div
                    key={opt.id}
                    onClick={() => setFilter('dateFilter', filters.dateFilter === opt.id ? null : opt.id)}
                    className={`flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-all ${filters.dateFilter === opt.id ? 'bg-blue-50 ring-1 ring-blue-100 shadow-sm' : 'hover:bg-gray-50'}`}
                >
                    <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${filters.dateFilter === opt.id ? 'border-trello-blue bg-trello-blue' : 'border-gray-300 bg-white'}`}>
                            {filters.dateFilter === opt.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{opt.label}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FilterBar;
