import MenuCard from '@/Components/MenuCard';
import SiteLayout from '@/Layouts/SiteLayout';
import { MenuItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface Section {
    id: number;
    slug: string;
    name: string;
    items: MenuItem[];
}

export default function MenuIndex({ sections }: { sections: Section[] }) {
    const { t } = useTranslation();
    const [active, setActive] = useState(sections[0]?.slug ?? '');
    const current = sections.find((s) => s.slug === active) ?? sections[0];

    return (
        <SiteLayout>
            <Head title={t('menuPage.title')} />

            <div className="bg-cocoa py-14 text-center text-white">
                <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight md:text-5xl">
                    {t('menuPage.title')}
                </h1>
            </div>

            <div className="sticky top-20 z-30 border-b border-card-line bg-cream/95 backdrop-blur-sm">
                <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-4 md:px-8">
                    {sections.map((s) => (
                        <button
                            key={s.slug}
                            onClick={() => setActive(s.slug)}
                            className={`shrink-0 rounded-full px-5 py-2.5 font-display text-sm font-bold transition-colors ${
                                active === s.slug ? 'bg-gold text-cocoa' : 'bg-white text-cocoa-soft hover:bg-card'
                            }`}
                        >
                            {s.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
                {current && current.items.length > 0 ? (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        {current.items.map((item) => (
                            <MenuCard key={`${item.type}-${item.id}`} item={item} />
                        ))}
                    </div>
                ) : (
                    <p className="py-16 text-center text-cocoa-soft">{t('menuPage.empty')}</p>
                )}
            </div>
        </SiteLayout>
    );
}
