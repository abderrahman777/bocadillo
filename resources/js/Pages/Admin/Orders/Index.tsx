import { Card, Select } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface OrderRow {
    id: number;
    code: string;
    contact_name: string;
    contact_phone: string;
    fulfillment_type: string;
    payment_method: string;
    payment_status: string;
    status: string;
    total: number;
    created_at: string;
}

interface PaginatedOrders {
    data: OrderRow[];
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
}

export default function OrdersIndex({
    orders,
    filters,
    statuses,
}: {
    orders: PaginatedOrders;
    filters: { status?: string; fulfillment_type?: string; date?: string };
    statuses: string[];
}) {
    const { t } = useTranslation();

    const applyFilter = (key: string, value: string) => {
        router.get(route('admin.orders.index'), { ...filters, [key]: value || undefined }, { preserveState: true });
    };

    return (
        <AdminLayout>
            <Head title={t('admin.orders')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">{t('admin.orders')}</h1>

            <div className="mb-4 flex flex-wrap gap-3">
                <Select value={filters.status ?? ''} onChange={(e) => applyFilter('status', e.target.value)} className="max-w-[200px]">
                    <option value="">{t('common.all')}</option>
                    {statuses.map((s) => (
                        <option key={s} value={s}>
                            {t(`order.statuses.${s}`)}
                        </option>
                    ))}
                </Select>
                <Select value={filters.fulfillment_type ?? ''} onChange={(e) => applyFilter('fulfillment_type', e.target.value)} className="max-w-[200px]">
                    <option value="">{t('common.all')}</option>
                    <option value="delivery">{t('checkout.delivery')}</option>
                    <option value="pickup">{t('checkout.pickup')}</option>
                </Select>
                <input
                    type="date"
                    value={filters.date ?? ''}
                    onChange={(e) => applyFilter('date', e.target.value)}
                    className="rounded-lg border border-card-line px-3.5 py-2 text-sm"
                />
            </div>

            <Card className="p-0">
                <table className="w-full text-start text-sm">
                    <thead>
                        <tr className="border-b border-card-line text-cocoa-soft">
                            <th className="px-4 py-3 text-start">Code</th>
                            <th className="px-4 py-3 text-start">Client</th>
                            <th className="px-4 py-3 text-start">Mode</th>
                            <th className="px-4 py-3 text-start">Paiement</th>
                            <th className="px-4 py-3 text-start">{t('common.status')}</th>
                            <th className="px-4 py-3 text-end">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.data.map((o) => (
                            <tr key={o.id} className="cursor-pointer border-b border-card-line last:border-0 hover:bg-cream">
                                <td className="px-4 py-3 font-semibold text-cocoa">
                                    <Link href={route('admin.orders.show', o.id)}>{o.code}</Link>
                                </td>
                                <td className="px-4 py-3 text-cocoa-soft">
                                    {o.contact_name}
                                    <br />
                                    <span className="text-xs">{o.contact_phone}</span>
                                </td>
                                <td className="px-4 py-3 text-cocoa-soft">{t(`checkout.${o.fulfillment_type}`)}</td>
                                <td className="px-4 py-3 text-cocoa-soft">
                                    {t(`checkout.${o.payment_method === 'cod' ? 'cod' : 'card'}`)} · {o.payment_status}
                                </td>
                                <td className="px-4 py-3">
                                    <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-bold text-gold-deep">
                                        {t(`order.statuses.${o.status}`)}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-end font-semibold text-cocoa">{o.total.toFixed(2)} DH</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>

            {orders.last_page > 1 && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {orders.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url ?? '#'}
                            className={`rounded-full px-3 py-1.5 text-sm ${link.active ? 'bg-gold text-cocoa' : 'bg-white text-cocoa-soft'} ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
