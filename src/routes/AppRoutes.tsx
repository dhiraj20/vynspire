import { useRoutes } from "react-router-dom";
import Layout from "../components/Layout";
import Register from "../pages/Register";
import Login from "../pages/Login";
import CreatePost from "../pages/CreatePost";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import PostDetail from "../pages/PostDetail";

const AppRoutes = () => {
  const routes = useRoutes([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Dashboard /> },
        { path: "/dashboard", element: <Dashboard /> },
        {
          path: "/create-post",
          element: (
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          ),
        },
        {
          path: "/update-post/:id",
          element: (
            <ProtectedRoute>
              <CreatePost />
            </ProtectedRoute>
          ),
        },
         {
          path: "/post-detail/:id",
          element: (
              <PostDetail />
          ),
        },
      ],
    },
    { path: "/register", element: <Register /> },
    { path: "/login", element: <Login /> },
  ]);

  return routes;
};

export default AppRoutes;
