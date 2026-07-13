import { PageProps } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function FlashMessages() {
    const { flash } = usePage<PageProps>().props;
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        setVisible(true);
        const timer = setTimeout(() => setVisible(false), 4000);
        return () => clearTimeout(timer);
    }, [flash?.success, flash?.error]);

    if (!visible || (!flash?.success && !flash?.error)) return null;

    return (
        <div className="fixed inset-x-0 top-20 z-[100] flex justify-center px-4">
            <div
                className={`rounded-full px-6 py-3 text-sm font-semibold shadow-soft ${
                    flash?.error ? 'bg-red-600 text-white' : 'bg-cocoa text-gold'
                }`}
            >
                {flash?.error ?? flash?.success}
            </div>
        </div>
    );
}
