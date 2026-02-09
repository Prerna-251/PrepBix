import { redirect } from 'next/navigation';

// This page is not meant to be rendered directly.
// It exists to handle the case where a logged-in user navigates to the root URL ('/').
// We redirect them to their dashboard, which is the expected behavior.
// This also resolves a build conflict with the main marketing page at `src/app/page.tsx`.
export default function MainPage() {
  redirect('/dashboard');
}
