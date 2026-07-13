import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface AgenceRow {
    id: number;
    name: string;
    address: string;
    lat: number;
    lng: number;
    phone: string | null;
    is_active: boolean;
}

export default function AgencesIndex({ agences }: { agences: AgenceRow[] }) {
    const { t } = useTranslation();

    const destroy = (id: number) => {
        if (confirm(t('admin.confirmDelete'))) {
            router.delete(route('admin.agences.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title={t('admin.agences')} />

            <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">{t('admin.agences')}</h1>
                <Link href={route('admin.agences.create')} className="rounded-full bg-gold px-5 py-2.5 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                    + {t('admin.addAgence')}
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {agences.map((a) => (
                    <Card key={a.id}>
                        <div className="mb-2 flex items-start justify-between">
                            <h3 className="font-display font-bold text-cocoa">{a.name}</h3>
                            <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${a.is_active ? 'bg-gold/20 text-gold-deep' : 'bg-card-line text-cocoa-soft'}`}>
                                {a.is_active ? t('admin.available') : '—'}
                            </span>
                        </div>
                        <p className="mb-1 text-sm text-cocoa-soft">{a.address}</p>
                        <p className="mb-4 text-xs text-cocoa-soft">
                            {a.lat}, {a.lng} {a.phone && `· ${a.phone}`}
                        </p>
                        <div className="flex gap-3">
                            <Link href={route('admin.agences.edit', a.id)} className="text-sm font-semibold text-gold-deep hover:underline">
                                {t('common.edit')}
                            </Link>
                            <button onClick={() => destroy(a.id)} className="text-sm font-semibold text-red-600 hover:underline">
                                {t('common.delete')}
                            </button>
                        </div>
                    </Card>
                ))}
            </div>
        </AdminLayout>
    );
}
