import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginMutation } from "@/redux/slice/api/auth/authApi"; // adjust path
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import logo from "@/assets/icons/Screenshot 2025-09-23 155414.png"; // replace with your actual logo path
import { useDispatch } from "react-redux";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import toast from "react-hot-toast";

// ✅ Zod schema for validation
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// ✅ Infer Type from schema
type LoginFormValues = z.infer<typeof loginSchema>;

const AdminLogin = () => {
  const dispatch = useDispatch();
  const [login, { isLoading, error }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  // ✅ Submit handler
  const onSubmit = async (data: LoginFormValues) => {
    try {
      const response = await login({
        email: data.email,
        password: data.password,
      }).unwrap();
      console.log(response);
      if (response.user.role === "Admin") {
        localStorage.setItem("role", response.user.role); // Store role
        localStorage.setItem("access_token", response.token); // Store token
        dispatch(setIsAuthenticated(true)); // Update auth state
        toast.success(response.message); // Success message
      } else {
        toast.error("Invalid User!"); // Invalid role
        dispatch(setIsAuthenticated(false));
      }
    } catch (err) {
      console.error("❌ Login failed:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="flex flex-col items-center pt-6">
          <img
            src={logo}
            alt="Logo"
            className="w-20 h-20 mb-4 rounded-lg shadow"
          />
          <CardTitle className="text-2xl font-bold text-center">
            Admin Login
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4 px-6 pb-6">
          {error && (
            <p className="text-sm text-red-500 text-center">
              Invalid email or password
            </p>
          )}

          {/* ✅ Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Email */}
            <div>
              <Input
                type="email"
                placeholder="Email"
                {...register("email")}
                className="w-full"
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <Input
                type="password"
                placeholder="Password"
                {...register("password")}
                className="w-full"
              />
              {errors.password && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-800 hover:bg-blue-700 mt-2"
            >
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLogin;
