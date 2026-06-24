import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./userSlice";
import categoryReducer from "./categorySlice";
import noteReducer from "./noteSlice";
import timerReducer from "./timerSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    category: categoryReducer,
    note: noteReducer,
    timer: timerReducer,
  },
});

export default store;