import SiteLayout from '@/Layouts/SiteLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit() {
    return (
        <SiteLayout>
            <Head title="Mon profil" />

            <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 md:px-8">
                <h1 className="font-display text-2xl font-extrabold text-cocoa">Mon profil</h1>

                <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                    <UpdateProfileInformationForm />
                </div>

                <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                    <UpdatePasswordForm />
                </div>

                <div className="rounded-2xl border border-card-line bg-white p-6 shadow-card">
                    <DeleteUserForm />
                </div>
            </div>
        </SiteLayout>
    );
}
