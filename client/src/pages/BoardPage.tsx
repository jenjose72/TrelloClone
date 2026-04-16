import React from 'react';
import { useParams } from 'react-router-dom';
import { useBoard } from '../hooks/useBoards';
import BoardHeader from '../components/board/BoardHeader';
import FilterBar from '../components/board/FilterBar';
import BoardCanvas from '../components/board/BoardCanvas';
import CardModal from '../components/card/CardModal';
import Spinner from '../components/ui/Spinner';
import { useUIStore } from '../store/uiStore';

const BoardPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { data: board, isLoading, error } = useBoard(id || '');
    const activeCardId = useUIStore(state => state.activeCardId);
    const closeCard = useUIStore(state => state.closeCard);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#0079bf]">
                <Spinner className="text-white w-12 h-12" />
            </div>
        );
    }

    if (error || !board) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#0079bf] text-white">
                <h2 className="text-2xl font-bold">Board not found</h2>
                <p className="mt-2 text-white/80">The requested board could not be loaded.</p>
            </div>
        );
    }

    return (
        <div
            className="flex flex-col h-full overflow-hidden"
            style={{ background: board.background }}
        >
            <BoardHeader boardId={board.id} title={board.title} isStarred={board.isStarred} />
            <div className="px-4 mt-2">
                <FilterBar boardId={board.id} />
            </div>
            <main className="flex-1 flex overflow-hidden">
                <BoardCanvas boardId={board.id} lists={board.lists || []} />
            </main>

            {activeCardId && (
                <CardModal
                    cardId={activeCardId}
                    boardId={board.id}
                    onClose={closeCard}
                />
            )}
        </div>
    );
};

export default BoardPage;
