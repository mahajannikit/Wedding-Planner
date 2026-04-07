import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { selectUserRole } from "@src/store/slices/auth.slice";
import { userType } from "@src/lib/constants/auth.constants";
import { ROUTES } from "@src/lib/constants/routes";
import { useAuth } from "../hooks/useAuth";

export default function NoAuthGuard({ children }) {
  const router = useRouter();
  const isAuthenticated = useAuth(); // Assuming useAuth hook now also provides userRole
  const userRole = useSelector(selectUserRole);
  const ignore = useRef(false);

  useEffect(() => {
    if (!router.isReady) {
      return;
    }

    if (ignore.current) {
      return;
    }

    ignore.current = true;

    if (isAuthenticated) {
      if (userRole === userType.ADMIN) {
        router.replace(ROUTES.ADMIN.INDEX);
      } else if (userRole === userType.CUSTOMER) {
        router.replace(ROUTES.HOME.INDEX);
      } else if (userRole === userType.VENDOR) {
        router.replace(ROUTES.VENDOR_PANEL.INDEX);
      }
    }
  }, [isAuthenticated, router, userRole]);

  if (isAuthenticated) {
    // Show loading, a blank page, or a restricted access message
    return null;
  }

  // If got here, it means that the user is not authenticated and authorized for this route
  return children;
}
