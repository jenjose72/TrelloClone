import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBoards, useDeleteBoard } from '../../hooks/useBoards';
import Spinner from '../ui/Spinner';
import CreateBoardModal from './CreateBoardModal';
import { Star, Trash2, Plus } from 'lucide-react';
import ConfirmModal from '../ui/ConfirmModal';
import { useUIStore } from '../../store/uiStore';
import { useQueryClient } from '@tanstack/react-query';
import * as boardsApi from '../../api/boards.api';

interface BoardGridProps {
    starred?: boolean;
}

const BoardGrid: React.FC<BoardGridProps> = ({ starred = false }) => {
    const { data: boards, isLoading, error } = useBoards();
    const queryClient = useQueryClient();
    const deleteBoard = useDeleteBoard();
    const addToast = useUIStore(state => state.addToast);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState<{ id: string, title: string } | null>(null);

    const prefetchBoard = (id: string) => {
        queryClient.prefetchQuery({
            queryKey: ['board', id],
            queryFn: () => boardsApi.getBoard(id),
            staleTime: 1000 * 60 * 5, // 5 minutes
        });
    };

    if (isLoading) return <Spinner className="w-8 h-8 text-blue-500" />;
    if (error) return <div className="text-red-500">Failed to load boards</div>;

    const displayBoards = starred
        ? boards?.filter(b => b.isStarred)
        : boards?.filter(b => !b.isStarred);

    const handleDeleteClick = (e: React.MouseEvent, id: string, title: string) => {
        e.preventDefault();
        e.stopPropagation();
        setDeleteConfirm({ id, title });
    };

    const handleConfirmDelete = () => {
        if (deleteConfirm) {
            deleteBoard.mutate(deleteConfirm.id, {
                onSuccess: () => {
                    addToast(`Board "${deleteConfirm.title}" deleted successfully`, 'success');
                    setDeleteConfirm(null);
                },
                onError: () => {
                    addToast(`Failed to delete board "${deleteConfirm.title}"`, 'error');
                }
            });
        }
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
            {displayBoards?.map((board, index) => (
                <Link
                    key={board.id}
                    to={`/boards/${board.id}`}
                    onMouseEnter={() => prefetchBoard(board.id)}
                    className="group relative block aspect-video rounded-lg p-4 text-white font-bold text-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-white/10 animate-fade-in-up opacity-0"
                    style={{
                        background: board.background,
                        animationDelay: `${index * 80}ms`
                    }}
                >
                    {/* Overlay for better text contrast */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />

                    {/* Board Title */}
                    <span className="relative z-10 line-clamp-2">{board.title}</span>

                    {/* Delete Button */}
                    <button
                        onClick={(e) => handleDeleteClick(e, board.id, board.title)}
                        className="absolute top-3 right-3 p-2 rounded-lg hover:bg-black/30 text-white/70 hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 backdrop-blur-sm"
                        title="Delete board"
                    >
                        <Trash2 size={16} />
                    </button>

                    {/* Star Icon */}
                    <div
                        className={`absolute bottom-3 right-3 transition-all duration-200 z-10 ${board.isStarred ? 'opacity-100 transform-none text-yellow-300' : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-white/50'}`}
                    >
                        <Star size={18} fill={board.isStarred ? "currentColor" : "none"} />
                    </div>
                </Link>
            ))}

            {/* Create New Board Card - Only show on non-starred view */}
            {!starred && (
                <div
                    onClick={() => setIsModalOpen(true)}
                    style={{ animationDelay: `${(displayBoards?.length || 0) * 80}ms` }}
                    className="aspect-video rounded-lg bg-gray-200 flex flex-col items-center justify-center text-gray-700 font-semibold hover:bg-gray-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer transition-all duration-300 shadow-md animate-fade-in-up opacity-0 group"
                >
                    <Plus size={28} className="text-gray-600 mb-2" />
                    <span className="text-sm font-bold">Create new board</span>
                </div>
            )}

            {isModalOpen && <CreateBoardModal onClose={() => setIsModalOpen(false)} />}

            <ConfirmModal
                isOpen={!!deleteConfirm}
                onClose={() => setDeleteConfirm(null)}
                onConfirm={handleConfirmDelete}
                title="Delete Board"
                message={`Are you sure you want to delete board "${deleteConfirm?.title}"? This action cannot be undone.`}
                confirmText={deleteBoard.isPending ? 'Deleting...' : 'Delete Board'}
                isLoading={deleteBoard.isPending}
                variant="danger"
            />
        </div>
    );
};

export default BoardGrid;
