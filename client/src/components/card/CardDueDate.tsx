import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { Clock } from 'lucide-react';
import { useUpdateCard } from '../../hooks/useCards';
import Popover from '../ui/Popover';

interface CardDueDateProps {
    boardId: string;
    cardId: string;
    dueDate: string | null;
}

const CardDueDate: React.FC<CardDueDateProps> = ({ boardId, cardId, dueDate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const updateMutation = useUpdateCard(boardId);

    const handleDateChange = (date: Date | null) => {
        updateMutation.mutate({ id: cardId, data: { dueDate: date?.toISOString() || null } });
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left px-3 py-1.5 bg-black/5 hover:bg-black/10 rounded-[4px] text-sm font-medium flex items-center gap-2 transition-colors mb-2"
            >
                <Clock size={16} />
                <span>Dates</span>
            </button>

            {isOpen && (
                <Popover title="Dates" onClose={() => setIsOpen(false)}>
                    <div className="flex flex-col gap-4">
                        <DatePicker
                            inline
                            selected={dueDate ? new Date(dueDate) : null}
                            onChange={handleDateChange}
                        />
                        <button
                            onClick={() => handleDateChange(null)}
                            className="w-full py-2 hover:bg-red-50 text-red-600 text-sm font-medium rounded transition-colors"
                        >
                            Remove
                        </button>
                    </div>
                </Popover>
            )}
        </div>
    );
};

export default CardDueDate;
