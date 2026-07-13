import { Card, Select } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { OrderView } from '@/types';
import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export default function OrderShow({ order, statuses }: { order: OrderView; statuses: string[] }) {
    const { t } = useTranslation();

    const updateStatus = (status: string) => {
        router.patch(route('admin.orders.update-status', order.id), { status });
    };

    return (
        <AdminLayout>
            <Head title={order.code} />

            <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">{order.code}</h1>
                <Select value={order.status} onChange={(e) => updateStatus(e.target.value)} className="max-w-[220px]">
                    {statuses.map((s) => (
                        <option key={s} value={s}>
                            {t(`order.statuses.${s}`)}
                        </option>
                    ))}
                </Select>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                    <p className="mb-4 font-display font-bold text-cocoa">Articles</p>
                    <div className="space-y-3">
                        {order.items.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 border-b border-card-line pb-3 last:border-0">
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

                    <div className="mt-4 space-y-1 border-t border-card-line pt-4 text-sm text-cocoa-soft">
                        <div className="flex justify-between">
                            <span>{t('cart.subtotal')}</span>
                            <span>{order.subtotal.toFixed(2)} DH</span>
                        </div>
                        <div className="flex justify-between">
                            <span>{t('checkout.deliveryFee')}</span>
                            <span>{order.delivery_fee.toFixed(2)} DH</span>
                        </div>
                        <div className="flex justify-between font-display text-base font-bold text-cocoa">
                            <span>{t('checkout.total')}</span>
                            <span>{order.total.toFixed(2)} DH</span>
                        </div>
                    </div>

                    {order.notes && (
                        <p className="mt-4 rounded-lg bg-cream p-3 text-sm text-cocoa-soft">
                            <strong>Notes:</strong> {order.notes}
                        </p>
                    )}
                </Card>

                <Card>
                    <p className="mb-3 font-display font-bold text-cocoa">Client</p>
                    <p className="text-sm text-cocoa-soft">{order.contact_name}</p>
                    <p className="mb-4 text-sm text-cocoa-soft">{order.contact_phone}</p>

                    <p className="mb-1 font-display text-sm font-bold text-cocoa">
                        {order.fulfillment_type === 'delivery' ? t('checkout.delivery') : t('checkout.pickup')}
                    </p>
                    {order.fulfillment_type === 'delivery' && order.address && (
                        <p className="text-sm text-cocoa-soft">
                            {order.address.street}, {order.address.city}
                        </p>
                    )}
                    {order.fulfillment_type === 'pickup' && order.agence && (
                        <p className="text-sm text-cocoa-soft">
                            {order.agence.name} — {order.agence.address}
                        </p>
                    )}

                    <p className="mt-4 text-sm text-cocoa-soft">
                        Paiement: <span className="font-semibold text-cocoa">{order.payment_method === 'cod' ? t('checkout.cod') : t('checkout.card')}</span>
                        {' · '}
                        {order.payment_status}
                    </p>
                </Card>
            </div>
        </AdminLayout>
    );
}
