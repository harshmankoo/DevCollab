import { Link, useNavigate } from "react-router-dom";
import { Code2, Eye, Lock, Mail, ShieldCheck } from "lucide-react";
import landingImage from "../Images/LandingPage.jpg";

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
      <div className="flex h-screen items-center justify-center overflow-hidden bg-[#111111] px-4 py-4 text-white sm:px-6">
        <div className="grid h-[calc(100vh-2rem)] max-h-[680px] w-full max-w-[1120px] overflow-hidden rounded-[26px] border border-white/10 bg-[#111111] shadow-[0_30px_90px_rgba(0,0,0,0.5)] lg:h-[72vh] lg:w-[76vw] lg:min-h-[560px] lg:grid-cols-[1.08fr_0.92fr]">
          <section className="relative hidden overflow-hidden border-r border-white/5 bg-[#111111] lg:flex">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-20 blur-[1px]"
              style={{ backgroundImage: `url(${landingImage})` }}
            ></div>
            <div className="absolute inset-0 bg-[linear-gradient(121deg,#111111_0%,#111111_43%,rgba(26,36,51,0.86)_66%,rgba(59,91,144,0.52)_100%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_82%,rgba(86,129,205,0.25),transparent_28%)]"></div>

            <div className="relative z-10 flex w-full flex-col justify-center px-10 xl:px-14">
             

              <h1 className="text-4xl font-black leading-none tracking-normal text-neutral-100 drop-shadow-[0_6px_0_rgba(0,0,0,0.45)] xl:text-5xl">
                DevCollab
              </h1>
              <p className="mt-5 max-w-xl text-lg font-medium leading-tight text-slate-300 xl:text-xl">
                Accelerating <span className="font-bold text-blue-200">Engineering Velocity</span> for high-performance distributed teams.
              </p>

             
            </div>
          </section>

          <main className="relative flex min-h-0 items-center justify-center bg-[#111111] px-5 py-5 sm:px-7 lg:px-9">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(255,255,255,0.04),transparent_30%)]"></div>

            <div className="relative flex h-full w-full max-w-[400px] flex-col justify-center">
              <div className="mb-5 lg:hidden">
                <div className="mb-3 inline-flex rounded-full border border-blue-200/20 bg-slate-200/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-blue-100">
                  System Online
                </div>
                <h1 className="text-4xl font-black leading-none text-neutral-100">DevCollab</h1>
                <p className="mt-3 text-sm text-slate-300">
                  Accelerating <span className="font-bold text-blue-200">Engineering Velocity</span> for distributed teams.
                </p>
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
                <div className="mb-6">
                  <h2 className="text-2xl font-extrabold tracking-normal text-neutral-100">Welcome back</h2>
                  <h4 className="mt-2 text-base leading-relaxed text-slate-300">Enter your credentials to access your workspace.</h4>
                </div>

                <div className="mb-5">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.17em] text-slate-400">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input type="email"
                      placeholder="name@company.com"
                      {...form.register("email")}
                      className="h-12 w-full rounded-[12px] border border-white/5 bg-[#0c0c0d] pl-11 pr-4 text-sm text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] outline-none transition placeholder:text-slate-600 focus:border-blue-300/40 focus:ring-4 focus:ring-blue-400/10" />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>

                <div className="mb-5">
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-[0.17em] text-slate-400">Password</label>
                    <span className="cursor-pointer text-xs font-semibold text-blue-200 transition hover:text-blue-100">Forgot Password?</span>
                  </div>

                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input type="password"
                      placeholder="************"
                      {...form.register("password")}
                      className="h-12 w-full rounded-[12px] border border-white/5 bg-[#0c0c0d] pl-11 pr-11 text-sm text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)] outline-none transition placeholder:text-slate-600 focus:border-blue-300/40 focus:ring-4 focus:ring-blue-400/10" />
                    <Eye className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.password.message}</p>
                  )}

                </div>

                <div className="mb-5 flex items-center gap-2.5 text-sm text-slate-200">
                  <span className="grid h-4 w-4 place-items-center rounded-[4px] border border-slate-600 bg-transparent"></span>
                  <span>Remember this device for 30 days</span>
                </div>

                <div> <a href="/dashboard"></a>
                  <button className="h-12 w-full rounded-[12px] bg-blue-400 bg-[linear-gradient(135deg,#a8c2ff_0%,#5590ff_100%)] text-base font-bold text-slate-950 shadow-[0_16px_28px_rgba(35,94,190,0.22)] transition hover:brightness-110"  > Login to Dashboard</button>
                </div>

                <div className="my-5 flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/[0.08]"></div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Or Continue With</p>
                  <div className="h-px flex-1 bg-white/[0.08]"></div>
                </div>

               

                <div className="mt-7 text-center text-sm text-slate-300">
                  New to the platform?

                  <Link to="/register" className="ml-2 font-bold text-blue-200 hover:underline">
                    Register for access
                  </Link>
                </div>
              </form>

              <div className="mt-7 text-center text-[9px] uppercase tracking-[0.24em] text-slate-600">
                @ 2024 DevCollab. Engineered for the kinetic monolith.
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}

export default Login;
