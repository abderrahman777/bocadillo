import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface ZoneRow {
    id: number;
    name: string;
    city_match: string;
    delivery_fee: number;
    min_order: number;
    is_active: boolean;
}

export default function DeliveryZonesIndex({ zones }: { zones: ZoneRow[] }) {
    const { t } = useTranslation();

    const destroy = (id: number) => {
        if (confirm(t('admin.confirmDelete'))) {
            router.delete(route('admin.delivery-zones.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title={t('admin.deliveryZones')} />

            <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">{t('admin.deliveryZones')}</h1>
                <Link href={route('admin.delivery-zones.create')} className="rounded-full bg-gold px-5 py-2.5 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                    + {t('admin.addZone')}
                </Link>
            </div>

            <Card className="p-0">
                <table className="w-full text-start text-sm">
                    <thead>
                        <tr className="border-b border-card-line text-cocoa-soft">
                            <th className="px-4 py-3 text-start">Zone</th>
                            <th className="px-4 py-3 text-start">Ville</th>
                            <th className="px-4 py-3 text-start">{t('checkout.deliveryFee')}</th>
                            <th className="px-4 py-3 text-start">Min.</th>
                            <th className="px-4 py-3 text-start">{t('common.status')}</th>
                            <th className="px-4 py-3 text-end">{t('common.actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {zones.map((z) => (
                            <tr key={z.id} className="border-b border-card-line last:border-0">
                                <td className="px-4 py-3 font-semibold text-cocoa">{z.name}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{z.city_match}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{z.delivery_fee} DH</td>
                                <td className="px-4 py-3 text-cocoa-soft">{z.min_order} DH</td>
                                <td className="px-4 py-3">
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${z.is_active ? 'bg-gold/20 text-gold-deep' : 'bg-card-line text-cocoa-soft'}`}>
                                        {z.is_active ? t('admin.available') : '—'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-end">
                                    <Link href={route('admin.delivery-zones.edit', z.id)} className="me-3 font-semibold text-gold-deep hover:underline">
                                        {t('common.edit')}
                                    </Link>
                                    <button onClick={() => destroy(z.id)} className="font-semibold text-red-600 hover:underline">
                                        {t('common.delete')}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </AdminLayout>
    );
}
