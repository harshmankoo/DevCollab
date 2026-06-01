import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is Required")
    .email("Enter Valid Email Address"),

  password: z
    .string()
    .min(1, "Password is Required")
    .min(6, "Password must be at least 6 characters"),
});

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(null), 4000);
    return () => clearTimeout(t);
  }, [status]);

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const errors = form.formState.errors;

  // =========================
  // LOGIN SUBMIT
  // =========================

  const onSubmit = async (data) => {
    try {
      const response = await axiosInstance.post("/auth/login", {
        email: data.email,
        password: data.password,
      });

      // Update global context state
      login(response.data.user, response.data.token);

      setStatus({ type: "success", text: "Login Success" });

      setTimeout(() => navigate("/dashboard"), 700);

    } catch (error) {
      setStatus({
        type: "error",
        text: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-950 text-white flex flex-col items-center justify-center px-4">

        {/* LOGO */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-12 w-[2px] bg-blue-500"></div>

          <div>
            <h1 className="text-3xl font-bold">DevCollab.</h1>

            <p className="text-sm tracking-widest text-gray-400">
              ACCELERATING ENGINEERING VELOCITY
            </p>
          </div>
        </div>

        {/* STATUS */}
        {status && (
          <div
            className={`w-full max-w-sm mb-4 p-3 rounded-lg text-sm border ${status.type === "success"
              ? "bg-emerald-700/20 border-emerald-500 text-emerald-200"
              : "bg-red-700/20 border-red-500 text-red-200"
              }`}
          >
            {status.text}
          </div>
        )}

        {/* FORM */}
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full max-w-sm bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
        >
          <div className="mb-4">
            <h2 className="text-md font-bold">Welcome Back</h2>
            <h4 className="text-gray-400 text-sm">
              Enter your Credentials to access the workspace.
            </h4>
          </div>

          {/* EMAIL */}
          <div className="mb-3">
            <label className="block text-xs tracking-widest text-gray-400 mb-2">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              placeholder="name@company.com"
              {...form.register("email")}
              className="w-full p-2.5 rounded-lg bg-black/60 border border-white/10 outline-none"
            />

            {errors.email && (
              <p className="text-red-400 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <div className="flex justify-between mb-2">
              <label className="text-xs tracking-widest text-gray-400">
                PASSWORD
              </label>

              <span className="text-sm text-blue-400 cursor-pointer">
                Forgot Password?
              </span>
            </div>

            <input
              type="password"
              placeholder="************"
              {...form.register("password")}
              className="w-full p-2.5 rounded-lg bg-black/60 border border-white/10 outline-none"
            />

            {errors.password && (
              <p className="text-red-400 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <button className="w-full mt-4 p-2.5 rounded-lg bg-blue-400 font-semibold hover:opacity-90 transition text-black">
            Login to Dashboard
          </button>

          {/* REGISTER */}
          <div className="text-center mt-6 text-sm text-gray-400">
            New to the Platform?

            <Link
              to="/register"
              className="text-white font-semibold ml-1 hover:underline"
            >
              Register for Access
            </Link>
          </div>
        </form>

        {/* FOOTER */}
        <div className="mt-3 flex justify-between text-xs text-gray-500 w-full max-w-md">
          <span>ALL SYSTEMS OPERATIONAL</span>
          <span>V1.0.4 STABLE</span>
          <span>@ 2026 DEVCOLLAB INC.</span>
        </div>
      </div>
    </>
  );
}

export default Login;