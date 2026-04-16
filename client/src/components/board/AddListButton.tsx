import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import Button from '../ui/Button';
import { useCreateList } from '../../hooks/useLists';

interface AddListButtonProps {
    boardId: string;
}

const AddListButton: React.FC<AddListButtonProps> = ({ boardId }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState('');

    const createMutation = useCreateList(boardId);

    const handleCreate = () => {
        if (title.trim()) {
            createMutation.mutate({ title }, {
                onSuccess: () => {
                    setTitle('');
                    setIsOpen(false);
                }
            });
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-[272px] shrink-0 bg-white/20 hover:bg-white/30 backdrop-blur rounded-[12px] p-3 text-white font-medium flex items-center gap-2 transition-colors"
            >
                <Plus size={20} />
                <span>Add another list</span>
            </button>
        );
    }

    return (
        <div className="w-[272px] shrink-0 bg-[#f1f2f4] rounded-[12px] p-2 flex flex-col gap-2 shadow-md animate-scale-in">
            <input
                autoFocus
                placeholder="Enter list title..."
                className="w-full p-2 text-sm border-2 border-trello-blue rounded-[4px] focus:outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            />
            <div className="flex items-center gap-2 animate-fade-in">
                <Button onClick={handleCreate} size="sm">Add list</Button>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-black/5 rounded transition-colors text-gray-600">
                    <X size={20} />
                </button>
            </div>
        </div>
    );
};

export default AddListButton;
