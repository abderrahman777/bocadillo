import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface CustomerRow {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    orders_count: number;
    orders_sum_total: number;
    created_at: string;
}

export default function CustomersIndex({ customers }: { customers: { data: CustomerRow[] } }) {
    const { t } = useTranslation();

    return (
        <AdminLayout>
            <Head title={t('admin.customers')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">{t('admin.customers')}</h1>

            <Card className="p-0">
                <table className="w-full text-start text-sm">
                    <thead>
                        <tr className="border-b border-card-line text-cocoa-soft">
                            <th className="px-4 py-3 text-start">Nom</th>
                            <th className="px-4 py-3 text-start">Email</th>
                            <th className="px-4 py-3 text-start">Téléphone</th>
                            <th className="px-4 py-3 text-start">Commandes</th>
                            <th className="px-4 py-3 text-end">Total dépensé</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.data.map((c) => (
                            <tr key={c.id} className="border-b border-card-line last:border-0 hover:bg-cream">
                                <td className="px-4 py-3 font-semibold text-cocoa">
                                    <Link href={route('admin.customers.show', c.id)}>{c.name}</Link>
                                </td>
                                <td className="px-4 py-3 text-cocoa-soft">{c.email}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{c.phone}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{c.orders_count}</td>
                                <td className="px-4 py-3 text-end font-semibold text-cocoa">{c.orders_sum_total.toFixed(2)} DH</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </AdminLayout>
    );
}
