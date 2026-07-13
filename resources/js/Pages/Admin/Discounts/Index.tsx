import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface DiscountRow {
    id: number;
    code: string;
    type: 'percent' | 'fixed';
    value: number;
    min_order: number;
    max_uses: number | null;
    used_count: number;
    is_active: boolean;
}

export default function DiscountsIndex({ discounts }: { discounts: DiscountRow[] }) {
    const { t } = useTranslation();

    const destroy = (id: number) => {
        if (confirm(t('admin.confirmDelete'))) {
            router.delete(route('admin.discounts.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title={t('admin.discounts')} />

            <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">{t('admin.discounts')}</h1>
                <Link href={route('admin.discounts.create')} className="rounded-full bg-gold px-5 py-2.5 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                    + {t('admin.addDiscount')}
                </Link>
            </div>

            <Card className="p-0">
                <table className="w-full text-start text-sm">
                    <thead>
                        <tr className="border-b border-card-line text-cocoa-soft">
                            <th className="px-4 py-3 text-start">Code</th>
                            <th className="px-4 py-3 text-start">Valeur</th>
                            <th className="px-4 py-3 text-start">Min.</th>
                            <th className="px-4 py-3 text-start">Utilisations</th>
                            <th className="px-4 py-3 text-start">{t('common.status')}</th>
                            <th className="px-4 py-3 text-end">{t('common.actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {discounts.map((d) => (
                            <tr key={d.id} className="border-b border-card-line last:border-0">
                                <td className="px-4 py-3 font-semibold text-cocoa">{d.code}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{d.type === 'percent' ? `${d.value}%` : `${d.value} DH`}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{d.min_order} DH</td>
                                <td className="px-4 py-3 text-cocoa-soft">
                                    {d.used_count}
                                    {d.max_uses ? ` / ${d.max_uses}` : ''}
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${d.is_active ? 'bg-gold/20 text-gold-deep' : 'bg-card-line text-cocoa-soft'}`}>
                                        {d.is_active ? t('admin.available') : '—'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-end">
                                    <Link href={route('admin.discounts.edit', d.id)} className="me-3 font-semibold text-gold-deep hover:underline">
                                        {t('common.edit')}
                                    </Link>
                                    <button onClick={() => destroy(d.id)} className="font-semibold text-red-600 hover:underline">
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
