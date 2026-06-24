import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  note: localStorage.getItem("note") || "",
};

const noteSlice = createSlice({
  name: "note",
  initialState,
  reducers: {
    setNote: (state, action) => {
      state.note = action.payload;
    },
  },
});

export const { setNote } = noteSlice.actions;

export default noteSlice.reducer;