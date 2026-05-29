import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const registerSchema = z
  .object({
    name: z.string().min(1, "Full Name is Required"),

    email: z
      .string()
      .min(1, "Email is Required")
      .email("Enter Valid Email Address"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z.string().min(1, "Confirm Password is Required"),
  })

  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

function Register() {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => setStatus(null), 4000);
    return () => clearTimeout(t);
  }, [status]);
  const form = useForm({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const errors = form.formState.errors;

  // =========================
  // SUBMIT
  // =========================

  const onSubmit = async (data) => {
    try {
      console.log(data);

      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name: data.name,
          email: data.email,
          password: data.password,
        },
        {
          withCredentials: true,
        }
      );

      console.log(response.data);

      setStatus({ type: "success", text: "User Registered Successfully" });

      setTimeout(() => navigate("/login"), 700);
    } catch (error) {
      console.log(error);

      setStatus({
        type: "error",
        text: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-950 text-white flex flex-col items-center justify-center px-4 py-4">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-12 w-[2px] bg-blue-500"></div>

        <div>
          <h1 className="text-3xl font-bold">DevCollab.</h1>

          <p className="text-sm tracking-widest text-gray-400">
            ACCELERATING ENGINEERING VELOCITY
          </p>
        </div>
      </div>

      {status && (
        <div
          className={`w-full max-w-md mb-4 p-3 rounded-lg text-sm border ${
            status.type === "success"
              ? "bg-emerald-700/20 border-emerald-500 text-emerald-200"
              : "bg-red-700/20 border-red-500 text-red-200"
          }`}
        >
          {status.text}
        </div>
      )}

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
      >
        <div className="mb-4">
          <h2 className="text-md font-bold">Create Account</h2>

          <h4 className="text-gray-400 text-sm">
            Enter your details to join the workspace.
          </h4>
        </div>

        {/* NAME */}

        <div className="mb-3">
          <label className="block text-xs tracking-widest text-gray-400 mb-2">
            FULL NAME
          </label>

          <input
            type="text"
            placeholder="John Doe"
            {...form.register("name")}
            className="w-full p-2.5 rounded-lg bg-black/60 border border-white/10 outline-none"
          />

          {errors.name && (
            <p className="text-red-400 text-xs mt-1">
              {errors.name.message}
            </p>
          )}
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
          <label className="block text-xs tracking-widest text-gray-400 mb-2">
            PASSWORD
          </label>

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

        {/* CONFIRM PASSWORD */}

        <div className="mb-3">
          <label className="block text-xs tracking-widest text-gray-400 mb-2">
            CONFIRM PASSWORD
          </label>

          <input
            type="password"
            placeholder="************"
            {...form.register("confirmPassword")}
            className="w-full p-2.5 rounded-lg bg-black/60 border border-white/10 outline-none"
          />

          {errors.confirmPassword && (
            <p className="text-red-400 text-xs mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button className="w-full mt-4 p-2.5 rounded-lg bg-blue-400 font-semibold hover:bg-blue-500 transition text-black">
          Create Account
        </button>

        <div className="text-center mt-6 text-sm text-gray-400">
          Already have an account?

          <Link
            to="/login"
            className="text-white font-semibold ml-1 hover:underline"
          >
            Log in
          </Link>
        </div>
      </form>

      <div className="mt-3 flex justify-between text-xs text-gray-500 w-full max-w-md">
        <span>ALL SYSTEMS OPERATIONAL</span>

        <span>V1.0.4 STABLE</span>

        <span>@ 2026 DEVCOLLAB INC.</span>
      </div>
    </div>
  );
}

export default Register;