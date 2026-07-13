import { ButtonHTMLAttributes, InputHTMLAttributes, LabelHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';

export function Label({ children, ...props }: LabelHTMLAttributes<HTMLLabelElement> & { children: ReactNode }) {
    return (
        <label {...props} className="mb-1.5 block text-sm font-semibold text-cocoa">
            {children}
        </label>
    );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            className={`w-full rounded-lg border border-card-line bg-white px-3.5 py-2.5 text-sm text-cocoa placeholder:text-cocoa-soft/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${props.className ?? ''}`}
        />
    );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <textarea
            {...props}
            className={`w-full rounded-lg border border-card-line bg-white px-3.5 py-2.5 text-sm text-cocoa placeholder:text-cocoa-soft/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${props.className ?? ''}`}
        />
    );
}

export function Select({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
    return (
        <select
            {...props}
            className={`w-full rounded-lg border border-card-line bg-white px-3.5 py-2.5 text-sm text-cocoa focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold ${props.className ?? ''}`}
        >
            {children}
        </select>
    );
}

export function Error({ message }: { message?: string }) {
    if (!message) return null;
    return <p className="mt-1 text-sm text-red-600">{message}</p>;
}

export function Toggle({
    checked,
    onChange,
    label,
}: {
    checked: boolean;
    onChange: (v: boolean) => void;
    label: string;
}) {
    return (
        <label className="flex cursor-pointer items-center gap-3">
            <span
                onClick={() => onChange(!checked)}
                className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-gold' : 'bg-card-line'}`}
            >
                <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                        checked ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0.5'
                    }`}
                />
            </span>
            <span className="text-sm font-medium text-cocoa">{label}</span>
        </label>
    );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`rounded-2xl border border-card-line bg-white p-6 shadow-card ${className}`}>{children}</div>;
}

export function PrimaryButton({ children, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
    return (
        <button
            {...props}
            className={`rounded-full bg-gold px-6 py-2.5 font-display text-sm font-bold text-cocoa transition-colors hover:bg-gold-deep disabled:opacity-50 ${className}`}
        >
            {children}
        </button>
    );
}
