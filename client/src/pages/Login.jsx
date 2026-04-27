import { Link, useNavigate } from "react-router-dom";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is Requried")
    .email("Enter Valid Emial Address"),

  password: z
    .string()
    .min(1, "Password is Requried")
    .min(6, "Password must be atleast 6 characters")
});


function Login() {

  const navigate = useNavigate();
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    }
  });

  const errors = form.formState.errors;

  const onSubmit = (data) => {
    console.log("Valid Form data : ", data);
    navigate("/dashboard")

  };


  return (

    <>
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-black to-slate-950 text-white flex flex-col items-center justify-center px-4 ">
        <div className="flex items-center gap-4 mb-8">

          <div className="h-12 w-[2px] bg-blue-500"></div>

          <div>
            <h1 className="text-3xl font-bold">DevCollab.</h1>
            <p className="text-sm tracking-widest text-gray-400">
              ACCELERATING ENGINEERING VELOCITY
            </p>
          </div>

        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-sm bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="mb-4">
            <h2 className="text-md font-bold ">Welcome Back</h2>
            <h4 className="text-gray-400 text-sm">Enter your Credentials to access the workspace.</h4>
          </div>
          <div className="mb-3">
            <label className="block text-xs tracking-widest text-gray-400 mb-2">
              EMAIL ADDRESS
            </label>
            <input type="email"
              placeholder="name@company.com"
              {...form.register("email")}
              className="w-full p-2.5 rounded-lg bg-black/60 border border-white/10 outline-none" />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
          <div className="mb-3">
            <div className="flex justify-between mb-2">
              <label className="text-xs tracking-widest text-gray-400">PASSWORD</label>
              <span className="text-sm text-blue-400 cursor-pointer">Forgot Password?</span>
            </div>

            <input type="password"
              placeholder="************"
              {...form.register("password")}
              className="w-full p-2.5 rounded-lg bg-black/60 border border-white/10 outline-none" />
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
            )}

          </div>
          <div> <a href="/dashboard"></a>
            <button className="w-full mt-4 p-2.5 rounded-lg bg-blue-400 font-semibold hover:opacity-90 transition text-black"  > Login to Dashboard</button>
          </div>
          <div className="text-center mt-6 text-sm text-gray-400">
            New to the Platfrom?

            <Link to="/register" className="text-white font-semibold ml-1 hover:underline">
              Register for Access
            </Link>
          </div>
        </form>

        <div className="mt-3 flex justify-between text-xs text-gray-500 w-full max-w-md">
          <span>ALL SYSTEMS OPERATIONAL</span>
          <span>V1.0.4 STABLE</span>
          <span>@ 2024 DEVCOLLAB INC.</span>
        </div>
      </div>

    </>
  )
}

export default Login;