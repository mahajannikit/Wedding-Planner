import { useDispatch, useSelector } from "react-redux";
import {
  selectAuthData,
  selectIsAuthenticated,
  selectUserRole,
  toggleAuthErrorModal,
} from "@src/store/slices/auth.slice";
import { userType } from "@src/lib/constants/auth.constants";
import { useRouter } from "next/router";
import { signOutThunk } from "@src/store/thunk/auth.thunk";

export const useAuth = () => useSelector(selectIsAuthenticated);

export const useAuthenticatedAction = (action) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userRole = useSelector(selectUserRole); // Get the current user's role

  const authenticatedAction = (...params) => {
    if (isAuthenticated && userRole === userType.CUSTOMER) {
      action(...params);
    } else {
      dispatch(toggleAuthErrorModal(true));
    }
  };

  return authenticatedAction;
};
export const useVenderAuthenticatedAction = (action) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const userRole = useSelector(selectUserRole); // Get the current user's role

  const VenderAuthenticatedAction = (...params) => {
    if (isAuthenticated && userRole === userType.VENDOR) {
      action(...params);
    } else {
      dispatch(toggleAuthErrorModal(true));
    }
  };

  return VenderAuthenticatedAction;
};

export const useAuthInitialize = () => {
  const { token, tokenExpiry } = useSelector(selectAuthData);
  const dispatch = useDispatch();
  const router = useRouter();
  const currentTime = Date.now() / 1000;

  const handleLogout = () => {
    router.push("/");
    dispatch(signOutThunk());
  };

  if (token && tokenExpiry && currentTime < tokenExpiry) {
    const timeUntilExpiry = (tokenExpiry - currentTime) * 1000;
    setTimeout(handleLogout, timeUntilExpiry);
  } else if (token) {
    handleLogout();
  }
};
