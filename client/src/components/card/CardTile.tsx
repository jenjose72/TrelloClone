import React from 'react';
import { Calendar, CheckSquare, Edit2 } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Card } from '../../types';
import { useUIStore } from '../../store/uiStore';
import { format } from 'date-fns';
import { clsx } from 'clsx';

interface CardTileProps {
    card: Card;
}

const CardTile: React.FC<CardTileProps> = ({ card }) => {
    const openCard = useUIStore((state) => state.openCard);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: card.id,
        data: {
            type: 'Card',
            data: card,
        },
    });

    const style = {
        transition,
        transform: CSS.Translate.toString(transform),
    };

    const checklistItems = card.checklistItems || [];
    const doneChecklist = checklistItems.filter(i => i.done).length;
    const totalChecklist = checklistItems.length;

    const labels = card.labels || [];
    const members = card.members || [];

    const isOverdue = card.dueDate && new Date(card.dueDate) < new Date();
    const isDueSoon = card.dueDate && !isOverdue && (new Date(card.dueDate).getTime() - new Date().getTime()) < 24 * 60 * 60 * 1000;

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="bg-[#091e420f] rounded-[8px] h-[80px] mb-2"
            />
        );
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={() => openCard(card.id)}
            className="bg-white rounded-[8px] shadow-[0_1px_0_rgba(9,30,66,0.25)] hover:bg-[#f4f5f7] p-2 pb-1.5 transition-all cursor-pointer group mb-2 border-b border-gray-300 animate-slide-in-bottom"
        >
            {/* Labels */}
            {labels.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-1.5">
                    {labels.map((cl) => (
                        <div
                            key={cl.label.id}
                            className="h-2 w-10 rounded-full"
                            style={{ backgroundColor: cl.label.color }}
                            title={cl.label.name}
                        />
                    ))}
                </div>
            )}

            {/* Title */}
            <div className="flex justify-between items-start">
                <h3 className="text-[14px] font-normal text-[#172b4d] mb-1 leading-[20px]">
                    {card.title}
                </h3>
                <button
                    onClick={e => {
                        e.stopPropagation();
                        openCard(card.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[#091e4214] transition-opacity text-[#6b778c]"
                >
                    <Edit2 size={14} />
                </button>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mt-1">
                {card.dueDate && (
                    <div className={clsx(
                        "flex items-center gap-1.5 px-1.5 py-0.5 rounded text-[12px] font-normal transition-colors",
                        isOverdue ? "bg-[#eb5a46] text-white" :
                            isDueSoon ? "bg-[#f2d600] text-white font-medium" :
                                "hover:bg-[#091e4214] text-[#5e6c84]"
                    )}>
                        <Calendar size={12} className={clsx(isOverdue || isDueSoon ? "text-white" : "text-[#5e6c84]")} />
                        <span>{format(new Date(card.dueDate), 'MMM d')}</span>
                    </div>
                )}

                {totalChecklist > 0 && (
                    <div className={clsx(
                        "flex items-center gap-1.5 px-1.5 py-0.5 rounded text-[12px] font-normal",
                        doneChecklist === totalChecklist ? "bg-[#61bd4f] text-white" : "text-[#5e6c84]"
                    )}>
                        <CheckSquare size={12} className={clsx(doneChecklist === totalChecklist ? "text-white" : "text-[#5e6c84]")} />
                        <span>{doneChecklist}/{totalChecklist}</span>
                    </div>
                )}

                {members.length > 0 && (
                    <div className="flex -space-x-2 ml-auto">
                        {members.slice(0, 3).map((cm) => (
                            <img
                                key={cm.memberId}
                                src={cm.member.avatarUrl || ''}
                                alt={cm.member.name}
                                className="w-6 h-6 rounded-full border-2 border-white"
                                title={cm.member.name}
                            />
                        ))}
                        {members.length > 3 && (
                            <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-600">
                                +{members.length - 3}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CardTile;
