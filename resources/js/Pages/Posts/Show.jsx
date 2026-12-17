import { Head, Link } from '@golara/bridge-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Avatar from '@/Components/Avatar';
import { fullDate, timeAgo } from '@/time';

export default function Show({ post }) {
    return (
        <AuthenticatedLayout>
            <Head title={post.title} />
            <article className="mx-auto max-w-2xl px-6 py-12">
                <Link href="/posts" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                    ← All posts
                </Link>
                <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 text-balance">{post.title}</h1>
                <div className="mt-6 flex items-center gap-3">
                    <Avatar name={post.user.name} />
                    <div className="text-sm">
                        <p className="font-semibold text-gray-900">{post.user.name}</p>
                        <time className="text-gray-500" dateTime={post.created_at} title={fullDate(post.created_at)}>
                            {timeAgo(post.created_at)}
                        </time>
                    </div>
                </div>
                <div className="mt-10 space-y-6 text-lg leading-8 text-gray-700">
                    {post.body.split('\n\n').map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))}
                </div>
            </article>
        </AuthenticatedLayout>
    );
}
