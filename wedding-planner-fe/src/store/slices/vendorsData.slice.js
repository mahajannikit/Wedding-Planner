// store/siteDataSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { HYDRATE } from "next-redux-wrapper";

const initialData = {
  profileCompletedPercentage: 0,
  questions: [],
  portfolio: {
    allPhotos: [],
    photosByAlbum: {},
    videos: [],
  },
  reviews: {
    data: [],
    totalCount: 0,
    averageRating: 0,
  },
  enquires: [],
};

export const vendorsData = createSlice({
  name: "vendorsData",
  initialState: initialData,
  reducers: {
    loadVendorData: (state, action) => ({ ...state, ...action.payload }),
    resetVendorData: () => ({ ...initialData }),
  },
  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) => ({
      ...state,
      questions:
        action.payload.vendorsData.questions.length > 0
          ? action.payload.vendorsData.questions
          : state.questions,
      portfolio:
        action.payload.vendorsData.portfolio.allPhotos.length > 0
          ? action.payload.vendorsData.portfolio
          : state.portfolio,
      profileCompletedPercentage: action.payload.vendorsData.profileCompletedPercentage
        ? action.payload.vendorsData.profileCompletedPercentage
        : state.profileCompletedPercentage,
      reviews: action.payload.vendorsData.reviews
        ? action.payload.vendorsData.reviews
        : state.reviews,
    }));
  },
});

export const { loadVendorData, resetVendorData } = vendorsData.actions;

export const selectVendorData = (state) => state.vendorsData;
export const selectQuestions = (state) => state.vendorsData.questions;
export const selectPortfolio = (state) => state.vendorsData.portfolio;

export default vendorsData.reducer;
