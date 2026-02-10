"use client";
import React from 'react';
import { useToastStore } from '@/store/toastStore';
import Toast from './Toast';

const ToastContainer: React.FC = () => {
    const { toasts, removeToast } = useToastStore();

    return (
        <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none">
            {toasts.map((toast) => (
                <div key={toast.id} className="pointer-events-auto">
                    <Toast toast={toast} onClose={() => removeToast(toast.id)} />
                </div>
            ))}
        </div>
    );
};

export default ToastContainer;
