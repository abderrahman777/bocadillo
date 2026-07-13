import { Card, Error, Input, Label, PrimaryButton, Select, Textarea, Toggle } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface OptionValueForm {
    id?: number;
    label: Record<string, string>;
    price_delta: number;
}

interface OptionForm {
    id?: number;
    name: Record<string, string>;
    type: 'single' | 'multi';
    is_required: boolean;
    values: OptionValueForm[];
}

interface ProductData {
    id: number;
    slug: string;
    category_id: number;
    name: Record<string, string>;
    description: Record<string, string>;
    ingredients: Record<string, string>;
    price: number;
    image_url: string;
    is_available: boolean;
    is_featured: boolean;
    sort_order: number;
    options: OptionForm[];
}

const emptyLocaleText = { fr: '', ar: '', en: '' };

export default function ProductForm({
    product,
    categories,
}: {
    product: ProductData | null;
    categories: { id: number; name: string }[];
}) {
    const { t } = useTranslation();
    const isEdit = !!product;

    const { data, setData, post, put, processing, errors } = useForm<{
        category_id: number | string;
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
        options: OptionForm[];
    }>({
        category_id: product?.category_id ?? categories[0]?.id ?? '',
        slug: product?.slug ?? '',
        name: product?.name ?? { ...emptyLocaleText },
        description: product?.description ?? { ...emptyLocaleText },
        ingredients: product?.ingredients ?? { ...emptyLocaleText },
        price: product?.price ?? 0,
        image: null,
        image_url: product?.image_url ?? '',
        is_available: product?.is_available ?? true,
        is_featured: product?.is_featured ?? false,
        sort_order: product?.sort_order ?? 0,
        options: product?.options ?? [],
    });

    const fieldErrors = errors as Record<string, string>;

    const addOption = () => {
        setData('options', [
            ...data.options,
            { name: { ...emptyLocaleText }, type: 'single', is_required: false, values: [] },
        ]);
    };

    const updateOption = (idx: number, patch: Partial<OptionForm>) => {
        const next = [...data.options];
        next[idx] = { ...next[idx], ...patch };
        setData('options', next);
    };

    const removeOption = (idx: number) => {
        setData('options', data.options.filter((_, i) => i !== idx));
    };

    const addValue = (optionIdx: number) => {
        const next = [...data.options];
        next[optionIdx] = {
            ...next[optionIdx],
            values: [...next[optionIdx].values, { label: { ...emptyLocaleText }, price_delta: 0 }],
        };
        setData('options', next);
    };

    const updateValue = (optionIdx: number, valueIdx: number, patch: Partial<OptionValueForm>) => {
        const next = [...data.options];
        const values = [...next[optionIdx].values];
        values[valueIdx] = { ...values[valueIdx], ...patch };
        next[optionIdx] = { ...next[optionIdx], values };
        setData('options', next);
    };

    const removeValue = (optionIdx: number, valueIdx: number) => {
        const next = [...data.options];
        next[optionIdx] = { ...next[optionIdx], values: next[optionIdx].values.filter((_, i) => i !== valueIdx) };
        setData('options', next);
    };

    const submit = () => {
        if (isEdit) {
            put(route('admin.products.update', product!.id));
        } else {
            post(route('admin.products.store'));
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? t('common.edit') : t('admin.addProduct')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">
                {isEdit ? t('common.edit') : t('admin.addProduct')}
            </h1>

            <div className="max-w-3xl space-y-6">
                <Card className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <Label>{t('admin.category')}</Label>
                            <Select value={data.category_id} onChange={(e) => setData('category_id', Number(e.target.value))}>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </Select>
                            <Error message={fieldErrors.category_id} />
                        </div>
                        <div>
                            <Label>Slug</Label>
                            <Input value={data.slug} onChange={(e) => setData('slug', e.target.value)} />
                            <Error message={fieldErrors.slug} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <Label>{t('admin.nameFr')}</Label>
                            <Input value={data.name.fr} onChange={(e) => setData('name', { ...data.name, fr: e.target.value })} />
                            <Error message={fieldErrors['name.fr']} />
                        </div>
                        <div>
                            <Label>{t('admin.nameAr')}</Label>
                            <Input dir="rtl" value={data.name.ar} onChange={(e) => setData('name', { ...data.name, ar: e.target.value })} />
                            <Error message={fieldErrors['name.ar']} />
                        </div>
                        <div>
                            <Label>{t('admin.nameEn')}</Label>
                            <Input value={data.name.en} onChange={(e) => setData('name', { ...data.name, en: e.target.value })} />
                            <Error message={fieldErrors['name.en']} />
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

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                            <Label>{t('admin.ingredientsFr')}</Label>
                            <Input value={data.ingredients.fr} onChange={(e) => setData('ingredients', { ...data.ingredients, fr: e.target.value })} />
                        </div>
                        <div>
                            <Label>{t('admin.ingredientsAr')}</Label>
                            <Input dir="rtl" value={data.ingredients.ar} onChange={(e) => setData('ingredients', { ...data.ingredients, ar: e.target.value })} />
                        </div>
                        <div>
                            <Label>{t('admin.ingredientsEn')}</Label>
                            <Input value={data.ingredients.en} onChange={(e) => setData('ingredients', { ...data.ingredients, en: e.target.value })} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                            <Error message={fieldErrors.image} />
                        </div>
                        <div>
                            <Label>{t('admin.imageUrl')}</Label>
                            <Input value={data.image_url} onChange={(e) => setData('image_url', e.target.value)} />
                        </div>
                    </div>
                    {data.image_url && !data.image && <img src={data.image_url} alt="" className="h-20 w-20 rounded-lg object-cover" />}

                    <div className="flex gap-8">
                        <Toggle checked={data.is_available} onChange={(v) => setData('is_available', v)} label={t('admin.available')} />
                        <Toggle checked={data.is_featured} onChange={(v) => setData('is_featured', v)} label={t('admin.featured')} />
                    </div>
                </Card>

                <Card>
                    <div className="mb-4 flex items-center justify-between">
                        <p className="font-display font-bold text-cocoa">{t('admin.options')}</p>
                        <button onClick={addOption} className="rounded-full border border-gold px-4 py-1.5 text-sm font-bold text-gold-deep hover:bg-gold hover:text-cocoa">
                            + {t('admin.addOption')}
                        </button>
                    </div>

                    <div className="space-y-5">
                        {data.options.map((option, oi) => (
                            <div key={oi} className="rounded-xl border border-card-line p-4">
                                <div className="mb-3 flex items-start justify-between gap-3">
                                    <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
                                        <Input
                                            placeholder={t('admin.nameFr')}
                                            value={option.name.fr}
                                            onChange={(e) => updateOption(oi, { name: { ...option.name, fr: e.target.value } })}
                                        />
                                        <Input
                                            dir="rtl"
                                            placeholder={t('admin.nameAr')}
                                            value={option.name.ar}
                                            onChange={(e) => updateOption(oi, { name: { ...option.name, ar: e.target.value } })}
                                        />
                                        <Input
                                            placeholder={t('admin.nameEn')}
                                            value={option.name.en}
                                            onChange={(e) => updateOption(oi, { name: { ...option.name, en: e.target.value } })}
                                        />
                                    </div>
                                    <button onClick={() => removeOption(oi)} className="text-red-600">
                                        <span className="material-symbols-outlined">delete</span>
                                    </button>
                                </div>

                                <div className="mb-3 flex items-center gap-6">
                                    <Select
                                        value={option.type}
                                        onChange={(e) => updateOption(oi, { type: e.target.value as 'single' | 'multi' })}
                                        className="max-w-[160px]"
                                    >
                                        <option value="single">{t('admin.single')}</option>
                                        <option value="multi">{t('admin.multi')}</option>
                                    </Select>
                                    <Toggle
                                        checked={option.is_required}
                                        onChange={(v) => updateOption(oi, { is_required: v })}
                                        label={t('admin.optionRequired')}
                                    />
                                </div>

                                <div className="space-y-2">
                                    {option.values.map((value, vi) => (
                                        <div key={vi} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_1fr_100px_auto]">
                                            <Input
                                                placeholder="FR"
                                                value={value.label.fr}
                                                onChange={(e) => updateValue(oi, vi, { label: { ...value.label, fr: e.target.value } })}
                                            />
                                            <Input
                                                dir="rtl"
                                                placeholder="AR"
                                                value={value.label.ar}
                                                onChange={(e) => updateValue(oi, vi, { label: { ...value.label, ar: e.target.value } })}
                                            />
                                            <Input
                                                placeholder="EN"
                                                value={value.label.en}
                                                onChange={(e) => updateValue(oi, vi, { label: { ...value.label, en: e.target.value } })}
                                            />
                                            <Input
                                                type="number"
                                                step="0.01"
                                                placeholder="+DH"
                                                value={value.price_delta}
                                                onChange={(e) => updateValue(oi, vi, { price_delta: Number(e.target.value) })}
                                            />
                                            <button onClick={() => removeValue(oi, vi)} className="text-red-600">
                                                <span className="material-symbols-outlined text-lg">close</span>
                                            </button>
                                        </div>
                                    ))}
                                    <button onClick={() => addValue(oi)} className="text-sm font-semibold text-gold-deep hover:underline">
                                        + {t('admin.addValue')}
                                    </button>
                                </div>
                            </div>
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
