import { MenuItem } from '@/types';
import { Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export default function MenuCard({ item }: { item: MenuItem }) {
    const { t } = useTranslation();
    const hasRequiredOptions = item.type === 'product' && (item.options ?? []).some((o) => o.is_required);

    const handleOrder = () => {
        if (hasRequiredOptions) {
            router.visit(route('menu.show', item.slug));
            return;
        }

        router.post(
            route('cart.add'),
            { type: item.type, id: item.id, qty: 1 },
            { preserveScroll: true },
        );
    };

    return (
        <div className="flex h-36 overflow-hidden rounded-2xl border border-card-line bg-card shadow-card transition-shadow hover:shadow-soft">
            <Link href={route('menu.show', item.slug)} className="w-2/5 shrink-0 overflow-hidden">
                <img src={item.image_url} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
            </Link>
            <div className="flex flex-1 flex-col justify-center gap-1.5 px-5 py-3">
                <h3 className="font-display text-lg font-extrabold leading-tight text-cocoa">{item.name}</h3>
                <p className="line-clamp-2 text-sm text-cocoa-soft">{item.ingredients || item.description}</p>
                <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-cocoa">{item.price} DH</span>
                    <div className="flex items-center gap-2">
                        <Link
                            href={route('menu.show', item.slug)}
                            className="rounded-full border border-gold px-3 py-1.5 font-display text-xs font-bold text-gold-deep hover:bg-gold hover:text-cocoa"
                        >
                            {t('menuPage.details')}
                        </Link>
                        {item.is_available !== false ? (
                            <button
                                onClick={handleOrder}
                                className="rounded-full bg-gold px-3 py-1.5 font-display text-xs font-bold text-cocoa hover:bg-gold-deep"
                            >
                                {t('menuPage.order')}
                            </button>
                        ) : (
                            <span className="rounded-full bg-card-line px-3 py-1.5 font-display text-xs font-bold text-cocoa-soft">
                                {t('menuPage.outOfStock')}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
