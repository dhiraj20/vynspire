import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import authReducer from "./slices/auth.slice";
import postsReducer from "./slices/post.slice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer
  },
});

const useAppDispatch = () => useDispatch();
const useAppSelector = useSelector;

export { store, useAppDispatch, useAppSelector };
