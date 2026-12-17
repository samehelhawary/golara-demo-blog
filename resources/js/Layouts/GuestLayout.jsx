import { Link } from '@golara/bridge-react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white px-6 py-12">
            <Link href="/" className="mx-auto flex w-fit items-center gap-3">
                <ApplicationLogo className="h-11 w-11" />
                <span className="text-2xl font-bold tracking-tight text-gray-900">Blog</span>
            </Link>
            <div className="mx-auto mt-8 w-full max-w-md rounded-2xl bg-white p-8 shadow-xl shadow-indigo-100 ring-1 ring-gray-100">
                {children}
            </div>
        </div>
    );
}
