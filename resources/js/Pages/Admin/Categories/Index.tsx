import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface CategoryRow {
    id: number;
    slug: string;
    name: Record<string, string>;
    sort_order: number;
    is_active: boolean;
    products_count: number;
}

export default function CategoriesIndex({ categories }: { categories: CategoryRow[] }) {
    const { t } = useTranslation();

    const destroy = (id: number) => {
        if (confirm(t('admin.confirmDelete'))) {
            router.delete(route('admin.categories.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title={t('admin.categories')} />

            <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">{t('admin.categories')}</h1>
                <Link href={route('admin.categories.create')} className="rounded-full bg-gold px-5 py-2.5 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                    + {t('admin.addCategory')}
                </Link>
            </div>

            <Card className="p-0">
                <table className="w-full text-start text-sm">
                    <thead>
                        <tr className="border-b border-card-line text-cocoa-soft">
                            <th className="px-4 py-3 text-start">{t('admin.nameFr')}</th>
                            <th className="px-4 py-3 text-start">Slug</th>
                            <th className="px-4 py-3 text-start">Produits</th>
                            <th className="px-4 py-3 text-start">{t('common.status')}</th>
                            <th className="px-4 py-3 text-end">{t('common.actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((c) => (
                            <tr key={c.id} className="border-b border-card-line last:border-0">
                                <td className="px-4 py-3 font-semibold text-cocoa">{c.name.fr}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{c.slug}</td>
                                <td className="px-4 py-3 text-cocoa-soft">{c.products_count}</td>
                                <td className="px-4 py-3">
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${c.is_active ? 'bg-gold/20 text-gold-deep' : 'bg-card-line text-cocoa-soft'}`}>
                                        {c.is_active ? t('admin.available') : '—'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-end">
                                    <Link href={route('admin.categories.edit', c.id)} className="me-3 font-semibold text-gold-deep hover:underline">
                                        {t('common.edit')}
                                    </Link>
                                    <button onClick={() => destroy(c.id)} className="font-semibold text-red-600 hover:underline">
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
