import SiteLayout from '@/Layouts/SiteLayout';
import { CartSummary } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export default function Cart({ cart }: { cart: CartSummary }) {
    const { t } = useTranslation();

    const updateQty = (key: string, qty: number) => {
        router.patch(route('cart.update', key), { qty }, { preserveScroll: true });
    };

    const remove = (key: string) => {
        router.delete(route('cart.remove', key), { preserveScroll: true });
    };

    return (
        <SiteLayout>
            <Head title={t('cart.title')} />

            <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
                <h1 className="mb-8 font-display text-3xl font-extrabold text-cocoa">{t('cart.title')}</h1>

                {cart.lines.length === 0 ? (
                    <div className="rounded-2xl border border-card-line bg-card py-20 text-center">
                        <p className="mb-6 text-cocoa-soft">{t('cart.empty')}</p>
                        <Link href={route('menu.index')} className="rounded-full bg-gold px-7 py-3 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                            {t('cart.browseMenu')}
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="space-y-4">
                            {cart.lines.map((line) => (
                                <div key={line.key} className="flex gap-4 rounded-2xl border border-card-line bg-card p-4">
                                    <img src={line.image_url} alt={line.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="font-display font-bold text-cocoa">{line.name}</h3>
                                            <button onClick={() => remove(line.key)} className="text-cocoa-soft hover:text-red-600">
                                                <span className="material-symbols-outlined text-xl">delete</span>
                                            </button>
                                        </div>
                                        {line.options.length > 0 && (
                                            <p className="mt-1 text-xs text-cocoa-soft">
                                                {line.options.map((o) => o.label).join(', ')}
                                            </p>
                                        )}
                                        <div className="mt-3 flex items-center justify-between">
                                            <div className="flex items-center rounded-full border border-card-line">
                                                <button
                                                    onClick={() => updateQty(line.key, line.qty - 1)}
                                                    className="flex h-8 w-8 items-center justify-center text-cocoa hover:text-gold-deep"
                                                >
                                                    −
                                                </button>
                                                <span className="w-8 text-center text-sm font-semibold">{line.qty}</span>
                                                <button
                                                    onClick={() => updateQty(line.key, line.qty + 1)}
                                                    className="flex h-8 w-8 items-center justify-center text-cocoa hover:text-gold-deep"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <span className="font-display font-bold text-cocoa">{line.line_total.toFixed(2)} DH</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 rounded-2xl border border-card-line bg-white p-6 shadow-card">
                            <div className="mb-4 flex items-center justify-between font-display text-lg font-bold text-cocoa">
                                <span>{t('cart.subtotal')}</span>
                                <span>{cart.subtotal.toFixed(2)} DH</span>
                            </div>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href={route('menu.index')}
                                    className="flex-1 rounded-full border-2 border-gold px-6 py-3 text-center font-display text-sm font-bold text-gold-deep hover:bg-gold hover:text-cocoa"
                                >
                                    {t('cart.continueShopping')}
                                </Link>
                                <Link
                                    href={route('checkout.index')}
                                    className="flex-1 rounded-full bg-gold px-6 py-3 text-center font-display text-sm font-bold text-cocoa shadow-glow hover:bg-gold-deep"
                                >
                                    {t('cart.checkout')}
                                </Link>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </SiteLayout>
    );
}
