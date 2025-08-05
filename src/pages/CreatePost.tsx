import SimpleWysiwyg from "react-simple-wysiwyg";
import { TextField, Box, Button } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useAppSelector, useAppDispatch } from "../store";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import usePosts from "../hooks/usePosts";
import { useNavigate } from "react-router-dom";
import { setSnackBar } from "../store/slices/post.slice";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  summary: yup.string().required("Summary is required"),
});

export default function CreatePost() {
  const post = useAppSelector((state) => state.posts.post);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: post?.title,
      summary: post?.summary,
    },
  });
  const { id } = useParams();
  const { fetchPost, updatePost, addPost } = usePosts();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (id) {
      fetchPost(id);
    }
  }, [id]);

  useEffect(() => {
    if (post) {
      reset({
        title: post.title || "",
        summary: post.summary || "",
      });
    }
  }, [post, reset]);

  const createPostHandler = async (data) => {
    const user = JSON.parse(localStorage.getItem("auth_user")!);
    console.log("Post data:", data);
    const payload = {
      title: data.title,
      summary: data.summary,
      date: new Date().toISOString(),
      author: user?.first_name || "Anonymous",
    };

    if (id) {
      const res = await updatePost(id, payload);
      if (res) {
        dispatch(setSnackBar("Post created successfully!"));
        navigate("/");
      }
    } else {
      const res = await addPost(payload);
      if (res) {
        dispatch(setSnackBar("Post created successfully!"));
        navigate("/");
      }
    }
  };

  return (
    <>
      <h2 className="text-center text-2xl font-semibold">Create Post</h2>
      <div className="w-full h-full m-auto border border-gray-50 p-6 rounded-lg shadow-lg">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(createPostHandler)();
          }}
        >
          <TextField
            id="title"
            label="Enter your post title"
            multiline
            rows={3}
            variant="standard"
            {...register("title")}
            sx={{ width: "100%" }}
            InputLabelProps={{ shrink: true }}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title?.message}</p>
          )}

          <Box sx={{ mt: 4 }}>
            <Controller
              name="summary"
              control={control}
              render={({ field }) => (
                <SimpleWysiwyg
                  value={field.value}
                  onChange={(v) => field.onChange(v.target.value)}
                />
              )}
            />
            {errors.summary && (
              <p className="text-red-500 text-sm mt-1">
                {errors.summary?.message}
              </p>
            )}
          </Box>
          <Box sx={{ mt: 4, textAlign: "right" }}>
            <Button variant="contained" type="submit">
              {id ? "Update Post" : "Create post"}
            </Button>
          </Box>
        </form>
      </div>
    </>
  );
}
