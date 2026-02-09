
// This file is part of the (main) app layout, which is for authenticated users.
// Its path is technically '/', which conflicts with the public landing page at 'src/app/page.tsx'.
// The logic in 'src/app/page.tsx' and the main layout already handles redirecting users correctly.
// Therefore, an authenticated user should never see this page.
// We provide a minimal, empty component here to resolve the build-time route conflict.
export default function ConflictingMainPage() {
  return null;
}
