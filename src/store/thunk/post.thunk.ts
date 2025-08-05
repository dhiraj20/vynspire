import { createAsyncThunk } from "@reduxjs/toolkit";
import { setPosts, setPost } from "../slices/post.slice";

export const getPosts = createAsyncThunk(
  "auth/login",
  async (_request, { dispatch }) => {
    try {
      const response = await fetch("http://localhost:3000/posts");

      if (!response.ok) {
        throw new Error("Registration failed");
      }
      const data = await response.json();
      // If user found, return the first user object
      if (data && data.length > 0) {
        dispatch(setPosts(data));
        return data;
      } else {
        return new Error("Invalid email or password");
      }
    } catch (error) {
      return dispatch(error?.message);
    }
  }
);

export const getPost = createAsyncThunk("getPost", async (id, { dispatch }) => {
  try {
    const response = await fetch(`http://localhost:3000/posts/${id}`);

    if (!response.ok) {
      throw new Error("Registration failed");
    }
    const data = await response.json();
    // If user found, return the first user object
    if (data) {
      dispatch(setPost(data));
      return data;
    } else {
      return new Error("Invalid email or password");
    }
  } catch (error) {
    return dispatch(error?.message);
  }
});

export const createPost = createAsyncThunk(
  "createPost",
  async (_request, { dispatch }) => {
    try {
      const response = await fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(_request),
      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(error?.message || "Unknown error");
    }
  }
);

export const updatePost = createAsyncThunk(
  "updatePost",
  async ({ id, updatedData }, { dispatch }) => {
    try {
      const response = await fetch(`http://localhost:3000/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error("Post update failed");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(error?.message || "Unknown error");
    }
  }
);

export const deletePost = createAsyncThunk(
  "updatePost",
  async ({ id }, { dispatch }) => {
    try {
      const response = await fetch(`http://localhost:3000/posts/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Post update failed");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(error?.message || "Unknown error");
    }
  }
);
