import SiteLayout from '@/Layouts/SiteLayout';
import { Agence, CartSummary, PageProps } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

interface Zone {
    id: number;
    name: string;
    city_match: string;
    delivery_fee: number;
    min_order: number;
}

interface SavedAddress {
    id: number;
    label: string;
    city: string;
    street: string;
    phone: string;
    is_default: boolean;
}

interface FormShape {
    fulfillment_type: 'delivery' | 'pickup';
    agence_id: string;
    address: { label: string; city: string; street: string; phone: string };
    save_address: boolean;
    payment_method: 'cod' | 'card';
    discount_code: string;
    notes: string;
    guest_name: string;
    guest_phone: string;
    guest_email: string;
}

export default function CheckoutIndex({
    cart,
    zones,
    agences,
    addresses,
}: {
    cart: CartSummary;
    zones: Zone[];
    agences: Agence[];
    addresses: SavedAddress[];
}) {
    const { t } = useTranslation();
    const { auth } = usePage<PageProps>().props;

    const defaultAddress = addresses.find((a) => a.is_default) ?? addresses[0];

    const { data, setData, post, processing, errors } = useForm<FormShape>({
        fulfillment_type: 'delivery',
        agence_id: agences[0] ? String(agences[0].id) : '',
        address: {
            label: defaultAddress?.label ?? '',
            city: defaultAddress?.city ?? (zones[0]?.city_match ?? ''),
            street: defaultAddress?.street ?? '',
            phone: defaultAddress?.phone ?? auth.user?.phone ?? '',
        },
        save_address: false,
        payment_method: 'cod',
        discount_code: '',
        notes: '',
        guest_name: '',
        guest_phone: '',
        guest_email: '',
    });

    const fieldErrors = errors as Record<string, string>;

    const selectedZone = zones.find((z) => z.city_match === data.address.city);
    const estimatedFee = data.fulfillment_type === 'delivery' ? (selectedZone?.delivery_fee ?? 0) : 0;
    const belowMinimum = data.fulfillment_type === 'delivery' && selectedZone ? cart.subtotal < selectedZone.min_order : false;
    const estimatedTotal = useMemo(() => cart.subtotal + estimatedFee, [cart.subtotal, estimatedFee]);

    const updateAddress = (field: keyof FormShape['address'], value: string) => {
        setData('address', { ...data.address, [field]: value });
    };

    const submit = () => {
        post(route('checkout.store'));
    };

    return (
        <SiteLayout>
            <Head title={t('checkout.title')} />

            <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
                <h1 className="mb-8 font-display text-3xl font-extrabold text-cocoa">{t('checkout.title')}</h1>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    <div className="space-y-6 md:col-span-2">
                        {/* Fulfillment */}
                        <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                            <p className="mb-3 font-display font-bold text-cocoa">{t('checkout.fulfillment')}</p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setData('fulfillment_type', 'delivery')}
                                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold ${
                                        data.fulfillment_type === 'delivery' ? 'border-gold bg-gold/10 text-cocoa' : 'border-card-line text-cocoa-soft'
                                    }`}
                                >
                                    {t('checkout.delivery')}
                                </button>
                                <button
                                    onClick={() => setData('fulfillment_type', 'pickup')}
                                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold ${
                                        data.fulfillment_type === 'pickup' ? 'border-gold bg-gold/10 text-cocoa' : 'border-card-line text-cocoa-soft'
                                    }`}
                                >
                                    {t('checkout.pickup')}
                                </button>
                            </div>
                        </div>

                        {/* Address or Agence */}
                        {data.fulfillment_type === 'delivery' ? (
                            <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                                <p className="mb-3 font-display font-bold text-cocoa">{t('checkout.address')}</p>

                                {addresses.length > 0 && (
                                    <div className="mb-4 flex flex-wrap gap-2">
                                        {addresses.map((a) => (
                                            <button
                                                key={a.id}
                                                onClick={() =>
                                                    setData('address', { label: a.label, city: a.city, street: a.street, phone: a.phone })
                                                }
                                                className={`rounded-full border px-4 py-2 text-xs font-semibold ${
                                                    data.address.street === a.street ? 'border-gold bg-gold/10' : 'border-card-line'
                                                }`}
                                            >
                                                {a.label} — {a.city}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.city')}</label>
                                        <select
                                            value={data.address.city}
                                            onChange={(e) => updateAddress('city', e.target.value)}
                                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                                        >
                                            <option value="">—</option>
                                            {zones.map((z) => (
                                                <option key={z.id} value={z.city_match}>
                                                    {z.name}
                                                </option>
                                            ))}
                                        </select>
                                        {fieldErrors['address.city'] && <p className="mt-1 text-sm text-red-600">{fieldErrors['address.city']}</p>}
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.phone')}</label>
                                        <input
                                            value={data.address.phone}
                                            onChange={(e) => updateAddress('phone', e.target.value)}
                                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                                        />
                                        {fieldErrors['address.phone'] && <p className="mt-1 text-sm text-red-600">{fieldErrors['address.phone']}</p>}
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.street')}</label>
                                        <input
                                            value={data.address.street}
                                            onChange={(e) => updateAddress('street', e.target.value)}
                                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                                        />
                                        {fieldErrors['address.street'] && <p className="mt-1 text-sm text-red-600">{fieldErrors['address.street']}</p>}
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.label')}</label>
                                        <input
                                            value={data.address.label}
                                            onChange={(e) => updateAddress('label', e.target.value)}
                                            placeholder="Domicile"
                                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                                        />
                                    </div>
                                </div>

                                {belowMinimum && selectedZone && (
                                    <p className="mt-3 text-sm text-red-600">
                                        {t('checkout.minOrder', { amount: selectedZone.min_order })}
                                    </p>
                                )}

                                {auth.user && (
                                    <label className="mt-4 flex items-center gap-2 text-sm text-cocoa-soft">
                                        <input
                                            type="checkbox"
                                            checked={data.save_address}
                                            onChange={(e) => setData('save_address', e.target.checked)}
                                            className="rounded border-card-line text-gold focus:ring-gold"
                                        />
                                        {t('checkout.saveAddress')}
                                    </label>
                                )}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                                <p className="mb-3 font-display font-bold text-cocoa">{t('checkout.agence')}</p>
                                <div className="space-y-2">
                                    {agences.map((a) => (
                                        <button
                                            key={a.id}
                                            onClick={() => setData('agence_id', String(a.id))}
                                            className={`block w-full rounded-xl border px-4 py-3 text-start text-sm ${
                                                data.agence_id === String(a.id) ? 'border-gold bg-gold/10' : 'border-card-line'
                                            }`}
                                        >
                                            <span className="font-semibold text-cocoa">{a.name}</span>
                                            <br />
                                            <span className="text-cocoa-soft">{a.address}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Guest contact */}
                        {!auth.user && (
                            <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                                <p className="mb-3 font-display font-bold text-cocoa">{t('checkout.contact')}</p>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.guestName')}</label>
                                        <input
                                            value={data.guest_name}
                                            onChange={(e) => setData('guest_name', e.target.value)}
                                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                                        />
                                        {fieldErrors.guest_name && <p className="mt-1 text-sm text-red-600">{fieldErrors.guest_name}</p>}
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.guestPhone')}</label>
                                        <input
                                            value={data.guest_phone}
                                            onChange={(e) => setData('guest_phone', e.target.value)}
                                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                                        />
                                        {fieldErrors.guest_phone && <p className="mt-1 text-sm text-red-600">{fieldErrors.guest_phone}</p>}
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.guestEmail')}</label>
                                        <input
                                            value={data.guest_email}
                                            onChange={(e) => setData('guest_email', e.target.value)}
                                            className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Payment */}
                        <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                            <p className="mb-3 font-display font-bold text-cocoa">{t('checkout.payment')}</p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setData('payment_method', 'cod')}
                                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold ${
                                        data.payment_method === 'cod' ? 'border-gold bg-gold/10 text-cocoa' : 'border-card-line text-cocoa-soft'
                                    }`}
                                >
                                    {t('checkout.cod')}
                                </button>
                                <button
                                    onClick={() => setData('payment_method', 'card')}
                                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-semibold ${
                                        data.payment_method === 'card' ? 'border-gold bg-gold/10 text-cocoa' : 'border-card-line text-cocoa-soft'
                                    }`}
                                >
                                    {t('checkout.card')}
                                </button>
                            </div>
                        </div>

                        {/* Notes + discount */}
                        <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                            <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.discountCode')}</label>
                            <input
                                value={data.discount_code}
                                onChange={(e) => setData('discount_code', e.target.value)}
                                className="mb-4 w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm uppercase focus:border-gold focus:ring-gold"
                            />
                            <label className="mb-1 block text-sm font-semibold text-cocoa">{t('checkout.notes')}</label>
                            <textarea
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                rows={3}
                                className="w-full rounded-lg border border-card-line px-3.5 py-2.5 text-sm focus:border-gold focus:ring-gold"
                            />
                        </div>

                        {fieldErrors.checkout && <p className="text-sm text-red-600">{fieldErrors.checkout}</p>}
                    </div>

                    {/* Summary */}
                    <div className="md:col-span-1">
                        <div className="sticky top-28 rounded-2xl border border-card-line bg-white p-6 shadow-card">
                            <p className="mb-4 font-display font-bold text-cocoa">{cart.count} article(s)</p>
                            <div className="space-y-2 text-sm text-cocoa-soft">
                                <div className="flex justify-between">
                                    <span>{t('cart.subtotal')}</span>
                                    <span>{cart.subtotal.toFixed(2)} DH</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>{t('checkout.deliveryFee')}</span>
                                    <span>{estimatedFee.toFixed(2)} DH</span>
                                </div>
                            </div>
                            <div className="mt-3 flex justify-between border-t border-card-line pt-3 font-display text-lg font-bold text-cocoa">
                                <span>{t('checkout.total')}</span>
                                <span>{estimatedTotal.toFixed(2)} DH</span>
                            </div>

                            <button
                                onClick={submit}
                                disabled={processing || belowMinimum}
                                className="mt-6 w-full rounded-full bg-gold px-6 py-3.5 font-display text-sm font-bold text-cocoa shadow-glow hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? t('checkout.processing') : t('checkout.placeOrder')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </SiteLayout>
    );
}
