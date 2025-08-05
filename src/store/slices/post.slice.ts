import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  posts: [],
  post: {},
  commonLoader: false,
  snackbar: ''
};

const authSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setPosts: (state, action) => ({
      ...state,
      posts: action.payload,
    }),
    setPost: (state, action) => ({
      ...state,
      post: action.payload,
    }),
    setCommonLoader: (state, action) => ({
      ...state,
      commonLoader: action.payload,
    }),
    setSnackBar: (state, action) => ({
      ...state,
      snackbar: action.payload,
    }),
  },
});

export const { setPosts, setPost, setCommonLoader, setSnackBar } = authSlice.actions;

export default authSlice.reducer;
