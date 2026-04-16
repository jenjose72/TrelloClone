import React, { useState } from 'react';
import { Layout, AlignLeft, Trash2, Archive, Copy, ArrowRight } from 'lucide-react';
import { useCard, useUpdateCard, useDeleteCard, useCreateCard } from '../../hooks/useCards';
import { useBoard } from '../../hooks/useBoards';
import { useQueryClient } from '@tanstack/react-query';
import Modal from '../ui/Modal';
import CardLabels from './CardLabels';
import CardMembers from './CardMembers';
import CardDueDate from './CardDueDate';
import CardChecklist from './CardChecklist';
import Button from '../ui/Button';
import Popover from '../ui/Popover';
import ConfirmModal from '../ui/ConfirmModal';
import { useUIStore } from '../../store/uiStore';
import type { Board, Card, List, Member, Label } from '../../types';

interface CardModalProps {
    cardId: string;
    boardId: string;
    onClose: () => void;
}

const CardModal: React.FC<CardModalProps> = ({ cardId, boardId, onClose }) => {
    const queryClient = useQueryClient();

    // Attempt to get initial card data from board cache for instant loading
    const boardData = queryClient.getQueryData<Board>(['board', boardId]);
    const initialCard = boardData?.lists?.flatMap((l: List) => l.cards || []).find((c: Card) => c.id === cardId);

    const { data: card, isLoading, error } = useCard(cardId, initialCard);
    const { data: board } = useBoard(boardId);
    const updateMutation = useUpdateCard(boardId);
    const deleteMutation = useDeleteCard(boardId);
    const createMutation = useCreateCard(boardId);
    const addToast = useUIStore((state) => state.addToast);

    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [openPopover, setOpenPopover] = useState<'move' | 'copy' | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    React.useEffect(() => {
        if (card) {
            setTitle(card.title || '');
            setDesc(card.description || '');
        }
    }, [card]);

    const handleTitleBlur = () => {
        if (title.trim() && title !== card?.title) {
            updateMutation.mutate({ id: cardId, data: { title } });
        }
    };

    const handleDescSave = () => {
        updateMutation.mutate({ id: cardId, data: { description: desc } });
        setIsEditingDesc(false);
    };

    const handleDelete = () => {
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        deleteMutation.mutate(cardId, {
            onSuccess: () => {
                addToast(`Card "${card?.title}" deleted`, 'success');
                onClose();
            },
            onError: () => {
                addToast(`Failed to delete card "${card?.title}"`, 'error');
            }
        });
    };

    const toggleArchive = () => {
        updateMutation.mutate({ id: cardId, data: { archived: !card?.archived } });
    };

    const handleMove = (listId: string) => {
        updateMutation.mutate({ id: cardId, data: { listId } });
        setOpenPopover(null);
    };

    const handleCopy = (listId: string) => {
        if (!card) return;
        createMutation.mutate({ listId, title: `Copy of ${card.title}` }, {
            onSuccess: () => {
                setOpenPopover(null);
                // Optionally navigate to the new card or just close
            }
        });
    };

    if (error || (!card && !isLoading)) return <Modal onClose={onClose}><div className="text-center p-12">Card not found</div></Modal>;

    const currentList = board?.lists?.find((l: List) => l.id === card.listId);

    return (
        <Modal onClose={onClose}>
            <div className="flex flex-col md:flex-row gap-8 relative">
                {/* Close button for Modal if not already handled by Modal component */}

                {/* Left Column */}
                <div className="flex-1">
                    {/* Title Section */}
                    <div className="flex items-start gap-3 mb-8">
                        <Layout size={20} className="mt-2 text-[#42526e]" />
                        <div className="flex-1">
                            <input
                                className="w-full text-xl font-semibold bg-transparent border-transparent border-2 focus:border-trello-blue focus:bg-white rounded px-1 -ml-1 py-1 focus:outline-none text-[#172b4d]"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                onBlur={handleTitleBlur}
                            />
                            <p className="text-sm text-gray-500 mt-1 ml-1">
                                in list <span className="underline cursor-pointer font-medium">{currentList?.title || 'Unknown'}</span>
                            </p>
                        </div>
                    </div>

                    {/* Labels & Members Summary */}
                    <div className="flex flex-wrap gap-8 mb-8 ml-8">
                        <div>
                            <h4 className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-tighter">Members</h4>
                            <div className="flex -space-x-2">
                                {(card.members || []).map((m: { member: Member; memberId: string }) => (
                                    <img key={m.memberId} src={m.member.avatarUrl || ''} className="w-8 h-8 rounded-full border-2 border-white object-cover" title={m.member.name} />
                                ))}
                                <CardMembers
                                    boardId={boardId}
                                    cardId={cardId}
                                    activeMembers={card.members || []}
                                    trigger={
                                        <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center cursor-pointer hover:bg-black/10 ml-2">
                                            <span className="text-gray-600">+</span>
                                        </div>
                                    }
                                />
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-tighter">Labels</h4>
                            <div className="flex flex-wrap gap-1">
                                {(card.labels || []).map((l: { label: Label }) => (
                                    <div key={l.label.id} className="h-8 px-3 rounded flex items-center text-white text-xs font-bold shadow-sm" style={{ backgroundColor: l.label.color }}>
                                        {l.label.name}
                                    </div>
                                ))}
                                <CardLabels
                                    boardId={boardId}
                                    cardId={cardId}
                                    activeLabels={(card.labels || []).map((l: any) => l.label)}
                                    trigger={
                                        <div className="w-8 h-8 rounded bg-black/5 flex items-center justify-center cursor-pointer hover:bg-black/10">
                                            <span className="text-gray-600">+</span>
                                        </div>
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    {/* Description Section */}
                    <div className="flex items-start gap-3 mb-8">
                        <AlignLeft size={20} className="mt-1 text-[#42526e]" />
                        <div className="flex-1">
                            <h3 className="text-base font-semibold text-[#172b4d] mb-4">Description</h3>
                            {isEditingDesc ? (
                                <div>
                                    <textarea
                                        autoFocus
                                        className="w-full min-h-[100px] p-3 text-sm border-2 border-trello-blue rounded focus:outline-none shadow-inner"
                                        value={desc}
                                        onChange={(e) => setDesc(e.target.value)}
                                        placeholder="Add a more detailed description..."
                                    />
                                    <div className="flex items-center gap-2 mt-2">
                                        <Button onClick={handleDescSave} size="sm">Save</Button>
                                        <button onClick={() => setIsEditingDesc(false)} className="p-1 px-3 hover:bg-black/5 rounded text-sm font-medium text-gray-600">Cancel</button>
                                    </div>
                                </div>
                            ) : (
                                <div
                                    onClick={() => setIsEditingDesc(true)}
                                    className={`min-h-[60px] p-3 rounded text-sm cursor-pointer transition-colors ${desc ? 'hover:bg-black/5 text-[#172b4d]' : 'bg-[#091e420f] hover:bg-[#091e4224] text-[#172b4d] font-medium'}`}
                                >
                                    {desc || 'Add a more detailed description...'}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Checklist Section */}
                    <CardChecklist cardId={cardId} items={card.checklistItems || []} />
                </div>

                {/* Right Sidebar */}
                <div className="w-full md:w-48 shrink-0">
                    <h4 className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-tighter">Add to card</h4>
                    <div className="flex flex-col mb-6">
                        <CardMembers boardId={boardId} cardId={cardId} activeMembers={card.members || []} />
                        <CardLabels boardId={boardId} cardId={cardId} activeLabels={(card.labels || []).map((l: { label: Label }) => l.label)} />
                        <CardDueDate boardId={boardId} cardId={cardId} dueDate={card.dueDate} />
                    </div>

                    <h4 className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-tighter">Actions</h4>
                    <div className="flex flex-col gap-2">
                        <div className="relative">
                            <button
                                onClick={() => setOpenPopover(openPopover === 'move' ? null : 'move')}
                                className={`w-full text-left px-3 py-1.5 rounded-[4px] text-sm font-medium flex items-center gap-2 transition-colors ${openPopover === 'move' ? 'bg-black/10 shadow-inner' : 'bg-black/5 hover:bg-black/10'}`}
                            >
                                <ArrowRight size={16} />
                                <span>Move</span>
                            </button>
                            {openPopover === 'move' && (
                                <Popover title="Move card" onClose={() => setOpenPopover(null)}>
                                    <div className="space-y-1 w-64">
                                        <p className="text-xs font-bold text-gray-600 uppercase tracking-tighter mb-2">Select destination</p>
                                        {board?.lists?.map(list => (
                                            <div
                                                key={list.id}
                                                onClick={() => handleMove(list.id)}
                                                className={`p-2 rounded cursor-pointer flex items-center justify-between group ${list.id === card.listId ? 'bg-blue-50 text-trello-blue font-bold pointer-events-none' : 'hover:bg-black/5'}`}
                                            >
                                                <span className="text-sm">{list.title}</span>
                                                {list.id === card.listId && <span className="text-[10px] uppercase font-bold tracking-tighter">(Current)</span>}
                                            </div>
                                        ))}
                                    </div>
                                </Popover>
                            )}
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => setOpenPopover(openPopover === 'copy' ? null : 'copy')}
                                className={`w-full text-left px-3 py-1.5 rounded-[4px] text-sm font-medium flex items-center gap-2 transition-colors ${openPopover === 'copy' ? 'bg-black/10 shadow-inner' : 'bg-black/5 hover:bg-black/10'}`}
                            >
                                <Copy size={16} />
                                <span>Copy</span>
                            </button>
                            {openPopover === 'copy' && (
                                <Popover title="Copy card" onClose={() => setOpenPopover(null)}>
                                    <div className="space-y-1 w-64">
                                        <p className="text-xs font-bold text-gray-600 uppercase tracking-tighter mb-2">Select destination list</p>
                                        {board?.lists?.map(list => (
                                            <div
                                                key={list.id}
                                                onClick={() => handleCopy(list.id)}
                                                className="p-2 rounded hover:bg-black/5 cursor-pointer text-sm"
                                            >
                                                {list.title}
                                            </div>
                                        ))}
                                    </div>
                                </Popover>
                            )}
                        </div>

                        <button
                            onClick={toggleArchive}
                            className={`w-full text-left px-3 py-1.5 rounded-[4px] text-sm font-medium flex items-center gap-2 transition-colors ${card.archived ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' : 'bg-black/5 hover:bg-black/10 text-[#172b4d]'}`}
                        >
                            <Archive size={16} />
                            <span>{card.archived ? 'Send to board' : 'Archive'}</span>
                        </button>
                        <button
                            onClick={handleDelete}
                            className="w-full text-left px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-[4px] text-sm font-medium flex items-center gap-2 transition-colors"
                        >
                            <Trash2 size={16} />
                            <span>Delete</span>
                        </button>
                    </div>
                </div>
            </div>

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Delete Card"
                message={`Are you sure you want to delete the card "${card?.title}"? This action cannot be undone.`}
                confirmText={deleteMutation.isPending ? 'Deleting...' : 'Delete Card'}
                isLoading={deleteMutation.isPending}
                variant="danger"
            />
        </Modal>
    );
};

export default CardModal;
