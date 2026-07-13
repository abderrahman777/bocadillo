import MenuCard from '@/Components/MenuCard';
import SiteLayout from '@/Layouts/SiteLayout';
import { MenuItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function MenuShow({ item, related }: { item: MenuItem; related: MenuItem[] }) {
    const { t } = useTranslation();
    const [selected, setSelected] = useState<Record<number, number[]>>({});
    const [qty, setQty] = useState(1);
    const [submitting, setSubmitting] = useState(false);

    const options = item.options ?? [];

    const toggleValue = (optionId: number, valueId: number, type: 'single' | 'multi') => {
        setSelected((prev) => {
            const current = prev[optionId] ?? [];
            if (type === 'single') {
                return { ...prev, [optionId]: current[0] === valueId ? [] : [valueId] };
            }
            const exists = current.includes(valueId);
            return { ...prev, [optionId]: exists ? current.filter((v) => v !== valueId) : [...current, valueId] };
        });
    };

    const selectedValueIds = useMemo(() => Object.values(selected).flat(), [selected]);

    const unitPrice = useMemo(() => {
        const delta = options
            .flatMap((o) => o.values)
            .filter((v) => selectedValueIds.includes(v.id))
            .reduce((sum, v) => sum + v.price_delta, 0);
        return item.price + delta;
    }, [item.price, options, selectedValueIds]);

    const missingRequired = options.filter((o) => o.is_required && (selected[o.id] ?? []).length === 0);
    const canOrder = item.is_available !== false && missingRequired.length === 0;

    const handleAdd = () => {
        setSubmitting(true);
        router.post(
            route('cart.add'),
            { type: item.type, id: item.id, qty, option_value_ids: selectedValueIds },
            { preserveScroll: true, onFinish: () => setSubmitting(false) },
        );
    };

    return (
        <SiteLayout>
            <Head title={item.name} />

            <div className="mx-auto max-w-5xl px-4 py-10 md:px-8">
                <Link href={route('menu.index')} className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-cocoa-soft hover:text-cocoa">
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                    {t('common.back')}
                </Link>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                    <div className="overflow-hidden rounded-2xl shadow-soft">
                        <img src={item.image_url} alt={item.name} className="h-80 w-full object-cover md:h-full" />
                    </div>

                    <div>
                        {item.category && (
                            <span className="mb-2 inline-block rounded-full bg-card px-3 py-1 text-xs font-bold uppercase text-cocoa-soft">
                                {item.category.name}
                            </span>
                        )}
                        <h1 className="mb-2 font-display text-3xl font-extrabold text-cocoa">{item.name}</h1>
                        <p className="mb-4 font-display text-2xl font-bold text-gold-deep">{unitPrice.toFixed(2)} DH</p>
                        <p className="mb-6 text-cocoa-soft">{item.description}</p>

                        {item.ingredients && (
                            <div className="mb-6 rounded-xl border border-card-line bg-card p-4">
                                <p className="mb-1 font-display text-sm font-bold uppercase tracking-wide text-cocoa">
                                    {t('product.ingredients')}
                                </p>
                                <p className="text-sm text-cocoa-soft">{item.ingredients}</p>
                            </div>
                        )}

                        {item.type === 'formule' && item.products && item.products.length > 0 && (
                            <div className="mb-6">
                                <p className="mb-2 font-display text-sm font-bold uppercase tracking-wide text-cocoa">
                                    {t('product.ingredients')}
                                </p>
                                <ul className="list-inside list-disc text-sm text-cocoa-soft">
                                    {item.products.map((p) => (
                                        <li key={p.id}>{p.name}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {options.map((option) => (
                            <div key={option.id} className="mb-5">
                                <p className="mb-2 font-display text-sm font-bold text-cocoa">
                                    {option.name}
                                    {option.is_required && <span className="ms-1 text-red-500">*</span>}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {option.values.map((value) => {
                                        const isSelected = (selected[option.id] ?? []).includes(value.id);
                                        return (
                                            <button
                                                key={value.id}
                                                type="button"
                                                onClick={() => toggleValue(option.id, value.id, option.type)}
                                                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                                                    isSelected
                                                        ? 'border-gold bg-gold text-cocoa'
                                                        : 'border-card-line bg-white text-cocoa-soft hover:border-gold'
                                                }`}
                                            >
                                                {value.label}
                                                {value.price_delta > 0 && ` (+${value.price_delta} DH)`}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}

                        <div className="mb-6 flex items-center gap-4">
                            <span className="font-display text-sm font-bold text-cocoa">{t('product.quantity')}</span>
                            <div className="flex items-center rounded-full border border-card-line">
                                <button
                                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                                    className="flex h-9 w-9 items-center justify-center text-cocoa hover:text-gold-deep"
                                >
                                    −
                                </button>
                                <span className="w-8 text-center font-semibold">{qty}</span>
                                <button
                                    onClick={() => setQty((q) => Math.min(20, q + 1))}
                                    className="flex h-9 w-9 items-center justify-center text-cocoa hover:text-gold-deep"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={handleAdd}
                            disabled={!canOrder || submitting}
                            className="w-full rounded-full bg-gold px-8 py-4 font-display text-sm font-bold text-cocoa shadow-glow transition-colors hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {t('product.addToCart')} — {(unitPrice * qty).toFixed(2)} DH
                        </button>
                        {missingRequired.length > 0 && (
                            <p className="mt-2 text-sm text-red-600">{t('product.chooseOption')}</p>
                        )}
                    </div>
                </div>

                {related.length > 0 && (
                    <div className="mt-16">
                        <h2 className="mb-6 font-display text-2xl font-extrabold text-cocoa">{t('product.relatedItems')}</h2>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {related.map((r) => (
                                <MenuCard key={`${r.type}-${r.id}`} item={r} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </SiteLayout>
    );
}
