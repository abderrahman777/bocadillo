import SiteLayout from '@/Layouts/SiteLayout';
import { OrderView, PageProps } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export default function Confirmation({ order }: { order: OrderView }) {
    const { t } = useTranslation();
    const { settings } = usePage<PageProps>().props;

    const itemsSummary = order.items.map((i) => `${i.qty}x ${i.name}`).join(', ');
    const whatsappMsg = encodeURIComponent(
        `Bonjour Maison Bocadillo, je viens de passer la commande ${order.code} (${itemsSummary}) — total ${order.total.toFixed(2)} DH.`,
    );
    const whatsappHref = `https://wa.me/${(settings.whatsapp ?? '').replace(/[^0-9]/g, '')}?text=${whatsappMsg}`;

    return (
        <SiteLayout>
            <Head title={t('order.confirmationTitle')} />

            <div className="mx-auto max-w-2xl px-4 py-16 md:px-8">
                <div className="mb-8 text-center">
                    <span className="material-symbols-outlined ms-fill mb-3 inline-block text-6xl text-gold">check_circle</span>
                    <h1 className="mb-2 font-display text-3xl font-extrabold text-cocoa">{t('order.confirmationTitle')}</h1>
                    <p className="text-cocoa-soft">{t('order.thankYou')}</p>
                </div>

                <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                    <div className="mb-4 flex items-center justify-between border-b border-card-line pb-4">
                        <div>
                            <p className="text-xs uppercase text-cocoa-soft">{t('order.code')}</p>
                            <p className="font-display text-xl font-extrabold text-cocoa">{order.code}</p>
                        </div>
                        <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold uppercase text-gold-deep">
                            {t(`order.statuses.${order.status}`)}
                        </span>
                    </div>

                    <div className="mb-4 space-y-3">
                        {order.items.map((item) => (
                            <div key={item.id} className="flex items-center gap-3">
                                {item.image && <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />}
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-cocoa">
                                        {item.qty}× {item.name}
                                    </p>
                                    {item.options.length > 0 && (
                                        <p className="text-xs text-cocoa-soft">{item.options.map((o) => o.label).join(', ')}</p>
                                    )}
                                </div>
                                <span className="text-sm font-semibold text-cocoa">{item.line_total.toFixed(2)} DH</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-1 border-t border-card-line pt-4 text-sm text-cocoa-soft">
                        <div className="flex justify-between">
                            <span>{t('cart.subtotal')}</span>
                            <span>{order.subtotal.toFixed(2)} DH</span>
                        </div>
                        <div className="flex justify-between">
                            <span>{t('checkout.deliveryFee')}</span>
                            <span>{order.delivery_fee.toFixed(2)} DH</span>
                        </div>
                        {order.discount > 0 && (
                            <div className="flex justify-between">
                                <span>{t('checkout.discount')}</span>
                                <span>-{order.discount.toFixed(2)} DH</span>
                            </div>
                        )}
                        <div className="flex justify-between pt-2 font-display text-base font-bold text-cocoa">
                            <span>{t('checkout.total')}</span>
                            <span>{order.total.toFixed(2)} DH</span>
                        </div>
                    </div>

                    {order.fulfillment_type === 'pickup' && order.agence && (
                        <p className="mt-4 rounded-lg bg-cream p-3 text-sm text-cocoa-soft">
                            <span className="material-symbols-outlined ms-fill me-1 align-middle text-base text-gold">location_on</span>
                            {order.agence.name} — {order.agence.address}
                        </p>
                    )}
                    {order.fulfillment_type === 'delivery' && order.address && (
                        <p className="mt-4 rounded-lg bg-cream p-3 text-sm text-cocoa-soft">
                            <span className="material-symbols-outlined ms-fill me-1 align-middle text-base text-gold">local_shipping</span>
                            {order.address.street}, {order.address.city}
                        </p>
                    )}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener"
                        className="flex-1 rounded-full bg-gold px-6 py-3 text-center font-display text-sm font-bold text-cocoa hover:bg-gold-deep"
                    >
                        {t('order.whatsappShare')}
                    </a>
                    <Link
                        href={route('menu.index')}
                        className="flex-1 rounded-full border-2 border-gold px-6 py-3 text-center font-display text-sm font-bold text-gold-deep hover:bg-gold hover:text-cocoa"
                    >
                        {t('cart.continueShopping')}
                    </Link>
                </div>
            </div>
        </SiteLayout>
    );
}
