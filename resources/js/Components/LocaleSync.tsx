import i18n from '@/i18n';
import { PageProps } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

/**
 * Locale is resolved server-side per request (full Inertia reload on switch),
 * so this just keeps i18next + <html lang/dir> in sync with the current page.
 */
export default function LocaleSync() {
    const { locale } = usePage<PageProps>().props;

    useEffect(() => {
        i18n.changeLanguage(locale);
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    }, [locale]);

    return null;
}
