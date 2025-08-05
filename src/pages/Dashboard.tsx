import { useEffect, useState } from "react";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
} from "@mui/material";
import { getPosts, updatePost } from "../store/thunk/post.thunk";
import { useAppDispatch, useAppSelector } from "../store";
import { useNavigate } from "react-router-dom";
import usePosts from "../hooks/usePosts";

export default function Dashboard() {
  // const [posts, setPosts] = useState([]);
  const dispatch = useAppDispatch();
  const posts = useAppSelector((state) => state.posts.posts);
  const navigate = useNavigate();
  const { fetchPosts, deletePost } = usePosts();

  useEffect(() => {
    fetchPosts();
  }, [dispatch]);

  const updateHandler = (id) => {
    navigate(`/update-post/${id}`);
  };

  const deletePostHandler = (id) => {
    deletePost(id);
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Blog Dashboard
      </Typography>

      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 3, sm: 8, md: 12 }}
      >
        {posts?.map((post) => (
          <Grid key={post.id} size={{ xs: 3, sm: 3, md: 4 }}>
            <Card
              sx={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {post.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {post.summary?.substring(0, 100)}...
                </Typography>
                <Box mt={2}>
                  <Typography variant="caption" color="text.secondary">
                    By {post.author} |{" "}
                    {new Date(post.date).toLocaleDateString()}
                  </Typography>
                </Box>
              </CardContent>
              <CardActions sx={{ mt: "auto", p: 2 }}>
                <Button size="small" variant="outlined" type="button">
                  Read More
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => updateHandler(post.id)}
                  type="button"
                >
                  Update
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => deletePostHandler(post.id)}
                  type="button"
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
