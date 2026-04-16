import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
    children: React.ReactNode;
    onClose: () => void;
    title?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    centered?: boolean;
}

const Modal: React.FC<ModalProps> = ({ children, onClose, title, size = 'md', centered = false }) => {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        // Prevent scrolling on body when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        };
    }, [onClose]);

    const sizes = {
        sm: 'max-w-md',
        md: 'max-w-2xl',
        lg: 'max-w-4xl',
        xl: 'max-w-6xl',
        '2xl': 'max-w-7xl',
    };

    const modalContent = (
        <div className={`fixed inset-0 z-[9999] flex justify-center p-4 overflow-y-auto animate-fade-in ${centered ? 'items-center' : 'items-start pt-12 md:pt-20'}`}>
            {/* Backdrop Overlay */}
            <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity cursor-pointer" onClick={onClose} />

            {/* Modal Content */}
            <div
                className={`relative w-full ${sizes[size]} bg-[#f1f2f4] rounded-[12px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] animate-scale-in z-10 max-h-[90vh] flex flex-col`}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 rounded-full hover:bg-black/10 transition-colors text-[#44546f] z-30 bg-[#f1f2f4]/80 backdrop-blur-sm shadow-sm"
                    aria-label="Close modal"
                >
                    <X size={20} />
                </button>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 pt-12">
                    {title && <h2 className="text-xl font-bold mb-4 text-[#172b4d]">{title}</h2>}
                    <div className="modal-body">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default Modal;
