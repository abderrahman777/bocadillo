import SiteLayout from '@/Layouts/SiteLayout';
import { OrderView } from '@/types';
import { router } from '@inertiajs/react';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_KEY ?? '');

export default function CheckoutPay({ order, clientSecret }: { order: OrderView; clientSecret: string }) {
    return (
        <SiteLayout>
            <div className="mx-auto max-w-md px-4 py-16 md:px-8">
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <PayForm order={order} clientSecret={clientSecret} />
                </Elements>
            </div>
        </SiteLayout>
    );
}

function PayForm({ order, clientSecret }: { order: OrderView; clientSecret: string }) {
    const { t } = useTranslation();
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setProcessing(true);
        setError(null);

        const card = elements.getElement(CardElement);
        if (!card) return;

        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: { card },
        });

        if (result.error) {
            setError(result.error.message ?? 'Le paiement a échoué.');
            setProcessing(false);
            return;
        }

        if (result.paymentIntent?.status === 'succeeded') {
            router.post(route('checkout.confirm-card', order.code), {
                payment_intent_id: result.paymentIntent.id,
            });
        }
    };

    return (
        <form onSubmit={submit} className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
            <h1 className="mb-1 font-display text-xl font-extrabold text-cocoa">{t('checkout.payWithCard')}</h1>
            <p className="mb-6 text-sm text-cocoa-soft">
                {t('order.code')}: <span className="font-bold text-cocoa">{order.code}</span> — {order.total.toFixed(2)} DH
            </p>

            <div className="mb-6 rounded-lg border border-card-line px-3.5 py-3">
                <CardElement options={{ style: { base: { fontSize: '15px' } } }} />
            </div>

            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

            <button
                type="submit"
                disabled={!stripe || processing}
                className="w-full rounded-full bg-gold px-6 py-3.5 font-display text-sm font-bold text-cocoa shadow-glow hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-50"
            >
                {processing ? t('checkout.processing') : `${t('checkout.payWithCard')} — ${order.total.toFixed(2)} DH`}
            </button>
        </form>
    );
}
