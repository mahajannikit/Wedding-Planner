// store/siteDataSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { HYDRATE } from "next-redux-wrapper";

export const siteGlobals = createSlice({
  name: "siteGlobals",
  initialState: {
    vendorCategories: [],
    states: [],
    cities: [],
    tags: [],
    blogCategories: [],
    weddingThemes: [],
    weddingCultures: [],
    trendingBlogs: [],
    trendingTags: [],
    trendingWeddingTales: [],
  },
  reducers: {
    loadSiteGlobal: (state, action) => ({ ...state, ...action.payload }),
  },
  extraReducers: (builder) => {
    builder.addCase(HYDRATE, (state, action) =>
      // Implement a more sophisticated merge strategy here if needed
      // This example performs a simple merge
      ({
        ...state,
        // Example of a conditional merge strategy for each part of the state
        vendorCategories:
          action.payload.siteGlobals.vendorCategories.length > 0
            ? action.payload.siteGlobals.vendorCategories
            : state.vendorCategories,
        states:
          action.payload.siteGlobals.states.length > 0
            ? action.payload.siteGlobals.states
            : state.states,
        cities:
          action.payload.siteGlobals.cities.length > 0
            ? action.payload.siteGlobals.cities
            : state.cities,
        tags:
          action.payload.siteGlobals.tags.length > 0 ? action.payload.siteGlobals.tags : state.tags,
        blogCategories:
          action.payload.siteGlobals.blogCategories.length > 0
            ? action.payload.siteGlobals.blogCategories
            : state.blogCategories,
        weddingThemes:
          action.payload.siteGlobals.weddingThemes.length > 0
            ? action.payload.siteGlobals.weddingThemes
            : state.weddingThemes,
        weddingCultures:
          action.payload.siteGlobals.weddingCultures.length > 0
            ? action.payload.siteGlobals.weddingCultures
            : state.weddingCultures,
        trendingBlogs:
          action.payload.siteGlobals.trendingBlogs.length > 0
            ? action.payload.siteGlobals.trendingBlogs
            : state.trendingBlogs,
        trendingTags:
          action.payload.siteGlobals.trendingTags.length > 0
            ? action.payload.siteGlobals.trendingTags
            : state.trendingTags,
        trendingWeddingTales:
          action.payload.siteGlobals.trendingWeddingTales.length > 0
            ? action.payload.siteGlobals.trendingWeddingTales
            : state.trendingWeddingTales,
      })
    );
  },
});

export const { loadSiteGlobal } = siteGlobals.actions;

export const selectSiteGlobals = (state) => state.siteGlobals;
export const selectVendorCategories = (state) => state.siteGlobals.vendorCategories;
export const selectStates = (state) => state.siteGlobals.states;
export const selectCities = (state) => state.siteGlobals.cities;
export const selectBlogCategories = (state) => state.siteGlobals.blogCategories;
export const selectWeddingThemes = (state) => state.siteGlobals.weddingThemes;
export const selectWeddingCultures = (state) => state.siteGlobals.weddingCultures;
export const selectTags = (state) => state.siteGlobals.tags;
export const selectTrendingBlogs = (state) => state.siteGlobals.trendingBlogs;
export const selectTrendingTags = (state) => state.siteGlobals.trendingTags;
export const selectTrendingWeddingTales = (state) => state.siteGlobals.trendingWeddingTales;

export default siteGlobals.reducer;
