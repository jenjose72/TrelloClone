import React from 'react';
import { useBoards } from '../hooks/useBoards';
import BoardGrid from '../components/home/BoardGrid';
import { Star } from 'lucide-react';

const HomePage: React.FC = () => {
    const { data: boards } = useBoards();
    const starredBoards = boards?.filter(b => b.isStarred) || [];

    return (
        <div className="min-h-screen bg-trello-modal flex flex-col">
            {/* Header Section */}
            <div className="px-4 py-6 sm:py-8">
                <div className="w-full max-w-6xl mx-auto">
                    <h2 className="text-2xl font-bold text-[#172b4d] mb-8">
                        Boards
                    </h2>

                    {/* Starred Boards Section */}
                    {starredBoards.length > 0 && (
                        <div className="mb-10">
                            <div className="flex items-center gap-2 mb-4">
                                <Star size={18} className="text-yellow-500" fill="currentColor" />
                                <h3 className="text-sm font-bold text-[#172b4d] uppercase tracking-wider">Starred Boards</h3>
                            </div>
                            <BoardGrid starred={true} />
                        </div>
                    )}

                    {/* All Boards Section */}
                    <div>
                        <h3 className="text-sm font-bold text-[#172b4d] uppercase tracking-wider mb-4">
                            Your Boards
                        </h3>
                        <BoardGrid starred={false} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
