import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hours: 0,
  minutes: 0,
  seconds: 0,
};

const timerSlice = createSlice({
  name: "timer",
  initialState,
  reducers: {
    setTimer: (state, action) => {
      state.hours = action.payload.hours;
      state.minutes = action.payload.minutes;
      state.seconds = action.payload.seconds;
    },
  },
});

export const { setTimer } = timerSlice.actions;

export default timerSlice.reducer;