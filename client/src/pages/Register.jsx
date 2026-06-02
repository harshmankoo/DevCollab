import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import LandingPageImg from "../Images/LandingPage.jpg";
import axiosInstance from "../api/axios";
import { useAuth } from "../context/AuthContext";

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
  const { login } = useAuth();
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

      const response = await axiosInstance.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });

      console.log(response.data);

      // Save user to context so ProtectedRoute can evaluate workspaceId
      login(response.data.user, response.data.token);

      setStatus({ type: "success", text: "Account Created Successfully" });

      // New users never have a workspace → go to workspace selection
      setTimeout(() => navigate("/workspace-selection"), 700);
    } catch (error) {
      console.log(error);

      setStatus({
        type: "error",
        text: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#090a0f] text-white grid grid-cols-1 lg:grid-cols-2 relative overflow-hidden font-sans">
      
      {/* Left Column - Form Container */}
      <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-20 w-full min-h-screen relative z-10 max-w-xl mx-auto lg:max-w-none lg:mx-0">
        
        {/* LOGO */}
        <div className="flex items-center gap-3 select-none">
          <div className="h-8 w-[3px] bg-blue-600 rounded-full"></div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            DevCollab<span className="text-blue-600">.</span>
          </h1>
        </div>

        {/* FORM CONTENT */}
        <div className="my-auto py-12 w-full lg:max-w-md">
          <h2 className="text-4xl font-extrabold tracking-tight mb-2 text-white">Create Account</h2>
          <p className="text-slate-500 text-sm mb-8">
            Enter your details to join the workspace.
          </p>

          {/* STATUS */}
          {status && (
            <div
              className={`w-full mb-6 p-4 rounded-xl text-sm border flex items-center gap-3 transition-all duration-300 ${
                status.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                  : "bg-red-500/10 border-red-500/30 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.1)]"
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${status.type === 'success' ? 'bg-emerald-400 animate-ping' : 'bg-red-400 animate-ping'}`}></div>
              <span className="font-medium">{status.text}</span>
            </div>
          )}

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            
            {/* NAME */}
            <div>
              <label className="block text-xs font-bold tracking-wider text-slate-400 mb-2 uppercase">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <User className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  placeholder="John Doe"
                  {...form.register("name")}
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-[#0e1017] border border-white/[0.08] text-white placeholder-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 hover:border-white/[0.18]"
                />
              </div>
              {errors.name && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1.5 font-medium">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-xs font-bold tracking-wider text-slate-400 mb-2 uppercase">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  placeholder="name@company.com"
                  {...form.register("email")}
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-[#0e1017] border border-white/[0.08] text-white placeholder-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 hover:border-white/[0.18]"
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1.5 font-medium">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-xs font-bold tracking-wider text-slate-400 mb-2 uppercase">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  {...form.register("password")}
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-[#0e1017] border border-white/[0.08] text-white placeholder-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 hover:border-white/[0.18]"
                />
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1.5 font-medium">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-xs font-bold tracking-wider text-slate-400 mb-2 uppercase">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  {...form.register("confirmPassword")}
                  className="w-full pl-11 pr-4 py-3 rounded-lg bg-[#0e1017] border border-white/[0.08] text-white placeholder-slate-700 outline-none transition-all duration-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600/50 hover:border-white/[0.18]"
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1.5 font-medium">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* BUTTON */}
            <button className="w-full py-3.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/10 active:scale-[0.98] transition-all duration-200 cursor-pointer mt-4">
              Create Account
            </button>
          </form>
        </div>

        {/* FOOTER */}
        <div className="text-xs text-slate-500 flex justify-between select-none">
          <p>Already have an account? <Link to="/login" className="text-blue-500 hover:text-blue-400 font-semibold transition-colors duration-150 ml-1">Log in</Link></p>
        </div>
      </div>

      {/* Right Column - Geometric Brand Image */}
      <div className="hidden lg:block relative w-full h-full min-h-screen overflow-hidden">
        <img
          src={LandingPageImg}
          alt="DevCollab workspace"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content overlay */}
        <div className="absolute inset-0 flex flex-col justify-center p-24 z-10">
          <div className="max-w-md">
            <h2 className="text-3xl font-extrabold leading-tight text-white mb-6">
              Unified workspace for software engineering modern development teams.
            </h2>
            <span className="text-xs font-bold text-white border-b-[2px] border-white pb-1.5 tracking-widest uppercase cursor-pointer hover:text-slate-200 transition-colors">
              LEARN MORE
            </span>
          </div>
        </div>

        {/* bottom indicators matching the mockup */}
        <div className="absolute bottom-16 right-24 flex items-center gap-8 z-10">
          <div className="flex items-center gap-2 select-none">
            <span className="h-[2px] w-8 bg-white/20 rounded-full"></span>
            <span className="h-[2px] w-8 bg-white rounded-full"></span>
          </div>
          <div className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/40 cursor-pointer transition-all duration-200">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;