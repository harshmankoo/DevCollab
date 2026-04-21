function Login() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-950 text-white flex flex-col items-center justify-center px-4 ">
        <div className="flex items-center gap-4 mb-8">

          <div className="h-12 w-[2px] bg-blue-500"></div>

          <div>
            <h1 className="text-3xl font-bold">DevCollab.</h1>
            <p className="text-sm tracking-widest text-gray-400">
              ACCELERATING ENGINEERING VELOCITY
            </p>
          </div>

        </div>

        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="mb-4">
            <h2 className="text-xl font-bold ">Welcome Back</h2>
            <h4 className="text-gray-400 text-sm">Enter your Credentials to access the workspace.</h4>
          </div>
          <div className="mb-3">
            <label className="text-xs tracking-widest text-gray-400 mb-2">EMAIL ADDRESS</label>
            <input type="email" placeholder="name@company.com" className="w-full p-3 rounded-lg bg-black/60 border border-white/10 outline-none" />
          </div>
          <div className="mb-3">
            <div className="flex justify-between mb-2">
              <label className="text-xs tracking-widest text-gray-400">PASSWORD</label>
              <span className="text-sm text-blue-400 cursor-pointer">Forgot Password?</span>
            </div>

            <input type="password" placeholder="......." className="w-full p-3 rounded-lg bg-black/60 border border-white/10 outline-none" />

          </div>
          <button className="w-full mt-4 p-3 rounded-lg bg-blue-400 font-semibold hover:opacity-90 transition text-black"> Login to Dashboard</button>
          <div className="text-center mt-6 text-sm text-gray-400">
            New to the Platfrom?
            <span className="text-white font-semibold cursor-pointer">    Register for Access </span>
          </div>
        </div>

        <div className="mt-6 flex justify-between text-xs text-gray-500 w-full max-w-md">
          <span>ALL SYSTEMS OPERATIONAL</span>
          <span>V1.0.4 STABLE</span>
          <span>@ 2024 DEVCOLLAB INC.</span>
        </div>
      </div>

    </>
  )
}

export default Login;