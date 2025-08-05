import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  posts: [],
  post: {}
};

const authSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action) => ({
      ...state,
      posts: action.payload
    }),
    setPost: (state, action) => ({
      ...state,
      post: action.payload
    })
  }
});

export const { setPosts, setPost } = authSlice.actions;

export default authSlice.reducer;
