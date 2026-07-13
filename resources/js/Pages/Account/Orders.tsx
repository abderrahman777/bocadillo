import SiteLayout from '@/Layouts/SiteLayout';
import { OrderView } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export default function AccountOrders({ orders }: { orders: OrderView[] }) {
    const { t } = useTranslation();

    return (
        <SiteLayout>
            <Head title={t('nav.myOrders')} />

            <div className="mx-auto max-w-3xl px-4 py-12 md:px-8">
                <h1 className="mb-8 font-display text-3xl font-extrabold text-cocoa">{t('nav.myOrders')}</h1>

                {orders.length === 0 ? (
                    <div className="rounded-2xl border border-card-line bg-card py-16 text-center">
                        <p className="mb-6 text-cocoa-soft">{t('cart.empty')}</p>
                        <Link href={route('menu.index')} className="rounded-full bg-gold px-7 py-3 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                            {t('cart.browseMenu')}
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {orders.map((order) => (
                            <Link
                                key={order.id}
                                href={route('order.confirmation', order.code)}
                                className="flex items-center justify-between rounded-xl border border-card-line bg-white p-4 shadow-card hover:shadow-soft"
                            >
                                <div>
                                    <p className="font-display font-bold text-cocoa">{order.code}</p>
                                    <p className="text-xs text-cocoa-soft">{new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                                <div className="text-end">
                                    <p className="font-display font-bold text-cocoa">{order.total.toFixed(2)} DH</p>
                                    <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-bold text-gold-deep">
                                        {t(`order.statuses.${order.status}`)}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </SiteLayout>
    );
}
