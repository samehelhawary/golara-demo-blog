import { Head, Link, usePage } from '@golara/bridge-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Avatar from '@/Components/Avatar';
import { fullDate, timeAgo } from '@/time';

export default function Index({ posts }) {
    const { status } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Posts" />
            <div className="mx-auto max-w-3xl px-6 py-12">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Latest posts</h1>
                        <p className="mt-1 text-gray-600">Fresh writing from the community.</p>
                    </div>
                    <Link href="/posts/create" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2">
                        Write a post
                    </Link>
                </div>

                {status && (
                    <div role="status" className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 ring-1 ring-emerald-200">
                        {status}
                    </div>
                )}

                {posts.length === 0 ? (
                    <div className="mt-10 rounded-2xl border-2 border-dashed border-gray-200 px-6 py-16 text-center">
                        <p className="text-lg font-semibold text-gray-900">No posts yet</p>
                        <p className="mt-1 text-gray-600">Be the first to write something.</p>
                    </div>
                ) : (
                    <ul className="mt-8 space-y-4">
                        {posts.map((post) => (
                            <li key={post.id}>
                                <Link href={`/posts/${post.id}`} className="block rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition duration-150 hover:shadow-md hover:ring-indigo-200 focus-visible:ring-2 focus-visible:ring-indigo-500">
                                    <div className="flex items-start justify-between gap-4">
                                        <h2 className="text-xl font-semibold text-gray-900">{post.title}</h2>
                                        {!post.published_at && (
                                            <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
                                                Publishing…
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-2 line-clamp-2 leading-7 text-gray-600">{post.body}</p>
                                    <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
                                        <Avatar name={post.user.name} size="h-7 w-7 text-xs" />
                                        <span className="font-medium text-gray-700">{post.user.name}</span>
                                        <span aria-hidden="true">·</span>
                                        <time dateTime={post.created_at} title={fullDate(post.created_at)}>
                                            {timeAgo(post.created_at)}
                                        </time>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
