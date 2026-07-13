import { Card, Input, Label, PrimaryButton } from '@/Components/Admin/Field';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

interface SettingsData {
    whatsapp_number: string;
    currency: string;
    opening_hours: string;
    tax_percent: string;
    min_order_global: string;
}

export default function SettingsEdit({ settings }: { settings: SettingsData }) {
    const { t } = useTranslation();

    const { data, setData, patch, processing } = useForm({
        whatsapp_number: settings.whatsapp_number ?? '',
        currency: settings.currency ?? 'DH',
        opening_hours: settings.opening_hours ?? '',
        tax_percent: settings.tax_percent ?? '0',
        min_order_global: settings.min_order_global ?? '0',
    });

    const submit = () => {
        patch(route('admin.settings.update'));
    };

    return (
        <AdminLayout>
            <Head title={t('admin.settings')} />

            <h1 className="mb-6 font-display text-2xl font-extrabold text-cocoa">{t('admin.settings')}</h1>

            <Card className="max-w-xl space-y-4">
                <div>
                    <Label>Numéro WhatsApp</Label>
                    <Input value={data.whatsapp_number} onChange={(e) => setData('whatsapp_number', e.target.value)} />
                </div>
                <div>
                    <Label>Devise</Label>
                    <Input value={data.currency} onChange={(e) => setData('currency', e.target.value)} />
                </div>
                <div>
                    <Label>Horaires d'ouverture</Label>
                    <Input value={data.opening_hours} onChange={(e) => setData('opening_hours', e.target.value)} placeholder="10:00 - 23:00" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>TVA (%)</Label>
                        <Input type="number" step="0.01" value={data.tax_percent} onChange={(e) => setData('tax_percent', e.target.value)} />
                    </div>
                    <div>
                        <Label>Commande minimum globale (DH)</Label>
                        <Input type="number" step="0.01" value={data.min_order_global} onChange={(e) => setData('min_order_global', e.target.value)} />
                    </div>
                </div>

                <PrimaryButton onClick={submit} disabled={processing}>
                    {t('common.save')}
                </PrimaryButton>
            </Card>
        </AdminLayout>
    );
}
