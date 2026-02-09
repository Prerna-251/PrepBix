// This file is intentionally modified to resolve a build issue.
// The root path '/' is correctly handled by `src/app/page.tsx`.
// This component returns null to prevent routing conflicts.
export default function MainPage() {
  return null;
}
