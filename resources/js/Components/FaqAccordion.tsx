import { useRef, useState } from 'react';

interface FaqItem {
    question: string;
    answer: string;
}

function FaqRow({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
    const contentRef = useRef<HTMLDivElement>(null);

    return (
        <div className="overflow-hidden rounded-2xl border border-card-line bg-card">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-6 text-start"
            >
                <span className="font-display text-lg font-semibold text-cocoa">{item.question}</span>
                <span
                    className="material-symbols-outlined shrink-0 text-2xl text-gold-deep transition-transform duration-300"
                    style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                >
                    add
                </span>
            </button>
            <div
                className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
                style={{ maxHeight: isOpen ? contentRef.current?.scrollHeight ?? 500 : 0 }}
            >
                <p ref={contentRef} className="px-6 pb-6 leading-relaxed text-cocoa-soft">
                    {item.answer}
                </p>
            </div>
        </div>
    );
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="space-y-3">
            {items.map((item, i) => (
                <FaqRow key={i} item={item} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
            ))}
        </div>
    );
}
