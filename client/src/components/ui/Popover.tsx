import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface PopoverProps {
    children: React.ReactNode;
    onClose: () => void;
    title: string;
    width?: string;
}

const Popover: React.FC<PopoverProps> = ({ children, onClose, title, width = 'w-72' }) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    return (
        <div
            ref={ref}
            className={`absolute right-0 top-10 ${width} bg-white rounded-[8px] shadow-xl border border-gray-200 z-50 p-3 text-[#172b4d] break-words`}
        >
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
                <h4 className="text-sm font-semibold text-center flex-1 ml-6">{title}</h4>
                <button onClick={onClose} className="p-1 hover:bg-black/5 rounded text-gray-500">
                    <X size={16} />
                </button>
            </div>
            {children}
        </div>
    );
};

export default Popover;
