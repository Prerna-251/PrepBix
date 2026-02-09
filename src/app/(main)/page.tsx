import { redirect } from 'next/navigation';

// This page conflicts with the public landing page at `src/app/page.tsx`.
// An authenticated user attempting to access the root URL should be directed to their dashboard.
// This server-side redirect resolves the build-time route conflict permanently.
export default function MainPage() {
  redirect('/dashboard');
}
