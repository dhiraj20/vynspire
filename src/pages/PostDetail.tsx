import React, { useEffect } from "react";
import { Paper, Typography, Box } from "@mui/material";
import { useParams } from "react-router-dom";
import { useAppSelector } from "../store";
import usePosts from "../hooks/usePosts";

const PostDetail = () => {
  const { id } = useParams();
  const { fetchPost } = usePosts();
  const post = useAppSelector((state) => state.posts.post);
  console.log(post);
  useEffect(() => {
    if (id) {
      fetchPost(id);
    }
  }, []);
  if (!post) {
    return <Typography>No post data available.</Typography>;
  }

  const getDate = (value) => {
    const date = new Date(value);

    const formattedDate = `${(date.getMonth() + 1)
      .toString()
      .padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")}/${date
      .getFullYear()
      .toString()
      .slice(-2)}`;
      return formattedDate;
  };

  return (
    <Paper elevation={3} sx={{ p: 4, mx: "auto", mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        {post.title}
      </Typography>
      <p>
        {post.author} | {getDate(post.date)}
      </p>

      <Typography
        variant="subtitle1"
        color="text.secondary"
        gutterBottom
        dangerouslySetInnerHTML={{
          __html: post.summary,
        }}
      ></Typography>
    </Paper>
  );
};

export default PostDetail;
