import React, { useState } from 'react';
import { Layout, Star, MoreHorizontal, Trash2, Archive } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUpdateBoard, useDeleteBoard } from '../../hooks/useBoards';
import Popover from '../ui/Popover';
import ConfirmModal from '../ui/ConfirmModal';
import { useUIStore } from '../../store/uiStore';
import ArchivedItems from './ArchivedItems';

interface BoardHeaderProps {
    boardId: string;
    title: string;
    isStarred: boolean;
}

const BoardHeader: React.FC<BoardHeaderProps> = ({ boardId, title: initialTitle, isStarred }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(initialTitle);
    const [openPopover, setOpenPopover] = useState<'menu' | 'archived' | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const updateMutation = useUpdateBoard();
    const deleteMutation = useDeleteBoard();
    const addToast = useUIStore(state => state.addToast);
    const navigate = useNavigate();

    const handleUpdate = () => {
        if (title.trim() && title !== initialTitle) {
            updateMutation.mutate({ id: boardId, data: { title } });
        }
        setIsEditing(false);
    };

    const toggleStar = () => {
        updateMutation.mutate({ id: boardId, data: { isStarred: !isStarred } });
    };

    const handleConfirmDelete = () => {
        deleteMutation.mutate(boardId, {
            onSuccess: () => {
                addToast(`Board "${initialTitle}" deleted`, 'success');
                navigate('/');
            },
            onError: () => {
                addToast(`Failed to delete board "${initialTitle}"`, 'error');
            }
        });
    };

    return (
        <header className="h-12 bg-black/20 backdrop-blur-sm flex items-center px-4 justify-between text-white border-b border-white/10 shrink-0 relative z-30">
            <div className="flex items-center gap-4">
                {isEditing ? (
                    <input
                        autoFocus
                        className="text-lg font-bold px-2 py-1 rounded bg-white text-[#172b4d] border-none focus:outline-none w-auto min-w-[100px] animate-scale-in"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={handleUpdate}
                        onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
                    />
                ) : (
                    <h1
                        onClick={() => setIsEditing(true)}
                        className="text-lg font-bold px-2 py-1 rounded hover:bg-white/20 cursor-pointer transition-colors truncate max-w-[300px] animate-fade-in"
                    >
                        {initialTitle}
                    </h1>
                )}

                <button
                    onClick={toggleStar}
                    className={`p-1.5 rounded hover:bg-white/20 star-transition ${isStarred ? 'text-yellow-400 animate-pop' : 'text-white'}`}
                    title={isStarred ? "Unstar board" : "Star board"}
                >
                    <Star size={18} fill={isStarred ? "currentColor" : "none"} strokeWidth={isStarred ? 0 : 2} />
                </button>

                <div className="w-[1px] h-6 bg-white/20" />
                <button className="flex items-center gap-2 px-2 py-1 rounded hover:bg-white/20 transition-colors">
                    <Layout size={18} />
                    <span className="text-sm font-medium">Board</span>
                </button>
            </div>

            <div className="flex items-center gap-2">
                <div className="relative">
                    <button
                        onClick={() => setOpenPopover(openPopover === 'menu' ? null : 'menu')}
                        className={`p-1.5 rounded hover:bg-white/20 transition-colors ${openPopover === 'menu' ? 'bg-white/20' : ''}`}
                        title="Show menu"
                    >
                        <MoreHorizontal size={20} />
                    </button>

                    {openPopover === 'menu' && (
                        <Popover title="Board Actions" onClose={() => setOpenPopover(null)}>
                            <div className="w-64">
                                <button
                                    onClick={() => setOpenPopover('archived')}
                                    className="w-full flex items-center gap-2 p-2 rounded hover:bg-black/5 transition-colors text-sm text-[#172b4d]"
                                >
                                    <Archive size={16} />
                                    <span>Archived Items</span>
                                </button>
                                <div className="h-px bg-gray-100 my-1" />
                                <button
                                    onClick={() => {
                                        setIsDeleteModalOpen(true);
                                        setOpenPopover(null);
                                    }}
                                    className="w-full flex items-center gap-2 p-2 rounded hover:bg-red-50 text-red-600 transition-colors text-sm"
                                >
                                    <Trash2 size={16} />
                                    <span>Delete Board</span>
                                </button>
                            </div>
                        </Popover>
                    )}

                    {openPopover === 'archived' && (
                        <Popover title="Archived Items" onClose={() => setOpenPopover(null)} width="w-80">
                            <ArchivedItems boardId={boardId} />
                        </Popover>
                    )}
                </div>
            </div>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Delete Board"
                message={`Are you sure you want to delete board "${initialTitle}"? This action cannot be undone.`}
                confirmText={deleteMutation.isPending ? 'Deleting...' : 'Delete Board'}
                isLoading={deleteMutation.isPending}
                variant="danger"
            />
        </header>
    );
};

export default BoardHeader;
