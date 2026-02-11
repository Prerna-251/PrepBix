'use client';
import { useUser } from '@/firebase';

// The admin email is hardcoded here to match the security rules.
// In a production app, this should be managed via custom claims or a database role system.
const ADMIN_EMAIL = 'prernagayakwad03@gmail.com';

export function useIsAdmin() {
  const { user, isUserLoading } = useUser();

  const isAdmin = !isUserLoading && !!user && user.email === ADMIN_EMAIL;
  const isLoading = isUserLoading;

  return { isAdmin, isLoading };
}
