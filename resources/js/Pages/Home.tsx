import AgencesMap from '@/Components/AgencesMap';
import FaqAccordion from '@/Components/FaqAccordion';
import MenuCard from '@/Components/MenuCard';
import { WhatsAppIcon } from '@/Components/SocialIcons';
import WaveDivider from '@/Components/WaveDivider';
import SiteLayout from '@/Layouts/SiteLayout';
import { Agence, MenuItem, PageProps } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

// Illustrative Morocco city photos for the agences cards (swap for real branch photos when available).
const AGENCE_IMAGES = [
    'https://images.unsplash.com/photo-1489493887464-892be6d1daae?w=800&q=80',
    'https://images.unsplash.com/photo-1553603227-2358aabe821e?w=800&q=80',
    'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80',
];

export default function Home({ featured, agences }: { featured: MenuItem[]; agences: Agence[] }) {
    const { t } = useTranslation();
    const { settings } = usePage<PageProps>().props;
    const whatsappHref = `https://wa.me/${(settings.whatsapp ?? '').replace(/[^0-9]/g, '')}`;

    return (
        <SiteLayout>
            <Head title="Maison Bocadillo — Le vrai bocadillo marocain" />

            {/* Hero */}
            <section className="relative overflow-hidden bg-cocoa text-white">
                <div className="absolute inset-y-0 end-0 z-0 w-full md:w-[58%]">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        poster="/media/hero-bocadillo-1.png"
                        className="h-full w-full object-cover object-center"
                    >
                        <source src="/media/hero-bocadillo.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-r from-cocoa via-cocoa/85 to-transparent md:via-cocoa/40" />
                </div>

                <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-32 md:px-8 md:pb-32 md:pt-40">
                    <div className="md:w-[55%] lg:w-1/2">
                        <h1 className="mb-6 font-display text-5xl font-extrabold uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
                            <span className="text-white">{t('hero.title1')}</span>
                            <br />
                            <span className="text-gold">{t('hero.title2')}</span>
                        </h1>
                        <p className="mb-5 max-w-md text-lg font-medium text-white/95 md:text-xl">{t('hero.tagline')}</p>
                        <div className="mb-9 flex items-center gap-2 font-display text-sm font-bold text-gold md:text-base">
                            <span className="material-symbols-outlined ms-fill text-xl">location_on</span>
                            <span>{t('hero.locationLine')}</span>
                        </div>
                        <div className="flex flex-col gap-4 sm:flex-row">
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener"
                                className="flex items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-4 font-display text-sm font-bold text-cocoa shadow-glow transition-colors hover:bg-gold-deep md:text-base"
                            >
                                <WhatsAppIcon className="h-5 w-5" />
                                {t('hero.ctaWhatsapp')}
                            </a>
                            <Link
                                href={route('menu.index')}
                                className="flex items-center justify-center rounded-full border-2 border-gold bg-transparent px-7 py-4 font-display text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-cocoa md:text-base"
                            >
                                {t('hero.ctaMenu')}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Floating stats */}
            <section className="relative z-20 -mt-12">
                <div className="mx-auto max-w-6xl px-4 md:px-8">
                    <div className="mx-auto grid max-w-4xl grid-cols-1 divide-y divide-stats-line overflow-hidden rounded-2xl bg-white shadow-soft sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                        <div className="flex items-center justify-center gap-4 px-6 py-6">
                            <span className="material-symbols-outlined text-5xl text-gold">storefront</span>
                            <div>
                                <p className="font-display text-3xl font-extrabold leading-none text-cocoa">3+</p>
                                <p className="mt-1 font-display text-sm font-semibold text-cocoa">{t('stats.agences')}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-4 px-6 py-6">
                            <span className="material-symbols-outlined ms-fill text-5xl text-gold">star</span>
                            <div>
                                <p className="font-display text-3xl font-extrabold leading-none text-cocoa">4.8</p>
                                <p className="mt-1 font-display text-sm font-semibold text-cocoa">{t('stats.google')}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-4 px-6 py-6">
                            <span className="material-symbols-outlined text-5xl text-gold">moped</span>
                            <div>
                                <p className="font-display text-sm font-semibold leading-none text-cocoa">{t('stats.delivery')}</p>
                                <p className="mt-1 font-display text-3xl font-extrabold text-cocoa">{t('stats.deliveryTime')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured specialties */}
            <section className="relative overflow-hidden bg-cream pb-16 pt-14 md:pb-20" id="menu">
                <div className="mx-auto max-w-6xl px-4 md:px-8">
                    <div className="mb-10 flex items-center justify-center gap-3">
                        <span className="material-symbols-outlined text-2xl text-gold">flare</span>
                        <h2 className="font-display text-3xl font-extrabold text-cocoa md:text-4xl">{t('home.specialties')}</h2>
                        <span className="material-symbols-outlined text-2xl text-gold">flare</span>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {featured.map((item) => (
                            <MenuCard key={`${item.type}-${item.id}`} item={item} />
                        ))}
                    </div>

                    <div className="mt-10 text-center">
                        <Link
                            href={route('menu.index')}
                            className="inline-flex items-center gap-2 rounded-full border-2 border-gold px-7 py-3 font-display text-sm font-bold text-gold-deep hover:bg-gold hover:text-cocoa"
                        >
                            {t('hero.ctaMenu')}
                        </Link>
                    </div>
                </div>
                <WaveDivider color="#ffffff" />
            </section>

            {/* Reviews */}
            <section className="relative overflow-hidden bg-white py-20">
                <div className="mx-auto max-w-6xl px-4 md:px-8">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <span className="mb-4 inline-block rounded-full bg-gold/15 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                            {t('reviews.badge')}
                        </span>
                        <h2 className="font-display text-3xl font-extrabold tracking-tight text-cocoa md:text-4xl">
                            {t('reviews.titleLine1')} <span className="text-gold-deep">{t('reviews.titleLine2')}</span>
                        </h2>
                        <div className="mt-5 flex items-center justify-center gap-3">
                            <div className="flex gap-0.5">
                                {[0, 1, 2, 3].map((i) => (
                                    <span key={i} className="material-symbols-outlined ms-fill text-xl text-gold">
                                        star
                                    </span>
                                ))}
                                <span className="material-symbols-outlined ms-fill text-xl text-gold">star_half</span>
                            </div>
                            <span className="text-sm font-semibold text-cocoa-soft">
                                <b className="text-cocoa">4.8/5</b> {t('reviews.ratingText', { count: 500 })}
                            </span>
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {[
                            { key: 't1', avatar: 'https://i.pravatar.cc/64?img=12' },
                            { key: 't2', avatar: 'https://i.pravatar.cc/64?img=33' },
                            { key: 't3', avatar: 'https://i.pravatar.cc/64?img=51' },
                        ].map((review) => (
                            <div
                                key={review.key}
                                className="flex flex-col rounded-2xl border border-card-line bg-card p-7 shadow-card transition-shadow hover:shadow-soft"
                            >
                                <div className="mb-4 flex gap-0.5">
                                    {[0, 1, 2, 3, 4].map((i) => (
                                        <span key={i} className="material-symbols-outlined ms-fill text-lg text-gold">
                                            star
                                        </span>
                                    ))}
                                </div>
                                <p className="flex-1 text-[15px] leading-relaxed text-cocoa-soft">
                                    &ldquo;{t(`reviews.${review.key}.quote`)}&rdquo;
                                </p>
                                <div className="mt-6 flex items-center gap-3 border-t border-card-line pt-5">
                                    <img
                                        src={review.avatar}
                                        alt=""
                                        className="h-11 w-11 rounded-full border-2 border-gold/30 object-cover"
                                    />
                                    <div className="flex-1">
                                        <p className="font-display text-sm font-bold text-cocoa">{t(`reviews.${review.key}.name`)}</p>
                                        <p className="text-xs text-cocoa-soft">🇲🇦 {t(`reviews.${review.key}.city`)}</p>
                                    </div>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-3 py-1.5 text-xs font-bold text-gold-deep">
                                        <span className="material-symbols-outlined text-sm">restaurant</span>
                                        <span className="sr-only">{t('reviews.favoriteLabel')}: </span>
                                        {t(`reviews.${review.key}.favorite`)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <WaveDivider color="#FAF1DF" />
            </section>

            {/* FAQ */}
            <section className="relative overflow-hidden bg-cream py-20" id="faq">
                <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-[1fr_1.5fr] md:gap-16 md:px-8">
                    {/* Left: header + WhatsApp CTA */}
                    <div className="self-start md:sticky md:top-32">
                        <p className="mb-4 font-display text-sm font-bold uppercase tracking-[0.25em] text-gold-deep">{t('faq.badge')}</p>
                        <h2 className="mb-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-cocoa md:text-5xl">
                            {t('faq.titleLine1')}
                            <br />
                            {t('faq.titleLine2')}
                        </h2>
                        <p className="mb-8 text-base leading-relaxed text-cocoa-soft">{t('faq.subtitle')}</p>

                        <div className="rounded-2xl border border-card-line bg-white p-6">
                            <h3 className="mb-2 font-display text-lg font-bold text-cocoa">{t('faq.ctaTitle')}</h3>
                            <p className="mb-5 text-sm leading-relaxed text-cocoa-soft">{t('faq.ctaText')}</p>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener"
                                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-display text-sm font-bold text-cocoa transition-colors hover:bg-gold-deep"
                            >
                                <WhatsAppIcon className="h-[18px] w-[18px]" />
                                {t('faq.ctaButton')}
                            </a>
                        </div>
                    </div>

                    {/* Right: Q&A accordion */}
                    <FaqAccordion
                        items={[
                            { question: t('faq.q1'), answer: t('faq.a1') },
                            { question: t('faq.q2'), answer: t('faq.a2') },
                            { question: t('faq.q3'), answer: t('faq.a3') },
                            { question: t('faq.q4'), answer: t('faq.a4') },
                        ]}
                    />
                </div>
                <WaveDivider color="#ffffff" />
            </section>

            {/* Agences map */}
            <section className="relative overflow-hidden bg-white pb-16 md:pb-20" id="adresses">
                <div className="mx-auto max-w-2xl px-4 pb-10 pt-16 text-center md:pt-20">
                    <span className="mb-4 inline-block rounded-full bg-gold/15 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-deep">
                        {t('home.agencesBadge')}
                    </span>
                    <h2 className="font-display text-4xl font-extrabold leading-none tracking-tight text-cocoa md:text-5xl">
                        {t('home.agencesTitle')}
                    </h2>
                    <p className="mt-4 text-base text-cocoa-soft">{t('home.agencesSubtitle')}</p>
                </div>

                <div className="relative h-[300px] w-full overflow-hidden bg-cream md:h-[420px]">
                    <AgencesMap agences={agences} heightClassName="h-full" />
                </div>

                <div className="mx-auto max-w-6xl px-4 md:px-8">
                    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {agences.map((a, i) => (
                            <div
                                key={a.id}
                                className="group flex flex-col overflow-hidden rounded-2xl border border-card-line bg-card shadow-card transition-shadow hover:shadow-soft"
                            >
                                <div className="relative h-40 w-full shrink-0 overflow-hidden">
                                    <img
                                        src={AGENCE_IMAGES[i % AGENCE_IMAGES.length]}
                                        alt={a.name}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/10 to-transparent" />
                                    <h3 className="absolute inset-x-0 bottom-0 p-4 font-display text-xl font-extrabold text-white">{a.name}</h3>
                                </div>
                                <div className="flex flex-1 flex-col p-6">
                                    <p className="mb-5 flex flex-1 items-start gap-2 text-sm text-cocoa-soft">
                                        <span className="material-symbols-outlined ms-fill shrink-0 text-lg text-gold">location_on</span>
                                        {a.address}
                                    </p>
                                    <a
                                        href={`https://maps.google.com/?q=${a.lat},${a.lng}`}
                                        target="_blank"
                                        rel="noopener"
                                        className="inline-flex items-center gap-1.5 self-start font-display text-sm font-bold text-gold-deep hover:text-cocoa"
                                    >
                                        <span className="material-symbols-outlined text-base">near_me</span>
                                        {t('home.viewOnMap')}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <WaveDivider color="#FAF1DF" />
            </section>
        </SiteLayout>
    );
}
