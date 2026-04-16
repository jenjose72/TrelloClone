import React, { useState } from 'react';
import { CheckSquare, Trash2 } from 'lucide-react';
import type { ChecklistItem } from '../../types';
import { useAddChecklistItem, useUpdateChecklistItem, useDeleteChecklistItem } from '../../hooks/useCards';
import Button from '../ui/Button';

interface CardChecklistProps {
    cardId: string;
    items: ChecklistItem[];
}

const CardChecklist: React.FC<CardChecklistProps> = ({ cardId, items }) => {
    const [newItemText, setNewItemText] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const addMutation = useAddChecklistItem(cardId);
    const updateMutation = useUpdateChecklistItem(cardId);
    const deleteMutation = useDeleteChecklistItem(cardId);

    const doneCount = items.filter(i => i.done).length;
    const progress = items.length > 0 ? (doneCount / items.length) * 100 : 0;

    const handleAddItem = () => {
        if (newItemText.trim()) {
            addMutation.mutate(newItemText, {
                onSuccess: () => {
                    setNewItemText('');
                    setIsAdding(false);
                }
            });
        }
    };

    return (
        <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
                <CheckSquare size={20} className="text-[#42526e]" />
                <h3 className="text-base font-semibold text-[#172b4d]">Checklist</h3>
            </div>

            <div className="ml-8 mb-4">
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500 w-8">{Math.round(progress)}%</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-trello-blue transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-2 group p-1 -ml-1 rounded hover:bg-black/5 animate-fade-in transition-colors">
                            <input
                                type="checkbox"
                                checked={item.done}
                                onChange={() => updateMutation.mutate({ itemId: item.id, data: { done: !item.done } })}
                                className="w-4 h-4 accent-trello-blue cursor-pointer"
                            />
                            <span className={`text-sm flex-1 ${item.done ? 'line-through text-gray-500' : 'text-[#172b4d]'} transition-all`}>
                                {item.text}
                            </span>
                            <button
                                onClick={() => deleteMutation.mutate(item.id)}
                                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-black/10 text-gray-400 hover:text-red-500 transition-all"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}
                </div>

                {isAdding ? (
                    <div className="mt-2 animate-scale-in origin-top">
                        <textarea
                            autoFocus
                            className="w-full p-2 text-sm border-2 border-trello-blue rounded focus:outline-none shadow-inner"
                            placeholder="Add an item"
                            value={newItemText}
                            onChange={(e) => setNewItemText(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleAddItem();
                                } else if (e.key === 'Escape') {
                                    setIsAdding(false);
                                }
                            }}
                        />
                        <div className="flex items-center gap-2 mt-2 animate-fade-in">
                            <Button onClick={handleAddItem} size="sm" isLoading={addMutation.isPending}>Add</Button>
                            <button onClick={() => setIsAdding(false)} className="p-1 px-2 hover:bg-black/5 rounded text-sm text-gray-600 transition-colors">Cancel</button>
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsAdding(true)}
                        className="mt-2 px-3 py-1 text-sm bg-black/5 hover:bg-black/10 rounded font-medium text-gray-700 transition-colors"
                    >
                        Add an item
                    </button>
                )}
            </div>
        </div>
    );
};

export default CardChecklist;
