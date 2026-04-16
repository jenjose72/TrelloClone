import React, { useState } from 'react';
import { Archive, Trash2, RefreshCcw } from 'lucide-react';
import { useArchivedCards } from '../../hooks/useBoards';
import { useUpdateCard, useDeleteCard } from '../../hooks/useCards';
import { useUIStore } from '../../store/uiStore';
import ConfirmModal from '../ui/ConfirmModal';
import type { Card } from '../../types';

interface ArchivedItemsProps {
    boardId: string;
}

const ArchivedItems: React.FC<ArchivedItemsProps> = ({ boardId }) => {
    const { data: archivedCards = [] } = useArchivedCards(boardId);
    const updateMutation = useUpdateCard(boardId);
    const deleteMutation = useDeleteCard(boardId);
    const addToast = useUIStore(state => state.addToast);
    const [cardToDelete, setCardToDelete] = useState<Card | null>(null);

    const handleConfirmDelete = () => {
        if (!cardToDelete) return;
        deleteMutation.mutate(cardToDelete.id, {
            onSuccess: () => {
                addToast(`Card "${cardToDelete.title}" deleted`, 'success');
                setCardToDelete(null);
            },
            onError: () => {
                addToast(`Failed to delete card "${cardToDelete.title}"`, 'error');
            }
        });
    };

    if (archivedCards.length === 0) {
        return (
            <div className="p-8 text-center text-gray-500">
                <Archive size={40} className="mx-auto mb-4 opacity-10" />
                <p className="text-sm">No archived cards</p>
            </div>
        );
    }

    return (
        <>
            <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
                {archivedCards.map((card) => (
                    <div key={card.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100 group animate-fade-in shadow-sm hover:shadow-md transition-all">
                        <div className="text-sm font-semibold text-[#172b4d] mb-2">{card.title}</div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => updateMutation.mutate({ id: card.id, data: { archived: false } })}
                                className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50 px-2 py-1 rounded transition-colors shadow-sm"
                            >
                                <RefreshCcw size={10} />
                                <span>Restore to board</span>
                            </button>
                            <button
                                onClick={() => setCardToDelete(card)}
                                className="text-[11px] font-bold text-red-600 hover:text-red-700 flex items-center gap-1 bg-red-50 px-2 py-1 rounded transition-colors ml-auto opacity-0 group-hover:opacity-100 shadow-sm"
                            >
                                <Trash2 size={10} />
                                <span>Delete</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <ConfirmModal
                isOpen={!!cardToDelete}
                onClose={() => setCardToDelete(null)}
                onConfirm={handleConfirmDelete}
                title="Delete Card"
                message={`Are you sure you want to delete the card "${cardToDelete?.title}"? This action cannot be undone.`}
                confirmText={deleteMutation.isPending ? 'Deleting...' : 'Delete Card'}
                isLoading={deleteMutation.isPending}
                variant="danger"
            />
        </>
    );
};

export default ArchivedItems;
