import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Tag } from 'lucide-react';
import { getLabels } from '../../api/labels.api';
import { useAddLabel, useRemoveLabel } from '../../hooks/useCards';
import Popover from '../ui/Popover';
import type { Label } from '../../types';

interface CardLabelsProps {
    boardId: string;
    cardId: string;
    activeLabels: Label[];
    trigger?: React.ReactNode;
}

const CardLabels: React.FC<CardLabelsProps> = ({ boardId, cardId, activeLabels, trigger }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { data: allLabels } = useQuery({ queryKey: ['labels'], queryFn: getLabels });

    const addMutation = useAddLabel(boardId, cardId);
    const removeMutation = useRemoveLabel(boardId, cardId);

    const isActive = (id: string) => activeLabels.some(l => l.id === id);

    const toggleLabel = (labelId: string) => {
        if (isActive(labelId)) {
            removeMutation.mutate(labelId);
        } else {
            addMutation.mutate(labelId);
        }
    };

    return (
        <div className="relative">
            {trigger ? (
                <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
                    {trigger}
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full text-left px-3 py-1.5 bg-black/5 hover:bg-black/10 rounded-[4px] text-sm font-medium flex items-center gap-2 transition-colors mb-2"
                >
                    <Tag size={16} />
                    <span>Labels</span>
                </button>
            )}

            {isOpen && (
                <Popover title="Labels" onClose={() => setIsOpen(false)}>
                    <div className="space-y-1">
                        {allLabels?.map((label) => (
                            <div
                                key={label.id}
                                onClick={() => toggleLabel(label.id)}
                                className="flex items-center gap-2 p-1 rounded hover:bg-black/5 cursor-pointer"
                            >
                                <div
                                    className="flex-1 h-8 rounded px-3 flex items-center text-white text-xs font-bold"
                                    style={{ backgroundColor: label.color }}
                                >
                                    {label.name}
                                </div>
                                {isActive(label.id) && <div className="w-2 h-2 rounded-full bg-trello-blue" />}
                            </div>
                        ))}
                    </div>
                </Popover>
            )}
        </div>
    );
};

export default CardLabels;
