import { createWrapper } from "next-redux-wrapper";
import { configureStore } from "@reduxjs/toolkit";

// @ Slices
import authReducer from "./slices/auth.slice";
import siteGlobalsReducer from "./slices/siteGlobals";
import { loadState, saveState } from "./syncLocalStorage";
import vendorsDataReducer from "./slices/vendorsData.slice";
import queryListReducer from "./slices/queryList.slice";

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      siteGlobals: siteGlobalsReducer,
      vendorsData: vendorsDataReducer,
      queryList: queryListReducer,
    },
    preloadedState: loadState(),
  });

  // Set up the store subscription
  store.subscribe(() => {
    // Only save the part of the state you need
    saveState({
      auth: store.getState().auth,
      vendorsData: store.getState().vendorsData,
      siteGlobals: store.getState().siteGlobals,
      queryList: store.getState().queryList,
    });
  });

  return store;
};

export const wrapper = createWrapper(makeStore);
