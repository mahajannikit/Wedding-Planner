import { createAsyncThunk } from "@reduxjs/toolkit";
import { userLoginApi, userSignUpApi } from "@src/services/api/auth.service";
import Cookies from "js-cookie";

export const loginThunk = createAsyncThunk(
  "auth/login",
  async ({ email, password, endpoint }, { rejectWithValue }) => {
    try {
      const user = await userLoginApi({ email, password }, endpoint);

      if (!user) {
        throw new Error("Login failed!");
      }
      window.sessionStorage.setItem("authenticated", "true");
      return user;
    } catch (error) {
      return rejectWithValue(error?.message);
    }
  }
);

export const signUpThunk = createAsyncThunk(
  "auth/signup",
  async (
    {
      email,
      firstName,
      lastName,
      number,
      password,
      businessName,
      category,
      subCategory,
      state,
      city,
      endpoint,
    },
    { rejectWithValue }
  ) => {
    try {
      const formData = new FormData();

      if (endpoint === "vendorSignup") {
        formData.append("businessName", businessName);
        formData.append("category", category);
        formData.append("subCategory", JSON.stringify(subCategory));
        formData.append("state", state);
        formData.append("city", city);
      }
      if (endpoint === "userSignup" || endpoint === "adminSignup") {
        formData.append("firstName", firstName);
        formData.append("lastName", lastName);
      }

      formData.append("email", email);
      formData.append("password", password);
      formData.append("phoneNumber", number);
      const user = await userSignUpApi(formData, endpoint);

      if (!user) {
        throw new Error("Signup failed!");
      }
      window.sessionStorage.setItem("authenticated", "true");
      return user;
    } catch (error) {
      return rejectWithValue(error?.message);
    }
  }
);

export const signOutThunk = createAsyncThunk("auth/signOut", async (_, thunkAPI) => {
  try {
    // Perform any necessary asynchronous operations here (e.g., API calls)

    // Clear cookies
    setTimeout(() => {
      Cookies.remove("token");
      Cookies.remove("userId");
      Cookies.remove("vendorCategoryId");
      Cookies.remove("vendorSubCategoryIds");
    }, 3000);

    return true; // You can return any payload if needed
  } catch (error) {
    return thunkAPI.rejectWithValue(error?.response?.data);
  }
});
