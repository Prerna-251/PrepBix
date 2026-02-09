import { redirect } from 'next/navigation';

// This component acts as a guard to ensure that the root path '/'
// doesn't incorrectly get handled by the (main) app layout.
// It redirects to the public landing page at the root.
export default function MainPage() {
  redirect('/');
}
