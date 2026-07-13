import SiteLayout from '@/Layouts/SiteLayout';
import { OrderView } from '@/types';
import { Head, router } from '@inertiajs/react';
import { FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';

const STEPS = ['received', 'preparing', 'ready', 'out_for_delivery', 'delivered'];

export default function Track({
    order,
    error,
    query,
}: {
    order: OrderView | null;
    error: string | null;
    query: { code?: string; phone?: string };
}) {
    const { t } = useTranslation();
    const [code, setCode] = useState(query.code ?? '');
    const [phone, setPhone] = useState(query.phone ?? '');

    const submit = (e: FormEvent) => {
        e.preventDefault();
        router.get(route('order.track'), { code, phone });
    };

    const currentStep = order ? STEPS.indexOf(order.status) : -1;

    return (
        <SiteLayout>
            <Head title={t('order.trackTitle')} />

            <div className="mx-auto max-w-xl px-4 py-16 md:px-8">
                <h1 className="mb-8 text-center font-display text-3xl font-extrabold text-cocoa">{t('order.trackTitle')}</h1>

                <form onSubmit={submit} className="mb-8 rounded-2xl border border-card-line bg-white p-6 shadow-card">
                    <div className="mb-4">
                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('order.code')}</label>
                        <input
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm uppercase focus:border-gold focus:ring-gold"
                            placeholder="ABCD1234"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.phone')}</label>
                        <input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                        />
                    </div>
                    <button type="submit" className="w-full rounded-full bg-gold px-6 py-3 font-display text-sm font-bold text-cocoa hover:bg-gold-deep">
                        {t('order.trackCta')}
                    </button>
                </form>

                {error && <p className="mb-6 text-center text-sm text-red-600">{error}</p>}

                {order && (
                    <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                        <div className="mb-6 flex items-center justify-between">
                            <span className="font-display text-lg font-extrabold text-cocoa">{order.code}</span>
                            <span className="font-display font-bold text-gold-deep">{order.total.toFixed(2)} DH</span>
                        </div>

                        {order.status === 'cancelled' ? (
                            <p className="rounded-lg bg-red-50 p-3 text-center text-sm font-semibold text-red-600">
                                {t('order.statuses.cancelled')}
                            </p>
                        ) : (
                            <div className="flex items-center justify-between">
                                {STEPS.map((step, i) => (
                                    <div key={step} className="flex flex-1 flex-col items-center text-center">
                                        <div
                                            className={`mb-2 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                                                i <= currentStep ? 'bg-gold text-cocoa' : 'bg-card-line text-cocoa-soft'
                                            }`}
                                        >
                                            {i + 1}
                                        </div>
                                        <span className="text-[11px] text-cocoa-soft">{t(`order.statuses.${step}`)}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </SiteLayout>
    );
}
