import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
import { useAppDispatch } from "../store";
import { loginUser } from "../store/thunk/auth.thunk";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const schema = yup.object().shape({
  email: yup
    .string()
    .required("Email is required")
    .email("Enter a valid email"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const { login } = useAuth();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const loginHandler = async (data) => {
    dispatch(loginUser(data)).then((res) => {
      console.log(res?.payload);
      login(res?.payload)
      navigate("/");
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="lg:w-1/3 lg:h-1/2 md:w-1/3 md:h-1/2 sm:w-full sm:h-full m-auto border border-gray-50 p-6 rounded-lg shadow-lg">
        <h2 className="text-center text-2xl font-semibold">Login</h2>
        <Box
          component="form"
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit((data) => loginHandler(data))}
        >
          <TextField
            id="email"
            label="Email"
            variant="standard"
            fullWidth
            sx={{ mt: 3 }}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
          <TextField
            id="password"
            label="Password"
            variant="standard"
            fullWidth
            type="password"
            sx={{ mt: 3 }}
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Button variant="contained" type="submit">
              LOGIN
            </Button>
          </Box>
        </Box>
        <Box>
          <Typography
            variant="subtitle1"
            color="textSecondary"
            align="center"
            sx={{ mt: 3, fontSize: 18 }}
          >
            Don't have an account?{" "}
            <Button
              component={Link}
              to="/register"
              color="primary"
              sx={{ fontWeight: "bold" }}
            >
              Register
            </Button>
          </Typography>
        </Box>
      </div>
    </div>
  );
}
