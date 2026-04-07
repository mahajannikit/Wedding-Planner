/* eslint-disable import/no-cycle */
/* eslint-disable no-param-reassign */
import Cookies from "js-cookie";
import { createSlice } from "@reduxjs/toolkit";
import { parseJwt } from "@src/utils/commonFn";
import { userType } from "@src/lib/constants/auth.constants";
import { loginThunk, signOutThunk, signUpThunk } from "../thunk/auth.thunk";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuthenticated: false,
    isSubscriptionActive: false,
    token: "",
    tokenExpiry: "",
    user: null,
    userRole: null,
    isLoading: false,
    error: null,
    authErrorModal: false,
    changePasswordModal: false,
  },
  reducers: {
    updateUserSubscriptionState: (state, action) => {
      if (state.user) {
        state.user.isSubscriptionActive = action.payload.isSubscriptionActive;
      }
    },
    updateUserState: (state, action) => {
      state.user = action.payload;
    },

    toggleAuthErrorModal: (state, action) => {
      state.authErrorModal = action.payload;
    },
    toggleChangePasswordModal: (state, action) => {
      state.changePasswordModal = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.error = null;
        state.isLoading = false;
        state.isAuthenticated = true;
        const { userData, jwtAccessToken: token } = action.payload;

        const decodedToken = parseJwt(token);
        if (decodedToken) {
          state.tokenExpiry = decodedToken.exp;
        }

        let userRole = "";
        if (userData?.businessName && !userData?.role) {
          userRole = userType.VENDOR;
        } else if (userData?.role === "superAdmin" || userData?.role === "subAdmin") {
          userRole = userType.ADMIN;
        } else {
          userRole = userType.CUSTOMER;
        }
        state.user = userData;
        state.userRole = userRole;
        state.token = token;
        Cookies.set("token", token, { expires: 3 });
        Cookies.set("userId", JSON.stringify(userData?._id), { expires: 3 });
        if (userRole === userType.VENDOR) {
          // userData?.subCategory?.forEach((id, index) => Cookies.set(`vendorSubCategoryId-${index}`, JSON.stringify(id), {
          //   expires: 3,
          // }));
          Cookies.set("vendorSubCategoryIds", JSON.stringify(userData?.subCategory), {
            expires: 3,
          });
          Cookies.set("vendorCategoryId", JSON.stringify(userData?.category), { expires: 3 });
        }
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(signUpThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(signUpThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        const { userData, jwtAccessToken } = action.payload;

        const decodedToken = parseJwt(jwtAccessToken);
        if (decodedToken) {
          state.tokenExpiry = decodedToken.exp;
        }

        let userRole = "";
        if (userData?.businessName && !userData?.isAdmin) {
          userRole = userType.VENDOR;
        } else if (userData?.isAdmin) {
          userRole = userType.ADMIN;
        } else {
          userRole = userType.CUSTOMER;
        }
        state.user = userData;
        state.userRole = userRole;
        state.token = jwtAccessToken;
        Cookies.set("token", jwtAccessToken, { expires: 3 });
        Cookies.set("userId", JSON.stringify(userData?._id), { expires: 3 });
        if (userRole === userType.VENDOR) {
          Cookies.set("vendorSubCategoryIds", JSON.stringify(userData?.subCategory), {
            expires: 3,
          });
          Cookies.set("vendorCategoryId", JSON.stringify(userData?.category), { expires: 3 });
        }
      })
      .addCase(signUpThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(signOutThunk.fulfilled, (state) => {
        state.error = null;
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.userRole = "";
        state.token = null;
        state.tokenExpiry = null;
      });
  },
});

export const {
  updateUserState,
  toggleAuthErrorModal,
  toggleChangePasswordModal,
  updateUserSubscriptionState,
} = authSlice.actions;

export const selectSubscriptionActive = (state) => state.auth?.user?.isSubscriptionActive;
export const selectUserData = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
export const selectAuthData = (state) => state.auth;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUserRole = (state) => state.auth.userRole;
export const selectIsLoading = (state) => state.auth.isLoading;
export const selectAuthErrorModal = (state) => state.auth.authErrorModal;
export const selectChangePasswordModal = (state) => state.auth.changePasswordModal;

export default authSlice.reducer;
