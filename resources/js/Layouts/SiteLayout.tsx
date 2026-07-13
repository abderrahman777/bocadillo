import FlashMessages from '@/Components/FlashMessages';
import LocaleSync from '@/Components/LocaleSync';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '@/Components/SocialIcons';
import { PageProps } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { useTranslation } from 'react-i18next';

const LOCALES: { code: string; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'AR' },
    { code: 'en', label: 'EN' },
];

export default function SiteLayout({ children }: PropsWithChildren) {
    const { t } = useTranslation();
    const { auth, locale, cartCount, settings } = usePage<PageProps>().props;
    const [menuOpen, setMenuOpen] = useState(false);

    const whatsappHref = `https://wa.me/${(settings.whatsapp ?? '').replace(/[^0-9]/g, '')}`;

    return (
        <div className="min-h-screen bg-cream font-sans text-cocoa">
            <LocaleSync />
            <FlashMessages />

            <header className="sticky top-0 z-50 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWdM4krSdTjJhMhij2bGYMKAT2YYIrMcnvCTsZ2pOwvomzAtZecqOWvBRunU7hltGDrOUqxGL3ZMMhl_oNLVBlpDE8sDALbfq2UMqi5DcLydosYvEfekkC9Qn7Uw5Qn5rkMizcwS2hEKNuHM1VF11YXIJbBsLa78KAL2TyZutn3U9ZV4oU4QhNN0lPtXra0QGjfSbfGWDmAztitNrcVkiIC3eZDMPSAzuL3JN8aXSe3aFCCTZUlfQJqQ=w1920"
                        alt=""
                        className="h-full w-full scale-125 object-cover blur-md"
                    />
                    <div className="absolute inset-0 bg-cocoa/85" />
                </div>

                <div className="relative mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 md:px-8">
                    <Link href={route('home')} className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
                        <span className="material-symbols-outlined text-gold">restaurant_menu</span>
                        <span>
                            Maison <span className="text-gold">Bocadillo</span>
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-6 md:flex">
                        <Link href={route('menu.index')} className="font-display text-sm font-bold uppercase tracking-wide text-white/90 hover:text-gold">
                            {t('nav.menu')}
                        </Link>
                        <Link href={`${route('home')}#faq`} className="font-display text-sm font-bold uppercase tracking-wide text-white/90 hover:text-gold">
                            {t('nav.faq')}
                        </Link>
                        <Link href={`${route('home')}#adresses`} className="font-display text-sm font-bold uppercase tracking-wide text-white/90 hover:text-gold">
                            {t('nav.addresses')}
                        </Link>
                        <Link href={route('order.track')} className="font-display text-sm font-bold uppercase tracking-wide text-white/90 hover:text-gold">
                            {t('nav.trackOrder')}
                        </Link>
                    </nav>

                    <div className="flex items-center gap-3">
                        <div className="hidden items-center gap-1 rounded-full bg-white/10 p-1 sm:flex">
                            {LOCALES.map((l) => (
                                <Link
                                    key={l.code}
                                    href={route('locale.switch', l.code)}
                                    preserveScroll
                                    className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
                                        locale === l.code ? 'bg-gold text-cocoa' : 'text-white/80 hover:text-gold'
                                    }`}
                                >
                                    {l.label}
                                </Link>
                            ))}
                        </div>

                        <Link href={route('cart.index')} className="relative flex h-10 w-10 items-center justify-center rounded-full text-white hover:text-gold">
                            <span className="material-symbols-outlined">shopping_bag</span>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 end-[-2px] flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-cocoa">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {auth.user ? (
                            <UserMenu userName={auth.user.name} isStaff={auth.user.role !== 'customer'} t={t} />
                        ) : (
                            <Link
                                href={route('login')}
                                className="hidden rounded-full bg-gold px-5 py-2.5 font-display text-sm font-bold text-cocoa hover:bg-gold-deep sm:block"
                            >
                                {t('nav.login')}
                            </Link>
                        )}

                        <button className="text-white md:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div className="border-t border-white/10 px-4 py-4 md:hidden">
                        <div className="flex flex-col gap-3">
                            <Link href={route('menu.index')} className="font-display font-bold text-white">{t('nav.menu')}</Link>
                            <Link href={`${route('home')}#faq`} className="font-display font-bold text-white">{t('nav.faq')}</Link>
                            <Link href={`${route('home')}#adresses`} className="font-display font-bold text-white">{t('nav.addresses')}</Link>
                            <Link href={route('order.track')} className="font-display font-bold text-white">{t('nav.trackOrder')}</Link>
                            {!auth.user && (
                                <Link href={route('login')} className="font-display font-bold text-gold">{t('nav.login')}</Link>
                            )}
                            <div className="flex gap-2 pt-2">
                                {LOCALES.map((l) => (
                                    <Link
                                        key={l.code}
                                        href={route('locale.switch', l.code)}
                                        preserveScroll
                                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                                            locale === l.code ? 'bg-gold text-cocoa' : 'bg-white/10 text-white'
                                        }`}
                                    >
                                        {l.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <main>{children}</main>

            <footer className="bg-cream py-16 text-cocoa">
                <div className="mx-auto max-w-6xl px-4 md:px-8">
                    <div className="grid grid-cols-1 gap-10 border-b border-card-line pb-10 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-8">
                        <div>
                            <p className="mb-3 flex items-center gap-2 font-display text-2xl font-extrabold text-cocoa">
                                <span className="material-symbols-outlined text-3xl text-gold-deep">restaurant_menu</span>
                                Maison Bocadillo
                            </p>
                            <p className="mb-5 max-w-xs text-sm leading-relaxed text-cocoa-soft">{t('footer.tagline')}</p>
                            <div className="flex gap-3">
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener"
                                    aria-label="WhatsApp"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-gold transition-colors hover:bg-gold hover:text-cocoa"
                                >
                                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                                </a>
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener"
                                    aria-label="Instagram"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-gold transition-colors hover:bg-gold hover:text-cocoa"
                                >
                                    <InstagramIcon className="h-[18px] w-[18px]" />
                                </a>
                                <a
                                    href="#"
                                    target="_blank"
                                    rel="noopener"
                                    aria-label="Facebook"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-gold transition-colors hover:bg-gold hover:text-cocoa"
                                >
                                    <FacebookIcon className="h-[18px] w-[18px]" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <p className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-cocoa">{t('footer.linksTitle')}</p>
                            <div className="flex flex-col gap-3 text-sm text-cocoa-soft">
                                <Link href={route('menu.index')} className="hover:text-gold-deep">{t('nav.menu')}</Link>
                                <Link href={`${route('home')}#faq`} className="hover:text-gold-deep">{t('nav.faq')}</Link>
                                <Link href={`${route('home')}#adresses`} className="hover:text-gold-deep">{t('nav.addresses')}</Link>
                                <Link href={route('order.track')} className="hover:text-gold-deep">{t('nav.trackOrder')}</Link>
                            </div>
                        </div>

                        <div>
                            <p className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-cocoa">{t('footer.contactTitle')}</p>
                            <div className="flex flex-col gap-3 text-sm text-cocoa-soft">
                                <a href={whatsappHref} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-gold-deep">
                                    <span className="material-symbols-outlined text-lg text-gold-deep">chat</span>
                                    {settings.whatsapp}
                                </a>
                            </div>
                        </div>

                        <div>
                            <p className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-cocoa">{t('footer.legalTitle')}</p>
                            <div className="flex flex-col gap-3 text-sm text-cocoa-soft">
                                <span>{t('footer.legal')}</span>
                                <span>{t('footer.privacy')}</span>
                            </div>
                        </div>
                    </div>

                    <p className="pt-6 text-center text-xs text-cocoa-soft">
                        © {new Date().getFullYear()} {t('footer.rights')}
                    </p>
                </div>
            </footer>
        </div>
    );
}

function UserMenu({ userName, isStaff, t }: { userName: string; isStaff: boolean; t: (k: string) => string }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setOpen((v) => !v)}
                className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-sm font-semibold text-white hover:text-gold"
            >
                {userName.split(' ')[0]}
                <span className="material-symbols-outlined text-base">expand_more</span>
            </button>
            {open && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                    <div className="absolute end-0 z-50 mt-2 w-52 rounded-xl border border-card-line bg-white py-2 text-cocoa shadow-soft">
                        {isStaff && (
                            <Link href={route('admin.dashboard')} className="block px-4 py-2 text-sm hover:bg-cream">
                                {t('nav.admin')}
                            </Link>
                        )}
                        <Link href={route('account.orders')} className="block px-4 py-2 text-sm hover:bg-cream">
                            {t('nav.myOrders')}
                        </Link>
                        <Link href={route('profile.edit')} className="block px-4 py-2 text-sm hover:bg-cream">
                            {t('nav.profile')}
                        </Link>
                        <button
                            onClick={() => router.post(route('logout'))}
                            className="block w-full px-4 py-2 text-start text-sm hover:bg-cream"
                        >
                            {t('nav.logout')}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
