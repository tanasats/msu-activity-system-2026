"use client";
import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { Toast as ToastType } from '@/store/toastStore';

interface ToastProps {
    toast: ToastType;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
    const [isExiting, setIsExiting] = useState(false);

    const handleClose = () => {
        setIsExiting(true);
        setTimeout(onClose, 300); // Match animation duration
    };

    // Auto-close after duration
    useEffect(() => {
        const duration = toast.duration || (toast.type === 'error' || toast.type === 'warning' ? 5000 : 3000);
        const timer = setTimeout(handleClose, duration);
        return () => clearTimeout(timer);
    }, [toast]);

    const getToastStyles = () => {
        switch (toast.type) {
            case 'success':
                return {
                    bg: 'bg-emerald-50 border-emerald-200',
                    icon: <CheckCircle2 size={20} className="text-emerald-600" />,
                    text: 'text-emerald-800',
                };
            case 'error':
                return {
                    bg: 'bg-red-50 border-red-200',
                    icon: <XCircle size={20} className="text-red-600" />,
                    text: 'text-red-800',
                };
            case 'warning':
                return {
                    bg: 'bg-amber-50 border-amber-200',
                    icon: <AlertTriangle size={20} className="text-amber-600" />,
                    text: 'text-amber-800',
                };
            case 'info':
                return {
                    bg: 'bg-blue-50 border-blue-200',
                    icon: <Info size={20} className="text-blue-600" />,
                    text: 'text-blue-800',
                };
        }
    };

    const styles = getToastStyles();

    return (
        <div
            className={`
        ${styles.bg} ${styles.text}
        border rounded-2xl shadow-lg p-4 pr-12 min-w-[300px] max-w-md
        flex items-start gap-3 relative
        transition-all duration-300 ease-out
        ${isExiting
                    ? 'opacity-0 translate-x-full'
                    : 'opacity-100 translate-x-0 animate-in slide-in-from-right'
                }
      `}
        >
            {/* Icon */}
            <div className="flex-shrink-0 mt-0.5">
                {styles.icon}
            </div>

            {/* Message */}
            <p className="text-sm font-medium flex-1 leading-relaxed">
                {toast.message}
            </p>

            {/* Close Button */}
            <button
                onClick={handleClose}
                className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 transition-colors"
                aria-label="Close"
            >
                <X size={16} />
            </button>
        </div>
    );
};

export default Toast;
