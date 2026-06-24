import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { Provider } from "react-redux";
import store from "./store/store";

import { setUser } from "./store/userSlice";
import { setCategories } from "./store/categorySlice";

// Restore user
const savedUser = JSON.parse(localStorage.getItem("user"));
if (savedUser) {
  store.dispatch(setUser(savedUser));
}

// Restore categories
const savedCategories = JSON.parse(localStorage.getItem("categories"));
if (savedCategories) {
  store.dispatch(setCategories(savedCategories));
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>
);