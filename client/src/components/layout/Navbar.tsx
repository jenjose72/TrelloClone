import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Layout, Search, Bell, Info, Plus, ChevronDown, User, LogOut, Clock, Star } from 'lucide-react';
import { useBoards } from '../../hooks/useBoards';
import CreateBoardModal from '../home/CreateBoardModal';
import Popover from '../ui/Popover';

const Navbar: React.FC = () => {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [openPopover, setOpenPopover] = useState<'recent' | 'profile' | 'search' | 'starred' | 'notifications' | 'info' | null>(null);
    const [recentBoardIds, setRecentBoardIds] = useState<string[]>(() => {
        const stored = localStorage.getItem('recentBoards');
        return stored ? JSON.parse(stored) : [];
    });
    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();
    const { id: currentBoardId } = useParams<{ id: string }>();
    const { data: allBoards } = useBoards();

    useEffect(() => {
        if (currentBoardId) {
            const stored = localStorage.getItem('recentBoards');
            let ids: string[] = stored ? JSON.parse(stored) : [];
            ids = [currentBoardId, ...ids.filter(id => id !== currentBoardId)].slice(0, 5);
            localStorage.setItem('recentBoards', JSON.stringify(ids));
            setRecentBoardIds(ids);
        }
    }, [currentBoardId]);

    const recentBoards = allBoards?.filter(b => recentBoardIds.includes(b.id))
        .sort((a, b) => recentBoardIds.indexOf(a.id) - recentBoardIds.indexOf(b.id));

    const starredBoards = allBoards?.filter(b => b.isStarred);

    const filteredBoards = allBoards?.filter(b =>
        b.title.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5);

    return (
        <nav className="h-12 bg-[#026aa7] border-b border-white/10 flex items-center justify-between px-4 text-white z-50 relative">
            <div className="flex items-center gap-4">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-1.5 hover:bg-white/20 px-2 py-1 rounded transition-colors group">
                    <Layout size={18} className="group-hover:rotate-12 transition-transform" />
                    <span className="text-lg font-black tracking-tighter">FlowBoard</span>
                </Link>

                {/* Left Links */}
                <div className="hidden md:flex items-center gap-1">
                    <button
                        onClick={() => navigate('/')}
                        className="px-3 py-1.5 rounded hover:bg-white/20 text-sm font-medium transition-colors flex items-center gap-1"
                    >
                        <span>Boards</span>
                        <ChevronDown size={14} />
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setOpenPopover(openPopover === 'recent' ? null : 'recent')}
                            className={`px-3 py-1.5 rounded hover:bg-white/20 text-sm font-medium transition-colors flex items-center gap-1 ${openPopover === 'recent' ? 'bg-white/20' : ''}`}
                        >
                            <span>Recent</span>
                            <ChevronDown size={14} />
                        </button>
                        {openPopover === 'recent' && (
                            <Popover title="Recent boards" onClose={() => setOpenPopover(null)}>
                                <div className="space-y-1 w-64">
                                    {(recentBoards || []).length > 0 ? (
                                        recentBoards?.map(board => (
                                            <div
                                                key={board.id}
                                                onClick={() => {
                                                    navigate(`/boards/${board.id}`);
                                                    setOpenPopover(null);
                                                }}
                                                className="flex items-center gap-3 p-2 rounded hover:bg-black/5 cursor-pointer"
                                            >
                                                <div className="w-8 h-6 rounded-sm bg-blue-500 shrink-0" style={{ background: board.background }} />
                                                <div className="flex flex-col overflow-hidden">
                                                    <span className="text-sm font-semibold truncate">{board.title}</span>
                                                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">FlowBoard Workspace</span>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-4 text-center">
                                            <Clock size={32} className="mx-auto text-gray-300 mb-2" />
                                            <p className="text-sm text-gray-500">No recent boards found.</p>
                                        </div>
                                    )}
                                </div>
                            </Popover>
                        )}
                    </div>

                    <div className="relative">
                        <button
                            onClick={() => setOpenPopover(openPopover === 'starred' ? null : 'starred')}
                            className={`px-3 py-1.5 rounded hover:bg-white/20 text-sm font-medium transition-colors flex items-center gap-1 ${openPopover === 'starred' ? 'bg-white/20' : ''}`}
                        >
                            <span>Starred</span>
                            <ChevronDown size={14} />
                        </button>
                        {openPopover === 'starred' && (
                            <Popover title="Starred boards" onClose={() => setOpenPopover(null)}>
                                <div className="space-y-1 w-64">
                                    {(starredBoards || []).length > 0 ? (
                                        starredBoards?.map(board => (
                                            <div
                                                key={board.id}
                                                onClick={() => {
                                                    navigate(`/boards/${board.id}`);
                                                    setOpenPopover(null);
                                                }}
                                                className="flex items-center gap-3 p-2 rounded hover:bg-black/5 cursor-pointer"
                                            >
                                                <div className="w-8 h-6 rounded-sm bg-blue-500 shrink-0" style={{ background: board.background }} />
                                                <div className="flex flex-col overflow-hidden">
                                                    <span className="text-sm font-semibold truncate">{board.title}</span>
                                                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">FlowBoard Workspace</span>
                                                </div>
                                                <Star size={14} className="ml-auto text-yellow-500 fill-yellow-500" />
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-4 text-center">
                                            <Star size={32} className="mx-auto text-gray-300 mb-2" />
                                            <p className="text-sm text-gray-500">Star important boards to access them quickly from here.</p>
                                        </div>
                                    )}
                                </div>
                            </Popover>
                        )}
                    </div>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-3 py-1.5 bg-[#ebecf0]/20 hover:bg-[#ebecf0]/30 rounded text-sm font-bold transition-colors ml-1 flex items-center gap-1 shadow-sm"
                    >
                        <Plus size={16} />
                        <span>Create</span>
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative group hidden sm:block">
                    <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/70 group-focus-within:text-white transition-colors" />
                    <input
                        className="bg-white/20 hover:bg-white/30 focus:bg-white focus:text-[#172b4d] text-sm pl-8 pr-3 py-1.5 rounded-md outline-none transition-all w-48 focus:w-64 placeholder:text-white/60 focus:placeholder:text-gray-400"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={(e) => {
                            const val = e.target.value;
                            setSearchTerm(val);
                            if (val.length > 0) {
                                setOpenPopover('search');
                            } else {
                                setOpenPopover(null);
                            }
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && searchTerm.trim()) {
                                // For now, just close and clear, or navigate to first result
                                if (filteredBoards && filteredBoards.length > 0) {
                                    navigate(`/boards/${filteredBoards[0].id}`);
                                    setOpenPopover(null);
                                    setSearchTerm('');
                                }
                            }
                        }}
                    />
                    {openPopover === 'search' && (
                        <Popover title="Search results" onClose={() => setOpenPopover(null)}>
                            <div className="w-64 space-y-1">
                                <p className="text-xs font-bold text-gray-600 uppercase tracking-tighter mb-2">Matching Boards</p>
                                {(filteredBoards || []).length > 0 ? (
                                    filteredBoards?.map(board => (
                                        <div
                                            key={board.id}
                                            onClick={() => {
                                                navigate(`/boards/${board.id}`);
                                                setOpenPopover(null);
                                                setSearchTerm('');
                                            }}
                                            className="flex items-center gap-3 p-2 rounded hover:bg-black/5 cursor-pointer"
                                        >
                                            <div className="w-8 h-6 rounded-sm shadow-sm" style={{ background: board.background }} />
                                            <span className="text-sm truncate font-medium">{board.title}</span>
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-4 text-center text-gray-500 text-sm">
                                        No boards found for "{searchTerm}"
                                    </div>
                                )}
                                <div className="p-2 text-[10px] text-gray-400 text-center border-t mt-2">
                                    Press Enter to go to the first result
                                </div>
                            </div>
                        </Popover>
                    )}
                </div>

                {/* Icons */}
                <div className="relative">
                    <button
                        onClick={() => setOpenPopover(openPopover === 'notifications' ? null : 'notifications')}
                        className={`p-2 rounded-full hover:bg-white/20 transition-colors hidden sm:block ${openPopover === 'notifications' ? 'bg-white/20' : ''}`}
                    >
                        <Bell size={18} />
                    </button>
                    {openPopover === 'notifications' && (
                        <Popover title="Notifications" onClose={() => setOpenPopover(null)} width="w-80">
                            <div className="py-2">
                                <div className="flex flex-col gap-1 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
                                    <div className="flex gap-3 p-3 rounded-lg hover:bg-black/5 cursor-pointer animate-fade-in group">
                                        <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-100 transition-colors">
                                            <Star size={16} className="fill-blue-500" />
                                        </div>
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-sm text-[#172b4d] leading-snug">You starred <strong>Project Phoenix</strong></span>
                                            <span className="text-[11px] text-gray-400 mt-0.5 font-medium">2 minutes ago</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 p-3 rounded-lg hover:bg-black/5 cursor-pointer animate-fade-in opacity-80 group">
                                        <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0 group-hover:bg-green-100 transition-colors">
                                            <Plus size={16} />
                                        </div>
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-sm text-[#172b4d] leading-snug">New board <strong>Travel Planner</strong> created</span>
                                            <span className="text-[11px] text-gray-400 mt-0.5 font-medium">1 hour ago</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-center pt-3 border-t mt-2">
                                    <button className="text-xs text-blue-600 font-bold hover:underline">View all notifications</button>
                                </div>
                            </div>
                        </Popover>
                    )}
                </div>

                <div className="relative">
                    <button
                        onClick={() => setOpenPopover(openPopover === 'info' ? null : 'info')}
                        className={`p-2 rounded-full hover:bg-white/20 transition-colors hidden sm:block ${openPopover === 'info' ? 'bg-white/20' : ''}`}
                    >
                        <Info size={18} />
                    </button>
                    {openPopover === 'info' && (
                        <Popover title="Information" onClose={() => setOpenPopover(null)} width="w-80">
                            <div className="py-2">
                                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 mb-4 animate-scale-in">
                                    <p className="text-[13px] text-blue-900 leading-relaxed font-medium">
                                        <strong>FlowBoard</strong> is a collaborative task management tool inspired by Trello.
                                    </p>
                                </div>
                                <div className="space-y-4 px-1">
                                    <h5 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Keyboard Shortcuts</h5>
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-[#172b4d]">Space</span>
                                            <span className="text-[11px] text-gray-500 font-medium">Assign yourself</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-[#172b4d]">E</span>
                                            <span className="text-[11px] text-gray-500 font-medium">Edit title</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-[#172b4d]">C</span>
                                            <span className="text-[11px] text-gray-500 font-medium">Archive card</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-[#172b4d]">Enter</span>
                                            <span className="text-[11px] text-gray-500 font-medium">Open card</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Popover>
                    )}
                </div>

                {/* Avatar */}
                <div className="relative">
                    <div
                        onClick={() => setOpenPopover(openPopover === 'profile' ? null : 'profile')}
                        className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-[10px] font-bold border-2 border-white/20 hover:border-white transition-all cursor-pointer"
                    >
                        JS
                    </div>
                    {openPopover === 'profile' && (
                        <Popover title="Account" onClose={() => setOpenPopover(null)}>
                            <div className="w-64">
                                <div className="flex items-center gap-3 p-2 mb-2 border-b">
                                    <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-xs font-bold text-white">
                                        JS
                                    </div>
                                    <div className="flex flex-col overflow-hidden">
                                        <span className="text-sm font-bold truncate">John Smith</span>
                                        <span className="text-xs text-gray-500 truncate">john.smith@example.com</span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className="p-2 hover:bg-black/5 rounded cursor-pointer text-sm flex items-center gap-2">
                                        <User size={16} />
                                        <span>Profile and visibility</span>
                                    </div>
                                    <div className="p-2 hover:bg-black/5 rounded cursor-pointer text-sm flex items-center gap-2">
                                        <LogOut size={16} className="text-red-500" />
                                        <span className="text-red-500 font-medium">Log out</span>
                                    </div>
                                </div>
                            </div>
                        </Popover>
                    )}
                </div>
            </div>

            {isCreateModalOpen && (
                <CreateBoardModal onClose={() => setIsCreateModalOpen(false)} />
            )}
        </nav>
    );
};

export default Navbar;
