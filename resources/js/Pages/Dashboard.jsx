import { Head, Link, usePage } from '@golara/bridge-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Dashboard() {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            <div className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Welcome, {auth.user.name.split(' ')[0]}</h1>
                <p className="mt-2 text-gray-600">What would you like to do today?</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <Link href="/posts/create" className="group rounded-2xl bg-indigo-600 p-6 text-white shadow-sm hover:bg-indigo-500">
                        <p className="text-lg font-semibold">Write a post</p>
                        <p className="mt-1 text-indigo-100">Share an idea. A worker publishes it in seconds.</p>
                    </Link>
                    <Link href="/posts" className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 hover:ring-indigo-300">
                        <p className="text-lg font-semibold text-gray-900">Read the latest</p>
                        <p className="mt-1 text-gray-600">See what everyone has been writing.</p>
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
