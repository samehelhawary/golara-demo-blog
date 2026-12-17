import { Head, Link } from '@golara/bridge-react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white text-gray-900">
                <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
                    <Link href="/" className="flex items-center gap-2 text-lg font-bold">
                        <ApplicationLogo className="h-9 w-9" />
                        Blog
                    </Link>
                    <div className="flex items-center gap-2 text-sm font-medium">
                        <Link href="/posts" className="hidden rounded-lg px-3 py-2 text-gray-600 hover:text-gray-900 sm:block">
                            Read
                        </Link>
                        {auth.user ? (
                            <Link href="/dashboard" className="rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-gray-700">
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="rounded-lg px-3 py-2 text-gray-600 hover:text-gray-900">
                                    Log in
                                </Link>
                                <Link href="/register" className="rounded-lg bg-gray-900 px-4 py-2 text-white hover:bg-gray-700">
                                    Start writing
                                </Link>
                            </>
                        )}
                    </div>
                </nav>

                <main className="mx-auto max-w-3xl px-6 pt-20 pb-24 text-center">
                    <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">A blog built with Golara</p>
                    <h1 className="mt-4 text-5xl font-bold tracking-tight text-balance">
                        Write it down. Publish it. Share it.
                    </h1>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
                        A small place for big ideas. Posts are saved instantly and published in the background by a queue worker.
                    </p>
                    <div className="mt-10 flex justify-center gap-3">
                        <Link href="/posts/create" className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-indigo-500">
                            Write a post
                        </Link>
                        <Link href="/posts" className="rounded-lg px-5 py-3 font-semibold text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50">
                            Read the latest
                        </Link>
                    </div>
                    <div className="mt-20 grid gap-6 text-left sm:grid-cols-3">
                        {[
                            ['Typed end to end', 'Queries, templates and props are checked when the app compiles.'],
                            ['Published by a worker', 'Writing returns at once; a queued job publishes the post.'],
                            ['One binary', 'The whole app ships as a single Go executable.'],
                        ].map(([title, text]) => (
                            <div key={title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                                <p className="font-semibold text-gray-900">{title}</p>
                                <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </>
    );
}
