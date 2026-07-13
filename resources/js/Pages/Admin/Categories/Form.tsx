import { Card, Error, Input, Label, PrimaryButton, Toggle } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface CategoryData {
    id: number;
    slug: string;
    name: Record<string, string>;
    sort_order: number;
    is_active: boolean;
}

export default function CategoryForm({ category }: { category: CategoryData | null }) {
    const { t } = useTranslation();
    const isEdit = !!category;

    const { data, setData, post, put, processing, errors } = useForm({
        slug: category?.slug ?? '',
        name: { fr: category?.name.fr ?? '', ar: category?.name.ar ?? '', en: category?.name.en ?? '' },
        sort_order: category?.sort_order ?? 0,
        is_active: category?.is_active ?? true,
    });

    const submit = () => {
        if (isEdit) {
            put(route('admin.categories.update', category!.id));
        } else {
            post(route('admin.categories.store'));
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? t('common.edit') : t('admin.addCategory')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">
                {isEdit ? t('common.edit') : t('admin.addCategory')}
            </h1>

            <Card className="max-w-2xl space-y-4">
                <div>
                    <Label>Slug</Label>
                    <Input value={data.slug} onChange={(e) => setData('slug', e.target.value)} />
                    <Error message={errors.slug} />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                        <Label>{t('admin.nameFr')}</Label>
                        <Input value={data.name.fr} onChange={(e) => setData('name', { ...data.name, fr: e.target.value })} />
                        <Error message={(errors as any)['name.fr']} />
                    </div>
                    <div>
                        <Label>{t('admin.nameAr')}</Label>
                        <Input dir="rtl" value={data.name.ar} onChange={(e) => setData('name', { ...data.name, ar: e.target.value })} />
                        <Error message={(errors as any)['name.ar']} />
                    </div>
                    <div>
                        <Label>{t('admin.nameEn')}</Label>
                        <Input value={data.name.en} onChange={(e) => setData('name', { ...data.name, en: e.target.value })} />
                        <Error message={(errors as any)['name.en']} />
                    </div>
                </div>

                <div>
                    <Label>{t('admin.sortOrder')}</Label>
                    <Input
                        type="number"
                        value={data.sort_order}
                        onChange={(e) => setData('sort_order', Number(e.target.value))}
                        className="max-w-[120px]"
                    />
                </div>

                <Toggle checked={data.is_active} onChange={(v) => setData('is_active', v)} label={t('admin.available')} />

                <PrimaryButton onClick={submit} disabled={processing}>
                    {t('common.save')}
                </PrimaryButton>
            </Card>
        </AdminLayout>
    );
}
