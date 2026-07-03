'use client';

import { useAuthContext } from '@/context/AuthContext';

/**
 * Custom hook to access authentication context.
 */
export function useAuth() {
  return useAuthContext();
}

export default useAuth;
