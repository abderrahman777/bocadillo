import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface Kpis {
    orders_today: number;
    revenue_today: number;
    avg_order_value: number;
    orders_by_status: Record<string, number>;
}

interface ChartRow {
    day: string;
    orders: number;
    revenue: number;
}

interface LatestOrder {
    id: number;
    code: string;
    contact_name: string;
    total: number;
    status: string;
    payment_method: string;
    created_at: string;
}

export default function Dashboard({
    kpis,
    chart,
    topProducts,
    latestOrders,
}: {
    kpis: Kpis;
    chart: ChartRow[];
    topProducts: { name: string; qty: number }[];
    latestOrders: LatestOrder[];
}) {
    const { t } = useTranslation();
    const maxRevenue = Math.max(...chart.map((c) => c.revenue), 1);

    return (
        <AdminLayout>
            <Head title={t('admin.dashboard')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">{t('admin.dashboard')}</h1>

            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Card>
                    <p className="text-sm text-cocoa-soft">{t('admin.todayOrders')}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-cocoa">{kpis.orders_today}</p>
                </Card>
                <Card>
                    <p className="text-sm text-cocoa-soft">{t('admin.todayRevenue')}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-cocoa">{kpis.revenue_today.toFixed(0)} DH</p>
                </Card>
                <Card>
                    <p className="text-sm text-cocoa-soft">{t('admin.avgOrder')}</p>
                    <p className="mt-1 font-display text-3xl font-extrabold text-cocoa">{kpis.avg_order_value.toFixed(0)} DH</p>
                </Card>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <p className="mb-4 font-display font-bold text-cocoa">7 derniers jours</p>
                    <div className="flex h-40 items-end gap-3">
                        {chart.map((row) => (
                            <div key={row.day} className="flex flex-1 flex-col items-center gap-1">
                                <div
                                    className="w-full rounded-t-md bg-gold"
                                    style={{ height: `${Math.max(4, (row.revenue / maxRevenue) * 100)}%` }}
                                    title={`${row.revenue} DH — ${row.orders} commandes`}
                                />
                                <span className="text-[10px] text-cocoa-soft">
                                    {new Date(row.day).toLocaleDateString(undefined, { day: '2-digit', month: '2-digit' })}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <p className="mb-4 font-display font-bold text-cocoa">{t('admin.topProducts')}</p>
                    <div className="space-y-2">
                        {topProducts.map((p, i) => (
                            <div key={i} className="flex items-center justify-between text-sm">
                                <span className="text-cocoa-soft">{p.name}</span>
                                <span className="font-semibold text-cocoa">{p.qty}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <Card>
                <div className="mb-4 flex items-center justify-between">
                    <p className="font-display font-bold text-cocoa">{t('admin.latestOrders')}</p>
                    <Link href={route('admin.orders.index')} className="text-sm font-semibold text-gold-deep hover:underline">
                        {t('admin.orders')} →
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-start text-sm">
                        <thead>
                            <tr className="border-b border-card-line text-cocoa-soft">
                                <th className="py-2 text-start">Code</th>
                                <th className="py-2 text-start">Client</th>
                                <th className="py-2 text-start">{t('common.status')}</th>
                                <th className="py-2 text-end">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {latestOrders.map((o) => (
                                <tr key={o.id} className="border-b border-card-line last:border-0">
                                    <td className="py-2 font-semibold text-cocoa">
                                        <Link href={route('admin.orders.show', o.id)} className="hover:text-gold-deep">
                                            {o.code}
                                        </Link>
                                    </td>
                                    <td className="py-2 text-cocoa-soft">{o.contact_name}</td>
                                    <td className="py-2">
                                        <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-bold text-gold-deep">
                                            {t(`order.statuses.${o.status}`)}
                                        </span>
                                    </td>
                                    <td className="py-2 text-end font-semibold text-cocoa">{o.total.toFixed(2)} DH</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </AdminLayout>
    );
}
