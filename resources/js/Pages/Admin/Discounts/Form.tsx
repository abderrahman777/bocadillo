import { Card, Error, Input, Label, PrimaryButton, Select, Toggle } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface DiscountData {
    id: number;
    code: string;
    type: 'percent' | 'fixed';
    value: number;
    min_order: number;
    max_uses: number | null;
    starts_at: string | null;
    ends_at: string | null;
    is_active: boolean;
}

export default function DiscountForm({ discount }: { discount: DiscountData | null }) {
    const { t } = useTranslation();
    const isEdit = !!discount;

    const { data, setData, post, put, processing, errors } = useForm({
        code: discount?.code ?? '',
        type: discount?.type ?? 'percent',
        value: discount?.value ?? 0,
        min_order: discount?.min_order ?? 0,
        max_uses: discount?.max_uses ?? '',
        starts_at: discount?.starts_at?.slice(0, 10) ?? '',
        ends_at: discount?.ends_at?.slice(0, 10) ?? '',
        is_active: discount?.is_active ?? true,
    });

    const submit = () => {
        if (isEdit) {
            put(route('admin.discounts.update', discount!.id));
        } else {
            post(route('admin.discounts.store'));
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? t('common.edit') : t('admin.addDiscount')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">
                {isEdit ? t('common.edit') : t('admin.addDiscount')}
            </h1>

            <Card className="max-w-xl space-y-4">
                <div>
                    <Label>Code</Label>
                    <Input value={data.code} onChange={(e) => setData('code', e.target.value.toUpperCase())} />
                    <Error message={errors.code} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>Type</Label>
                        <Select value={data.type} onChange={(e) => setData('type', e.target.value as 'percent' | 'fixed')}>
                            <option value="percent">Pourcentage (%)</option>
                            <option value="fixed">Montant fixe (DH)</option>
                        </Select>
                    </div>
                    <div>
                        <Label>Valeur</Label>
                        <Input type="number" step="0.01" value={data.value} onChange={(e) => setData('value', Number(e.target.value))} />
                        <Error message={errors.value} />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>Commande minimum (DH)</Label>
                        <Input type="number" step="0.01" value={data.min_order} onChange={(e) => setData('min_order', Number(e.target.value))} />
                    </div>
                    <div>
                        <Label>Utilisations max.</Label>
                        <Input type="number" value={data.max_uses} onChange={(e) => setData('max_uses', e.target.value)} />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>Début</Label>
                        <Input type="date" value={data.starts_at} onChange={(e) => setData('starts_at', e.target.value)} />
                    </div>
                    <div>
                        <Label>Fin</Label>
                        <Input type="date" value={data.ends_at} onChange={(e) => setData('ends_at', e.target.value)} />
                        <Error message={errors.ends_at} />
                    </div>
                </div>

                <Toggle checked={data.is_active} onChange={(v) => setData('is_active', v)} label={t('admin.available')} />

                <PrimaryButton onClick={submit} disabled={processing}>
                    {t('common.save')}
                </PrimaryButton>
            </Card>
        </AdminLayout>
    );
}
