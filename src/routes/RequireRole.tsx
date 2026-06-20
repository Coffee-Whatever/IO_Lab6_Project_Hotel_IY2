import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useStore } from '../services/AppStore';
import type { Role } from '../types';

/** Lightweight demo guard: redirects to the role switcher if the visitor has not
 *  selected the required role. Security is intentionally bypassable per spec. */
export default function RequireRole({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const { prefs } = useStore();
  if (prefs.role !== role) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}
