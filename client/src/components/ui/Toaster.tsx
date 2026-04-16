import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const Toaster: React.FC = () => {
    const toasts = useUIStore((state) => state.toasts);
    const removeToast = useUIStore((state) => state.removeToast);

    return (
        <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`
                        pointer-events-auto group relative flex items-center gap-3 px-4 py-4 rounded-xl shadow-2xl border min-w-[320px] overflow-hidden
                        animate-slide-in-right hover:scale-[1.02] transition-all duration-200
                        ${toast.type === 'success' ? 'bg-white border-green-100' : ''}
                        ${toast.type === 'error' ? 'bg-white border-red-100' : ''}
                        ${toast.type === 'info' ? 'bg-white border-blue-100' : ''}
                    `}
                >
                    {/* Progress Bar */}
                    <div
                        className={`absolute bottom-0 left-0 h-1 w-full animate-progress group-hover:pause
                            ${toast.type === 'success' ? 'bg-green-500' : ''}
                            ${toast.type === 'error' ? 'bg-red-500' : ''}
                            ${toast.type === 'info' ? 'bg-blue-500' : ''}
                        `}
                    />

                    {toast.type === 'success' && <div className="p-2 rounded-full bg-green-50"><CheckCircle size={20} className="text-green-500" /></div>}
                    {toast.type === 'error' && <div className="p-2 rounded-full bg-red-50"><AlertCircle size={20} className="text-red-500" /></div>}
                    {toast.type === 'info' && <div className="p-2 rounded-full bg-blue-50"><Info size={20} className="text-blue-500" /></div>}

                    <div className="flex flex-col flex-1">
                        <span className="text-[14px] font-bold text-[#172b4d]">{toast.type.charAt(0).toUpperCase() + toast.type.slice(1)}</span>
                        <span className="text-[13px] text-[#44546f]">{toast.message}</span>
                    </div>

                    <button
                        onClick={() => removeToast(toast.id)}
                        className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-black/5 transition-all text-gray-400 hover:text-gray-600"
                    >
                        <X size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Toaster;
