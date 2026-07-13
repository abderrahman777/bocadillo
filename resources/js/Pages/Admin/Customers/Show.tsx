import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface CustomerDetail {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    locale: string;
    addresses: { id: number; label: string; city: string; street: string; phone: string }[];
    orders: { id: number; code: string; total: number; status: string; created_at: string }[];
}

export default function CustomerShow({ customer }: { customer: CustomerDetail }) {
    const { t } = useTranslation();

    return (
        <AdminLayout>
            <Head title={customer.name} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">{customer.name}</h1>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Card>
                    <p className="mb-3 font-display font-bold text-cocoa">Informations</p>
                    <p className="text-sm text-cocoa-soft">{customer.email}</p>
                    <p className="text-sm text-cocoa-soft">{customer.phone}</p>
                    <p className="mt-2 text-xs uppercase text-cocoa-soft">Langue: {customer.locale}</p>

                    {customer.addresses.length > 0 && (
                        <div className="mt-4 space-y-2 border-t border-card-line pt-4">
                            {customer.addresses.map((a) => (
                                <div key={a.id} className="text-sm text-cocoa-soft">
                                    <span className="font-semibold text-cocoa">{a.label}</span> — {a.street}, {a.city}
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                <Card className="md:col-span-2">
                    <p className="mb-3 font-display font-bold text-cocoa">Historique des commandes</p>
                    <div className="space-y-2">
                        {customer.orders.map((o) => (
                            <Link
                                key={o.id}
                                href={route('admin.orders.show', o.id)}
                                className="flex items-center justify-between rounded-lg border border-card-line p-3 hover:bg-cream"
                            >
                                <span className="font-semibold text-cocoa">{o.code}</span>
                                <span className="text-xs text-cocoa-soft">{new Date(o.created_at).toLocaleDateString()}</span>
                                <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-bold text-gold-deep">
                                    {t(`order.statuses.${o.status}`)}
                                </span>
                                <span className="font-semibold text-cocoa">{o.total.toFixed(2)} DH</span>
                            </Link>
                        ))}
                    </div>
                </Card>
            </div>
        </AdminLayout>
    );
}
