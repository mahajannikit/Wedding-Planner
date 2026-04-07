import { ToastContainer } from "react-toastify";
import CssBaseline from "@mui/material/CssBaseline";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { ThemeProvider } from "@emotion/react";
import { FONT_FAMILY, FONT_SIZES, FONT_WEIGHT } from "@src/lib/constants/typography";
import { SPACING } from "@src/lib/constants/spacing";
import { COLORS } from "@src/lib/constants/colors";
import { createTheme } from "@src/theme";

import { useDispatch, useSelector } from "react-redux";
import {
  selectAuthErrorModal,
  selectChangePasswordModal,
  selectIsAuthenticated,
  selectUserRole,
  toggleAuthErrorModal,
  toggleChangePasswordModal,
} from "@src/store/slices/auth.slice";
import DialogBox from "@src/components/Admin/Common/DialogBox/DialogBox";
import { useRouter } from "next/router";
import { ROUTES } from "@src/lib/constants/routes";
import { userType } from "@src/lib/constants/auth.constants";
import queryClient from "@src/services/apiQueryClient";
import { useAuthInitialize } from "@src/hooks/useAuth";
import { QueryClientProvider } from "@tanstack/react-query";

import GlobalCssPriority from "../Mui/GlobalCssPriority";
import PlainCssPriority from "../Mui/PlainCssPriority";
import "react-toastify/dist/ReactToastify.css";
import ChangePasswordModal from "../ChangePasswordModal/ChangePasswordModal";

const theme = createTheme();

const myTheme = {
  ...theme,
  colors: COLORS,
  fontSizes: FONT_SIZES,
  sizes: SPACING,
  fontWeight: FONT_WEIGHT,
  fontFamily: FONT_FAMILY,
};

function AppProviders({ children }) {
  useAuthInitialize();
  const authErrorModal = useSelector(selectAuthErrorModal);
  const changePasswordModal = useSelector(selectChangePasswordModal);
  const userRole = useSelector(selectUserRole);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const router = useRouter();
  const dispatch = useDispatch();

  const handleAuthErrorModalClose = () => {
    dispatch(toggleAuthErrorModal(false));
  };

  const redirectToLogin = async () => {
    dispatch(toggleAuthErrorModal(false));
    router.push(ROUTES.HOME.LOGIN);
  };
  const handleChangePasswordModalClose = () => {
    dispatch(toggleChangePasswordModal(false));
  };

  const restrictedUserRole = userRole === userType.VENDOR || userRole === userType.ADMIN;
  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <MuiThemeProvider theme={myTheme}>
        <ThemeProvider theme={myTheme}>
          <QueryClientProvider client={queryClient}>
            <CssBaseline />
            <GlobalCssPriority>
              <PlainCssPriority>
                <ToastContainer
                  position="top-right"
                  autoClose={3000}
                  hideProgressBar={false}
                  newestOnTop
                  closeOnClick
                  rtl={false}
                  draggable
                  pauseOnHover
                  theme="colored"
                />

                {children}
                <DialogBox
                  title={
                    isAuthenticated
                      ? (restrictedUserRole && "Action Restricted") || ""
                      : "Please Sign In to Continue"
                  }
                  content={
                    isAuthenticated
                      ? (restrictedUserRole &&
                          `As a ${userRole}, certain actions on your account are restricted to maintain the integrity of our platform. This includes making bookings, adding items to wishlists, and posting reviews for your own services.`) ||
                        ""
                      : "Please sign in to continue. Your session may have expired or you need to be logged in to access this feature."
                  }
                  open={authErrorModal}
                  closeBtnLabel="Close"
                  submitBtnLabel="Sign In"
                  handleClose={handleAuthErrorModalClose}
                  submitHandler={redirectToLogin ? null : redirectToLogin}
                />
                <ChangePasswordModal
                  isOpen={changePasswordModal}
                  handleModalClose={handleChangePasswordModalClose}
                />
              </PlainCssPriority>
            </GlobalCssPriority>
          </QueryClientProvider>
        </ThemeProvider>
      </MuiThemeProvider>
    </LocalizationProvider>
  );
}

export default AppProviders;
