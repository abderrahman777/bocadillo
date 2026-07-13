import { Card } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface ProductRow {
    id: number;
    slug: string;
    name: string;
    category: string | null;
    price: number;
    image_url: string;
    is_available: boolean;
    is_featured: boolean;
}

export default function ProductsIndex({ products }: { products: ProductRow[] }) {
    const { t } = useTranslation();

    const destroy = (id: number) => {
        if (confirm(t('admin.confirmDelete'))) {
            router.delete(route('admin.products.destroy', id));
        }
    };

    return (
        <AdminLayout>
            <Head title={t('admin.products')} />

            <div className="mb-6 flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">{t('admin.products')}</h1>
                <Link href={route('admin.products.create')} className="rounded-full bg-gold px-5 py-2.5 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                    + {t('admin.addProduct')}
                </Link>
            </div>

            <Card className="p-0">
                <table className="w-full text-start text-sm">
                    <thead>
                        <tr className="border-b border-card-line text-cocoa-soft">
                            <th className="px-4 py-3 text-start"></th>
                            <th className="px-4 py-3 text-start">Nom</th>
                            <th className="px-4 py-3 text-start">{t('admin.category')}</th>
                            <th className="px-4 py-3 text-start">{t('admin.price')}</th>
                            <th className="px-4 py-3 text-start">{t('common.status')}</th>
                            <th className="px-4 py-3 text-end">{t('common.actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id} className="border-b border-card-line last:border-0">
                                <td className="px-4 py-3">
                                    <img src={p.image_url} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                                </td>
                                <td className="px-4 py-3 font-semibold text-cocoa">
                                    {p.name}
                                    {p.is_featured && <span className="ms-2 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-gold-deep">★</span>}
                                </td>
                                <td className="px-4 py-3 text-cocoa-soft">{p.category}</td>
                                <td className="px-4 py-3 font-semibold text-cocoa">{p.price} DH</td>
                                <td className="px-4 py-3">
                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${p.is_available ? 'bg-gold/20 text-gold-deep' : 'bg-card-line text-cocoa-soft'}`}>
                                        {p.is_available ? t('admin.available') : t('menuPage.outOfStock')}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-end">
                                    <Link href={route('admin.products.edit', p.id)} className="me-3 font-semibold text-gold-deep hover:underline">
                                        {t('common.edit')}
                                    </Link>
                                    <button onClick={() => destroy(p.id)} className="font-semibold text-red-600 hover:underline">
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
