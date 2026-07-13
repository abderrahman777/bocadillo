import { Card, Error, Input, Label, PrimaryButton, Toggle } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface ZoneData {
    id: number;
    name: string;
    city_match: string;
    delivery_fee: number;
    min_order: number;
    is_active: boolean;
}

export default function DeliveryZoneForm({ zone }: { zone: ZoneData | null }) {
    const { t } = useTranslation();
    const isEdit = !!zone;

    const { data, setData, post, put, processing, errors } = useForm({
        name: zone?.name ?? '',
        city_match: zone?.city_match ?? '',
        delivery_fee: zone?.delivery_fee ?? 0,
        min_order: zone?.min_order ?? 0,
        is_active: zone?.is_active ?? true,
    });

    const submit = () => {
        if (isEdit) {
            put(route('admin.delivery-zones.update', zone!.id));
        } else {
            post(route('admin.delivery-zones.store'));
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? t('common.edit') : t('admin.addZone')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">
                {isEdit ? t('common.edit') : t('admin.addZone')}
            </h1>

            <Card className="max-w-xl space-y-4">
                <div>
                    <Label>Nom de la zone</Label>
                    <Input value={data.name} onChange={(e) => setData('name', e.target.value)} />
                    <Error message={errors.name} />
                </div>
                <div>
                    <Label>Ville (correspondance exacte du champ ville au checkout)</Label>
                    <Input value={data.city_match} onChange={(e) => setData('city_match', e.target.value)} />
                    <Error message={errors.city_match} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>{t('checkout.deliveryFee')}</Label>
                        <Input type="number" step="0.01" value={data.delivery_fee} onChange={(e) => setData('delivery_fee', Number(e.target.value))} />
                        <Error message={errors.delivery_fee} />
                    </div>
                    <div>
                        <Label>Commande minimum</Label>
                        <Input type="number" step="0.01" value={data.min_order} onChange={(e) => setData('min_order', Number(e.target.value))} />
                        <Error message={errors.min_order} />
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
