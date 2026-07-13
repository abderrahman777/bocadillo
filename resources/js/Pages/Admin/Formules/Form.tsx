import { Card, Error, Input, Label, PrimaryButton, Textarea, Toggle } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface FormuleData {
    id: number;
    slug: string;
    name: Record<string, string>;
    description: Record<string, string>;
    ingredients: Record<string, string>;
    price: number;
    image_url: string;
    is_available: boolean;
    is_featured: boolean;
    sort_order: number;
    product_ids: number[];
}

const emptyLocaleText = { fr: '', ar: '', en: '' };

export default function FormuleForm({
    formule,
    products,
}: {
    formule: FormuleData | null;
    products: { id: number; name: string }[];
}) {
    const { t } = useTranslation();
    const isEdit = !!formule;

    const { data, setData, post, put, processing, errors } = useForm<{
        slug: string;
        name: Record<string, string>;
        description: Record<string, string>;
        ingredients: Record<string, string>;
        price: number;
        image: File | null;
        image_url: string;
        is_available: boolean;
        is_featured: boolean;
        sort_order: number;
        product_ids: number[];
    }>({
        slug: formule?.slug ?? '',
        name: formule?.name ?? { ...emptyLocaleText },
        description: formule?.description ?? { ...emptyLocaleText },
        ingredients: formule?.ingredients ?? { ...emptyLocaleText },
        price: formule?.price ?? 0,
        image: null,
        image_url: formule?.image_url ?? '',
        is_available: formule?.is_available ?? true,
        is_featured: formule?.is_featured ?? false,
        sort_order: formule?.sort_order ?? 0,
        product_ids: formule?.product_ids ?? [],
    });

    const fieldErrors = errors as Record<string, string>;

    const toggleProduct = (id: number) => {
        setData('product_ids', data.product_ids.includes(id) ? data.product_ids.filter((p) => p !== id) : [...data.product_ids, id]);
    };

    const submit = () => {
        if (isEdit) {
            put(route('admin.formules.update', formule!.id));
        } else {
            post(route('admin.formules.store'));
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? t('common.edit') : t('admin.addFormule')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">
                {isEdit ? t('common.edit') : t('admin.addFormule')}
            </h1>

            <div className="max-w-3xl space-y-6">
                <Card className="space-y-4">
                    <div>
                        <Label>Slug</Label>
                        <Input value={data.slug} onChange={(e) => setData('slug', e.target.value)} />
                        <Error message={fieldErrors.slug} />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <Label>{t('admin.nameFr')}</Label>
                            <Input value={data.name.fr} onChange={(e) => setData('name', { ...data.name, fr: e.target.value })} />
                        </div>
                        <div>
                            <Label>{t('admin.nameAr')}</Label>
                            <Input dir="rtl" value={data.name.ar} onChange={(e) => setData('name', { ...data.name, ar: e.target.value })} />
                        </div>
                        <div>
                            <Label>{t('admin.nameEn')}</Label>
                            <Input value={data.name.en} onChange={(e) => setData('name', { ...data.name, en: e.target.value })} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <Label>{t('admin.descFr')}</Label>
                            <Textarea rows={2} value={data.description.fr} onChange={(e) => setData('description', { ...data.description, fr: e.target.value })} />
                        </div>
                        <div>
                            <Label>{t('admin.descAr')}</Label>
                            <Textarea dir="rtl" rows={2} value={data.description.ar} onChange={(e) => setData('description', { ...data.description, ar: e.target.value })} />
                        </div>
                        <div>
                            <Label>{t('admin.descEn')}</Label>
                            <Textarea rows={2} value={data.description.en} onChange={(e) => setData('description', { ...data.description, en: e.target.value })} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <Label>{t('admin.price')}</Label>
                            <Input type="number" step="0.01" value={data.price} onChange={(e) => setData('price', Number(e.target.value))} />
                            <Error message={fieldErrors.price} />
                        </div>
                        <div>
                            <Label>{t('admin.sortOrder')}</Label>
                            <Input type="number" value={data.sort_order} onChange={(e) => setData('sort_order', Number(e.target.value))} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <Label>{t('admin.image')}</Label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData('image', e.target.files?.[0] ?? null)}
                                className="w-full rounded-lg border border-card-line bg-white px-3.5 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <Label>{t('admin.imageUrl')}</Label>
                            <Input value={data.image_url} onChange={(e) => setData('image_url', e.target.value)} />
                        </div>
                    </div>

                    <div className="flex gap-8">
                        <Toggle checked={data.is_available} onChange={(v) => setData('is_available', v)} label={t('admin.available')} />
                        <Toggle checked={data.is_featured} onChange={(v) => setData('is_featured', v)} label={t('admin.featured')} />
                    </div>
                </Card>

                <Card>
                    <p className="mb-3 font-display font-bold text-cocoa">Produits inclus</p>
                    <div className="flex flex-wrap gap-2">
                        {products.map((p) => (
                            <button
                                key={p.id}
                                onClick={() => toggleProduct(p.id)}
                                className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                                    data.product_ids.includes(p.id) ? 'border-gold bg-gold text-cocoa' : 'border-card-line text-cocoa-soft'
                                }`}
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>
                </Card>

                <PrimaryButton onClick={submit} disabled={processing}>
                    {t('common.save')}
                </PrimaryButton>
            </div>
        </AdminLayout>
    );
}
