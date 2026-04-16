import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useCreateBoard } from '../../hooks/useBoards';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface CreateBoardModalProps {
    onClose: () => void;
}

const BACKGROUNDS = [
    '#0079bf', '#d29034', '#519839', '#b04632', '#89609e', '#cd5a91', '#4bbf6b', '#00aecc', '#838c91',
    'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(120deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(to right, #fa709a 0%, #fee140 100%)'
];

const CreateBoardModal: React.FC<CreateBoardModalProps> = ({ onClose }) => {
    const [title, setTitle] = useState('');
    const [background, setBackground] = useState(BACKGROUNDS[0]);
    const createBoard = useCreateBoard();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        createBoard.mutate({ title, background }, {
            onSuccess: (newBoard) => {
                onClose();
                navigate(`/boards/${newBoard.id}`);
            }
        });
    };

    return (
        <Modal onClose={onClose} title="Create board" size="sm" centered={true}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div
                    className="aspect-video w-full rounded-md flex items-center justify-center shadow-lg transition-all duration-300"
                    style={{ background }}
                >
                    <Input
                        autoFocus
                        placeholder="Add board title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="bg-white/20 hover:bg-white/30 focus:bg-white/40 text-white placeholder:text-white/70 border-none w-11/12 text-center font-bold text-lg"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-tighter mb-2">Background</label>
                    <div className="grid grid-cols-4 gap-2">
                        {BACKGROUNDS.map((bg) => (
                            <button
                                key={bg}
                                type="button"
                                onClick={() => setBackground(bg)}
                                className="aspect-video rounded-sm border-2 transition-all relative overflow-hidden group"
                                style={{ background: bg, borderColor: background === bg ? '#0079bf' : 'transparent' }}
                            >
                                {background === bg && (
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                        <Check size={16} className="text-white" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                    <Button
                        type="submit"
                        disabled={!title.trim() || createBoard.isPending}
                        className="w-full"
                    >
                        {createBoard.isPending ? 'Creating...' : 'Create'}
                    </Button>
                    <p className="text-[10px] text-center text-gray-500">
                        By using FlowBoard, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </form>
        </Modal>
    );
};

export default CreateBoardModal;
