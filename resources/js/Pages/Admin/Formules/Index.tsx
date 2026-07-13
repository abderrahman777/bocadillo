import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface FormuleRow {
    id: number;
    slug: string;
    name: string;
    price: number;
    image_url: string;
    is_available: boolean;
    is_featured: boolean;
}

export default function FormulesIndex({ formules }: { formules: FormuleRow[] }) {
    const { t } = useTranslation();

    const destroy = (id: number) => {
        if (confirm(t('admin.confirmDelete'))) {
            router.delete(route('admin.formules.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title={t('admin.formules')} />

            <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">{t('admin.formules')}</h1>
                <Link href={route('admin.formules.create')} className="rounded-full bg-gold px-5 py-2.5 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                    + {t('admin.addFormule')}
                </Link>
            </div>

            <Card className="p-0">
                <table className="w-full text-start text-sm">
                    <thead>
                        <tr className="border-b border-card-line text-cocoa-soft">
                            <th className="px-4 py-3 text-start"></th>
                            <th className="px-4 py-3 text-start">Nom</th>
                            <th className="px-4 py-3 text-start">{t('admin.price')}</th>
                            <th className="px-4 py-3 text-start">{t('common.status')}</th>
                            <th className="px-4 py-3 text-end">{t('common.actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {formules.map((f) => (
                            <tr key={f.id} className="border-b border-card-line last:border-0">
                                <td className="px-4 py-3">
                                    <img src={f.image_url} alt={f.name} className="h-10 w-10 rounded-lg object-cover" />
                                </td>
                                <td className="px-4 py-3 font-semibold text-cocoa">{f.name}</td>
                                <td className="px-4 py-3 font-semibold text-cocoa">{f.price} DH</td>
                                <td className="px-4 py-3">
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${f.is_available ? 'bg-gold/20 text-gold-deep' : 'bg-card-line text-cocoa-soft'}`}>
                                        {f.is_available ? t('admin.available') : t('menuPage.outOfStock')}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-end">
                                    <Link href={route('admin.formules.edit', f.id)} className="me-3 font-semibold text-gold-deep hover:underline">
                                        {t('common.edit')}
                                    </Link>
                                    <button onClick={() => destroy(f.id)} className="font-semibold text-red-600 hover:underline">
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
