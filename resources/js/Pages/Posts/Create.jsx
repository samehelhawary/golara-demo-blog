import { Head, Link, useForm } from '@golara/bridge-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Create() {
    const form = useForm({ title: '', body: '' });

    const submit = (e) => {
        e.preventDefault();
        form.post('/posts');
    };

    return (
        <AuthenticatedLayout>
            <Head title="Write a post" />
            <form onSubmit={submit} className="mx-auto max-w-2xl px-6 py-12">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">Write a post</h1>
                <p className="mt-1 text-gray-600">It is saved now and published by a worker a moment later.</p>

                <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                        id="title"
                        value={form.data.title}
                        onChange={(e) => form.setData('title', e.target.value)}
                        maxLength={120}
                        autoFocus
                        placeholder="A title that makes people curious"
                        className="mt-2 block w-full rounded-lg border-gray-300 text-lg font-semibold shadow-sm placeholder:font-normal placeholder:text-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                    />
                    <InputError message={form.errors.title} className="mt-2" />

                    <label htmlFor="body" className="mt-6 block text-sm font-medium text-gray-700">Your story</label>
                    <textarea
                        id="body"
                        value={form.data.body}
                        onChange={(e) => form.setData('body', e.target.value)}
                        rows={8}
                        maxLength={5000}
                        placeholder="Start writing…"
                        className="mt-2 block w-full field-sizing-content min-h-48 rounded-lg border-gray-300 leading-7 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                    <div className="mt-2 flex justify-between text-sm">
                        <InputError message={form.errors.body} />
                        <span className="ms-auto shrink-0 whitespace-nowrap text-gray-400">{form.data.body.length} / 5000</span>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-4">
                    <Link href="/posts" className="text-sm font-medium text-gray-600 hover:text-gray-900">Cancel</Link>
                    <PrimaryButton disabled={form.processing}>
                        {form.processing ? 'Publishing…' : 'Publish'}
                    </PrimaryButton>
                </div>
            </form>
        </AuthenticatedLayout>
    );
}
