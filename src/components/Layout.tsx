import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { Outlet } from "react-router-dom";
import {
  Backdrop,
  CircularProgress,
  IconButton,
  Menu,
  MenuItem,
  Snackbar,
  type SnackbarCloseReason,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { useAuth } from "../hooks/useAuth";
import { useAppSelector, useAppDispatch } from "../store";
import { setSnackBar } from "../store/slices/post.slice";

const drawerWidth = 0;

export default function Layout() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const { isAuthenticated } = useAuth();
  const loader = useAppSelector((state) => state.posts.commonLoader);
  const snackbar = useAppSelector((state) => state.posts.snackbar);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const logoutHandler = () => {
    localStorage.clear();
     navigate("/login");
  };

  const createPostHandler = () => {
    navigate("/create-post");
  };

  const loginHandler = () => {
    navigate("/login");
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    dispatch(setSnackBar(""));
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            noWrap
            component="p"
            onClick={() => navigate("/")}
          >
            Blog App
          </Typography>
          <Box>
            <IconButton
              size="large"
              edge="end"
              color="inherit"
              onClick={handleMenuOpen}
            >
              <AccountCircle />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              {isAuthenticated ? (
                [
                  <MenuItem key="create" onClick={createPostHandler}>
                    Create Post
                  </MenuItem>,
                  <MenuItem key="logout" onClick={logoutHandler}>
                    Logout
                  </MenuItem>,
                ]
              ) : (
                <MenuItem onClick={loginHandler}>Login</MenuItem>
              )}
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: "background.default", p: 3 }}
      >
        <Toolbar />
        <Outlet />
      </Box>
      <Backdrop sx={{ color: "#fff", zIndex: 999 }} open={loader}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <Snackbar
        open={!!snackbar}
        onClose={handleClose}
        autoHideDuration={3000}
        message={snackbar}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      />
    </Box>
  );
}
