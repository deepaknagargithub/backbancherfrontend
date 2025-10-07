import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginMutation } from "@/redux/slice/api/auth/authApi";
import { useDispatch } from "react-redux";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import toast from "react-hot-toast";
import logo from "@/assets/icons/Screenshot 2025-09-23 155414.png";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

// ✅ Validation Schema
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const AdminLogin = () => {
  const dispatch = useDispatch();
  const [login, { isLoading, error }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // ✅ Initialize form with possible remembered data
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  // ✅ On mount: check localStorage for saved credentials
  useEffect(() => {
    const remembered = localStorage.getItem("rememberedUser");
    if (remembered) {
      const { email, password } = JSON.parse(remembered);
      setValue("email", email);
      setValue("password", password);
      setRememberMe(true);
    }
  }, [setValue]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const response = await login({
        email: data.email,
        password: data.password,
      }).unwrap();

      if (response.user.role === "Admin") {
        localStorage.setItem("role", response.user.role);
        localStorage.setItem("access_token", response.token);

        // ✅ Handle Remember Me
        if (rememberMe) {
          localStorage.setItem(
            "rememberedUser",
            JSON.stringify({
              email: data.email,
              password: data.password,
            })
          );
        } else {
          localStorage.removeItem("rememberedUser");
        }

        dispatch(setIsAuthenticated(true));
        toast.success(response.message);
      } else {
        toast.error("Invalid User!");
        dispatch(setIsAuthenticated(false));
      }
    } catch (err) {
      console.error("❌ Login failed:", err);
      toast.error("Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      {/* Logo */}
      <div className="flex items-center mb-6">
        <img src={logo} alt="Logo" className="w-18 h-18 mr-2" />
      </div>

      {/* Login Card */}
      <div className="bg-[#0A0F3C] w-full max-w-sm rounded-2xl p-8 shadow-lg">
        <h2 className="text-white text-2xl font-semibold text-center mb-6">
          Admin Sign In
        </h2>

        {error && (
          <p className="text-sm text-red-500 text-center mb-3">
            Invalid email or password
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="you@company.com"
              {...register("email")}
              className="w-full px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            />
            {errors.email && (
              <p className="text-xs text-red-400 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password with show toggle */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password")}
              className="w-full px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 text-sm text-gray-500 cursor-pointer select-none"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
            {errors.password && (
              <p className="text-xs text-red-400 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember me */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="remember"
              className="accent-orange-500"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <label htmlFor="remember" className="text-white text-sm">
              Remember me
            </label>
          </div>

          {/* Login button */}
          <Button
            type="submit"
            disabled={isLoading}
            variant={"secondary"}
            className="w-full py-2 rounded-md text-white font-medium transition"
          >
            {isLoading ? "Logging in..." : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
