import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { selectUserRole } from "@src/store/slices/auth.slice";
import { useAuth } from "../hooks/useAuth";

export default function AuthGuard({ children, loginRedirectPathName, allowedRoles }) {
  const router = useRouter();
  const isAuthenticated = useAuth(); // Assuming useAuth hook now also provides userRole
  const userRole = useSelector(selectUserRole);
  const ignore = useRef(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    if (ignore.current) {
      return;
    }

    ignore.current = true;

    // Check both authentication status and if the user's role is among the allowed roles for this route
    if (!isAuthenticated || !allowedRoles.includes(userRole)) {
      router
        .replace({
          pathname: loginRedirectPathName,
          query: router.asPath !== "/" ? { continueUrl: router.asPath } : undefined,
        })
        // eslint-disable-next-line no-console
        .catch(console.error);
    } else {
      setChecked(true);
    }
  }, [isAuthenticated, userRole, allowedRoles, loginRedirectPathName, router, router.isReady]);

  if (!checked) {
    // Show loading, a blank page, or a restricted access message
    return null;
  }

  // If got here, it means that the user is authenticated and authorized for this route
  return children;
}
