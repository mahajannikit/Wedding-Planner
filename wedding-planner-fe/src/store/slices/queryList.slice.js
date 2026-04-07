import { createSlice } from "@reduxjs/toolkit";

const initialValues = [];
export const queryList = createSlice({
  name: "queryList",
  initialState: initialValues,
  reducers: {
    updateQueryList: (state, action) => [...state, ...action.payload],
    removeFromQueryList: (state, action) => [...action.payload],
    resetQueryList: () => [],
  },
});

export const { updateQueryList, resetQueryList, removeFromQueryList } = queryList.actions;

export const selectQueryList = (state) => state.queryList;

export default queryList.reducer;
