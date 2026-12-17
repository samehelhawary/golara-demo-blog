---
name: add-a-bridge-page
description: Write a React page component that a controller renders with bridge.Render, with links and a form. Use when adding or changing a page.
---

# Add a Bridge page

A page is a React component in `resources/js/Pages`. Its path, without the extension, is the name the controller renders: `bridge.Render(c, "Posts/Index", props)` renders `resources/js/Pages/Posts/Index.jsx`, and its props are the component's props.

1. Create the page. Use the layouts in `resources/js/Layouts` and the components in `resources/js/Components`:

   ```jsx
   import { Head, Link, useForm } from '@golara/bridge-react';
   import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
   import InputError from '@/Components/InputError';
   import PrimaryButton from '@/Components/PrimaryButton';
   import TextInput from '@/Components/TextInput';

   export default function Index({ posts }) {
       const form = useForm({ title: '' });

       const submit = (e) => {
           e.preventDefault();
           form.post('/posts', { onSuccess: () => form.reset() });
       };

       return (
           <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Posts</h2>}>
               <Head title="Posts" />
               {posts.map((post) => (
                   <Link key={post.id} href={`/posts/${post.id}`}>{post.title}</Link>
               ))}
               <form onSubmit={submit}>
                   <TextInput value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} />
                   <InputError message={form.errors.title} />
                   <PrimaryButton disabled={form.processing}>Save</PrimaryButton>
               </form>
           </AuthenticatedLayout>
       );
   }
   ```

2. Navigate with `Link`, and submit with `useForm` (`post`, `put`, `patch`, `delete`). They make Bridge visits, so the page changes without a reload. Never call the server with `fetch` for a page action.
3. Validation errors come back in `form.errors`. Error bags (the `errorBag` option) keep two forms on one page apart.
4. Data every page needs (the signed-in user, flash messages) is shared in `app/http/middleware/handle_bridge_requests.go`. Read it in a page with `usePage().props`.
5. `npm run dev` reloads the page as you edit, and `npm run build` builds for production. Test the controller with `AssertBridge("Posts/Index", props)`.

Read more: `golara docs basics/bridge`.
