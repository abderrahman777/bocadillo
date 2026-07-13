import LocaleSync from '@/Components/LocaleSync';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-cream pt-6 sm:justify-center sm:pt-0">
            <LocaleSync />
            <Link href="/" className="font-display text-2xl font-extrabold text-cocoa">
                Maison <span className="text-gold-deep">Bocadillo</span>
            </Link>

            <div className="mt-6 w-full overflow-hidden rounded-2xl border border-card-line bg-white px-6 py-8 shadow-card sm:max-w-md">
                {children}
            </div>
        </div>
    );
}
