import { createAsyncThunk } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
  "auth/login",
  async (_request, { dispatch }) => {
    try {
      const response = await fetch(
        "http://localhost:3000/users?email=" + _request.email + "&password=" + _request.password
      );

      if (!response.ok) {
        throw new Error("Registration failed");
      }
       const data = await response.json();
      // If user found, return the first user object
      if (data && data.length > 0) {
        return data[0];
      } else {
        return new Error("Invalid email or password");
      }
    } catch (error) {
      return dispatch(error?.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (_request, { dispatch }) => {
    try {
      const response = await fetch("http://localhost:3000/users", {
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
      return dispatch(error?.message);
    }
  }
);
