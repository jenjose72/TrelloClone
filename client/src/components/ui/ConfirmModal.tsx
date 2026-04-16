import React from 'react';
import Modal from './Modal';
import Button from './Button';

interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    isLoading?: boolean;
    variant?: 'danger' | 'primary';
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    isLoading = false,
    variant = 'primary'
}) => {
    if (!isOpen) return null;

    return (
        <Modal onClose={onClose} title={title} size="sm" centered={true}>
            <div className="space-y-4">
                <p className="text-[#44546f] text-sm leading-relaxed">{message}</p>
                <div className="flex justify-end gap-3 pt-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-[#44546f] hover:bg-black/5 rounded transition-colors"
                    >
                        {cancelText}
                    </button>
                    <Button
                        onClick={onConfirm}
                        isLoading={isLoading}
                        variant={variant === 'danger' ? 'danger' : 'primary'}
                        className={variant === 'danger' ? 'bg-red-600 hover:bg-red-700' : ''}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ConfirmModal;
