import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useAppDispatch } from "../store";
import { registerUser } from "../store/thunk/auth.thunk";
import { useNavigate } from "react-router-dom";

const schema = yup.object().shape({
  first_name: yup.string().required("First name is required"),
  last_name: yup.string().required("last name is required"),
  email: yup
    .string()
    .required("Email is required")
    .email("Enter a valid email"),
  phone_number: yup
    .string()
    .required("Phone number is required")
    .matches(/^\d{10}$/, "Phone number must be exactly 10 digits"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters"),
  confirm_password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const registerUserHandler = async (data) => {
    console.log(data);
    dispatch(registerUser(data)).then((res) => {
      console.log(res);
      navigate("/login");
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="lg:w-1/3 lg:h-1/2 md:w-1/3 md:h-1/2 sm:w-full sm:h-full m-auto border border-gray-50 p-6 rounded-lg shadow-lg">
        <h2 className="text-center text-2xl font-semibold">Register</h2>
        <Box
          component="form"
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit((data) => registerUserHandler(data))}
        >
          <TextField
            id="first_name"
            label="First name"
            variant="standard"
            fullWidth
            sx={{ mt: 3 }}
            {...register("first_name")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.first_name?.message}
            </p>
          )}
          <TextField
            id="last_name"
            label="Last name"
            variant="standard"
            fullWidth
            sx={{ mt: 3 }}
            {...register("last_name")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.last_name?.message}
            </p>
          )}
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
            id="phone_number"
            label="Phone number"
            variant="standard"
            fullWidth
            sx={{ mt: 3 }}
            {...register("phone_number")}
          />
          {errors.phone_number && (
            <p className="text-red-500 text-sm mt-1">
              {errors.phone_number?.message}
            </p>
          )}
          <TextField
            id="password"
            label="Password"
            variant="standard"
            fullWidth
            sx={{ mt: 3 }}
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          )}
          <TextField
            id="confirm_password"
            label="Confirm Password"
            variant="standard"
            fullWidth
            sx={{ mt: 3 }}
            {...register("confirm_password")}
          />
          {errors.confirm_password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.confirm_password?.message}
            </p>
          )}
          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Button variant="contained" type="submit">
              Register
            </Button>
          </Box>
        </Box>
      </div>
    </div>
  );
}
