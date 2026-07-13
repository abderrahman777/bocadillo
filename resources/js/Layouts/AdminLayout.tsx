import FlashMessages from '@/Components/FlashMessages';
import LocaleSync from '@/Components/LocaleSync';
import { PageProps } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { PropsWithChildren, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface NavItem {
    href: string;
    icon: string;
    label: string;
    adminOnly?: boolean;
}

export default function AdminLayout({ children }: PropsWithChildren) {
    const { t } = useTranslation();
    const { auth, locale } = usePage<PageProps>().props;
    const isAdmin = auth.user?.role === 'admin';
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const items: NavItem[] = [
        { href: route('admin.dashboard'), icon: 'dashboard', label: t('admin.dashboard') },
        { href: route('admin.categories.index'), icon: 'category', label: t('admin.categories') },
        { href: route('admin.products.index'), icon: 'lunch_dining', label: t('admin.products') },
        { href: route('admin.formules.index'), icon: 'ramen_dining', label: t('admin.formules') },
        { href: route('admin.orders.index'), icon: 'receipt_long', label: t('admin.orders') },
        { href: route('admin.agences.index'), icon: 'storefront', label: t('admin.agences'), adminOnly: true },
        { href: route('admin.delivery-zones.index'), icon: 'local_shipping', label: t('admin.deliveryZones'), adminOnly: true },
        { href: route('admin.discounts.index'), icon: 'sell', label: t('admin.discounts'), adminOnly: true },
        { href: route('admin.customers.index'), icon: 'group', label: t('admin.customers'), adminOnly: true },
        { href: route('admin.settings.edit'), icon: 'settings', label: t('admin.settings'), adminOnly: true },
    ];

    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

    return (
        <div className="flex min-h-screen bg-cream font-sans text-cocoa" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <LocaleSync />
            <FlashMessages />

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 start-0 z-40 w-64 transform bg-cocoa text-white transition-transform md:static md:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'
                }`}
            >
                <div className="flex h-20 items-center gap-2 px-6 font-display text-lg font-extrabold">
                    <span className="material-symbols-outlined text-gold">restaurant_menu</span>
                    Maison Bocadillo
                </div>
                <nav className="flex flex-col gap-1 px-3">
                    {items
                        .filter((i) => !i.adminOnly || isAdmin)
                        .map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                                    currentPath === new URL(item.href, window.location.origin).pathname
                                        ? 'bg-gold text-cocoa'
                                        : 'text-white/85 hover:bg-white/10'
                                }`}
                            >
                                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                {item.label}
                            </Link>
                        ))}
                </nav>
                <div className="absolute bottom-0 w-full border-t border-white/10 p-3">
                    <Link href={route('home')} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10">
                        <span className="material-symbols-outlined text-xl">storefront</span>
                        {t('nav.menu')}
                    </Link>
                    <button
                        onClick={() => router.post(route('logout'))}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-semibold text-white/85 hover:bg-white/10"
                    >
                        <span className="material-symbols-outlined text-xl">logout</span>
                        {t('nav.logout')}
                    </button>
                </div>
            </aside>

            {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setSidebarOpen(false)} />}

            {/* Content */}
            <div className="flex-1 md:ms-64">
                <header className="flex h-16 items-center justify-between border-b border-card-line bg-white px-4 md:px-8">
                    <button className="text-cocoa md:hidden" onClick={() => setSidebarOpen(true)}>
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                    <div className="flex items-center gap-3 ms-auto">
                        <span className="text-sm font-semibold text-cocoa-soft">{auth.user?.name}</span>
                        <span className="rounded-full bg-gold/20 px-2.5 py-1 text-xs font-bold uppercase text-gold-deep">
                            {auth.user?.role}
                        </span>
                    </div>
                </header>
                <main className="p-4 md:p-8">{children}</main>
            </div>
        </div>
    );
}
