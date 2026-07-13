import { Card, Error, Input, Label, PrimaryButton, Toggle } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface AgenceData {
    id: number;
    name: Record<string, string>;
    address: Record<string, string>;
    lat: number;
    lng: number;
    phone: string | null;
    is_active: boolean;
}

const emptyLocaleText = { fr: '', ar: '', en: '' };

export default function AgenceForm({ agence }: { agence: AgenceData | null }) {
    const { t } = useTranslation();
    const isEdit = !!agence;

    const { data, setData, post, put, processing, errors } = useForm({
        name: agence?.name ?? { ...emptyLocaleText },
        address: agence?.address ?? { ...emptyLocaleText },
        lat: agence?.lat ?? 33.9716,
        lng: agence?.lng ?? -6.8498,
        phone: agence?.phone ?? '',
        is_active: agence?.is_active ?? true,
    });

    const fieldErrors = errors as Record<string, string>;

    const submit = () => {
        if (isEdit) {
            put(route('admin.agences.update', agence!.id));
        } else {
            post(route('admin.agences.store'));
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? t('common.edit') : t('admin.addAgence')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">
                {isEdit ? t('common.edit') : t('admin.addAgence')}
            </h1>

            <Card className="max-w-2xl space-y-4">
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
                        <Label>{t('admin.descFr').replace('Description', 'Adresse')}</Label>
                        <Input value={data.address.fr} onChange={(e) => setData('address', { ...data.address, fr: e.target.value })} />
                        <Error message={fieldErrors['address.fr']} />
                    </div>
                    <div>
                        <Label>{t('admin.descAr').replace('الوصف', 'العنوان')}</Label>
                        <Input dir="rtl" value={data.address.ar} onChange={(e) => setData('address', { ...data.address, ar: e.target.value })} />
                        <Error message={fieldErrors['address.ar']} />
                    </div>
                    <div>
                        <Label>{t('admin.descEn').replace('Description', 'Address')}</Label>
                        <Input value={data.address.en} onChange={(e) => setData('address', { ...data.address, en: e.target.value })} />
                        <Error message={fieldErrors['address.en']} />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                        <Label>Latitude</Label>
                        <Input type="number" step="0.0001" value={data.lat} onChange={(e) => setData('lat', Number(e.target.value))} />
                        <Error message={fieldErrors.lat} />
                    </div>
                    <div>
                        <Label>Longitude</Label>
                        <Input type="number" step="0.0001" value={data.lng} onChange={(e) => setData('lng', Number(e.target.value))} />
                        <Error message={fieldErrors.lng} />
                    </div>
                    <div>
                        <Label>{t('checkout.phone')}</Label>
                        <Input value={data.phone} onChange={(e) => setData('phone', e.target.value)} />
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
