import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useSortable, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { List } from '../../types';
import { useDeleteList, useUpdateList } from '../../hooks/useLists';
import { useCreateCard } from '../../hooks/useCards';
import { useUIStore } from '../../store/uiStore';
import Button from '../ui/Button';
import CardTile from '../card/CardTile';
import ConfirmModal from '../ui/ConfirmModal';

interface ListColumnProps {
    list: List;
}

const ListColumn: React.FC<ListColumnProps> = ({ list }) => {
    const { searchQuery, filters } = useUIStore();
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(list.title);

    const updateMutation = useUpdateList(list.boardId);
    const deleteMutation = useDeleteList(list.boardId);
    const addToast = useUIStore(state => state.addToast);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    // Filter cards
    const filteredCards = (list.cards || []).filter(card => {
        // Archived cards should not be shown on the board
        if (card.archived) return false;

        // Search query filter
        if (searchQuery && !card.title.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }

        // Labels filter
        if (filters.labelIds.length > 0) {
            const cardLabelIds = card.labels.map(l => l.label.id);
            if (!filters.labelIds.some(id => cardLabelIds.includes(id))) {
                return false;
            }
        }

        // Members filter
        if (filters.memberIds.length > 0) {
            const cardMemberIds = card.members.map(m => m.memberId);
            if (!filters.memberIds.some(id => cardMemberIds.includes(id))) {
                return false;
            }
        }

        // Due date filter
        if (filters.dateFilter) {
            if (filters.dateFilter === 'none') {
                if (card.dueDate) return false;
            } else {
                if (!card.dueDate) return false;
                const dueDate = new Date(card.dueDate);
                const now = new Date();

                if (filters.dateFilter === 'overdue') {
                    if (dueDate >= now) return false;
                } else if (filters.dateFilter === 'next-day') {
                    const tomorrow = new Date();
                    tomorrow.setDate(now.getDate() + 1);
                    if (dueDate < now || dueDate > tomorrow) return false;
                } else if (filters.dateFilter === 'next-week') {
                    const nextWeek = new Date();
                    nextWeek.setDate(now.getDate() + 7);
                    if (dueDate < now || dueDate > nextWeek) return false;
                } else if (filters.dateFilter === 'next-month') {
                    const nextMonth = new Date();
                    nextMonth.setMonth(now.getMonth() + 1);
                    if (dueDate < now || dueDate > nextMonth) return false;
                }
            }
        }

        return true;
    });

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: list.id,
        data: {
            type: 'List',
            data: list,
        },
    });

    const style = {
        transition,
        transform: CSS.Translate.toString(transform),
    };

    const handleUpdate = () => {
        if (title.trim() && title !== list.title) {
            updateMutation.mutate({ id: list.id, data: { title } });
        }
        setIsEditing(false);
    };

    const handleDelete = () => {
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        deleteMutation.mutate(list.id, {
            onSuccess: () => {
                addToast(`List "${list.title}" deleted`, 'success');
                setIsDeleteModalOpen(false);
            },
            onError: () => {
                addToast(`Failed to delete list "${list.title}"`, 'error');
            }
        });
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="w-[272px] bg-trello-list/40 rounded-[12px] h-[150px] shrink-0 border-2 border-dashed border-black/10"
            />
        );
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="w-[272px] bg-[#f1f2f4] rounded-[12px] flex flex-col max-h-full shrink-0 shadow-sm border border-[#091e4214] animate-slide-in-bottom"
        >
            <div
                {...attributes}
                {...listeners}
                className="p-2 pt-3 pl-4 flex items-center justify-between group cursor-grab active:cursor-grabbing"
            >
                {isEditing ? (
                    <div className="flex-1 mr-2 px-1" onClick={e => e.stopPropagation()}>
                        <input
                            autoFocus
                            className="w-full px-2 py-1 text-sm font-semibold text-[#172b4d] bg-white border-2 border-trello-blue rounded focus:outline-none shadow-inner"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onBlur={handleUpdate}
                            onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
                        />
                    </div>
                ) : (
                    <h2
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsEditing(true);
                        }}
                        className="flex-1 text-[14px] font-semibold text-[#172b4d] px-2 py-1 cursor-pointer leading-tight truncate"
                    >
                        {list.title}
                    </h2>
                )}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleDelete();
                    }}
                    className="p-1.5 mr-1 rounded-md hover:bg-[#091e4214] opacity-0 group-hover:opacity-100 transition-opacity text-[#44546f]"
                >
                    <X size={14} />
                </button>
            </div>

            {/* Cards Area */}
            <div className="flex-1 overflow-y-auto px-2 pb-1 min-h-[10px] space-y-2">
                <SortableContext items={filteredCards.map(c => c.id)} strategy={verticalListSortingStrategy}>
                    {filteredCards.map((card) => (
                        <CardTile key={card.id} card={card} />
                    ))}
                </SortableContext>
                {filteredCards.length === 0 && searchQuery && (
                    <div className="p-4 text-center text-[#5e6c84] text-xs italic">
                        No cards match your search
                    </div>
                )}
            </div>

            {/* Add Card Section */}
            <AddCardSection listId={list.id} boardId={list.boardId} />

            <ConfirmModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Delete List"
                message={`Are you sure you want to delete the list "${list.title}" and all its cards?`}
                confirmText={deleteMutation.isPending ? 'Deleting...' : 'Delete List'}
                isLoading={deleteMutation.isPending}
                variant="danger"
            />
        </div>
    );
};

const AddCardSection: React.FC<{ listId: string; boardId: string }> = ({ listId, boardId }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [title, setTitle] = useState('');
    const createMutation = useCreateCard(boardId);

    const handleCreate = () => {
        if (title.trim()) {
            const currentTitle = title;
            setTitle('');
            setIsAdding(false);
            createMutation.mutate({ listId, title: currentTitle }, {
                onError: () => {
                    // Restore if it fails? Or just show toast.
                    // For now, let's keep it simple and just show toast (which we already do via mutation hook)
                    // If I wanted to be super pro, I'd restore the state, but usually optimistic is fine here.
                }
            });
        }
    };

    if (isAdding) {
        return (
            <div className="p-2 animate-scale-in">
                <textarea
                    autoFocus
                    placeholder="Enter a title for this card..."
                    className="w-full p-2 mb-2 bg-white rounded-[8px] shadow-sm text-sm focus:outline-none border-2 border-trello-blue min-h-[60px]"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleCreate();
                        }
                    }}
                />
                <div className="flex items-center gap-2 animate-fade-in">
                    <Button onClick={handleCreate} size="sm">Add card</Button>
                    <button onClick={() => setIsAdding(false)} className="p-1 px-2 hover:bg-black/5 rounded text-gray-600">
                        <X size={20} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-2 pt-0 pb-3">
            <button
                onClick={() => setIsAdding(true)}
                className="w-full text-left p-2 rounded-lg hover:bg-[#091e4214] text-[#44546f] text-sm font-medium flex items-center gap-2 transition-colors"
            >
                <span>+ Add a card</span>
            </button>
        </div>
    );
};

export default ListColumn;
