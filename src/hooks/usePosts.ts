// hooks/usePosts.js
import {
  getPosts,
  createPost,
  updatePost as updateSinglePost,
  getPost,
  deletePost as deleteSinglePost,
} from "../store/thunk/post.thunk";
import { useAppDispatch } from "../store";

export default function usePosts() {
  const dispatch = useAppDispatch();

  const fetchPosts = async () => {
    try {
      return await dispatch(getPosts());
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  const fetchPost = async (id) => {
    try {
      return await dispatch(getPost(id));
    } catch (err) {
      console.error("Error fetching post:", err);
    }
  };

  const addPost = async (newPost) => {
    try {
      return await dispatch(createPost(newPost));
    } catch (err) {
      console.error("Error creating post:", err);
    }
  };

  const updatePost = async (id, updatedData) => {
    try {
      return await dispatch(updateSinglePost({ id, updatedData }));
    } catch (err) {
      console.error("Error updating post:", err);
    }
  };

  const deletePost = async (id) => {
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
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  };

  return {
    fetchPosts,
    addPost,
    updatePost,
    deletePost,
    fetchPost,
  };
}
