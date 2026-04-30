import FeatureCard from "../components/ProjectUi/FeatureCard";
import { AirVent, Code, Code2Icon, StarsIcon, User } from "lucide-react";
import LandingPageImg from "../../src/Images/LandingPage.jpg"
import MainFooter from "../components/Footer/Footer";
import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <>
            <div className="min-h-screen bg-[#0f0f0f] flex flex-col justify-start items-center relative">  {/* background */}


                <section className=" fixed top-0  z-50 w-full h-14  bg-transparent flex justify-center backdrop-blur-md border-b border-white/10 ">

                    <nav className="h-full w-full flex justify-between items-center ">

                        <div className="flex gap-8">
                            <div className="text-blue-400 font-semibold text-xl pl-2">DevCollab</div>       {/* logo */}

                            <div className="flex justify-center gap-6">
                                <div className="text-sm text-gray-400 flex justify-center items-center">Features</div>
                                <div className="text-sm text-gray-400 flex justify-center items-center">Community</div>
                            </div>
                        </div>

                        <div className="flex justify-center items-center gap-5 pr-1">
                            <Link to="/login">
                                <button className="h-8 w-22 border border-gray-500 text-white font-semibold flex justify-center items-center rounded-lg hover:bg-gray-500">Sign In</button>
                            </Link>
                             <Link to="/register">
                            <button className="h-8 w-30 bg-blue-400  text-black font-semibold flex justify-center items-center rounded-lg hover:bg-blue-500 hover:text-white">Get Started</button>
                            </Link>
                        </div>
                    </nav>
                </section>

                <section className="h-110 w-250 flex justify-start items-center flex-col text-center mt-30">
                    <div className="text-xs text-gray-300 bg-white/10 border border-white/10  px-7 py-1 rounded-lg mb-6 ">VERSION V1.0.4 STABLE LIVE</div>

                    <div className="text-5xl md:text-7xl font-bold text-amber-50 leading-tight max-w-5xl"><span className="">Accelerating <br />
                        Engineering </span><span className="text-blue-400">Velocity</span>
                    </div>

                    <p className=" text-gray-400 max-w-2xl mt-6 text-base">The singular, living terminal for modern development teams, Connect,
                        atmospheric precielon and real-time
                        code, and deploy with atmospheric precision and real-time <br />
                        synchronization.

                    </p>

                    <div className="flex gap-4 mt-8">
                        <Link to="/login">
                            <button className="bg-blue-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-blue-500">
                                Get Started →
                            </button>
                        </Link>

                        <button className="bg-white/10 text-white px-6 py-3 rounded-xl font-semibold border border-white/10 hover:bg-gray-500">
                            View Documentation
                        </button>
                    </div>

                </section>


                <div className="bg-black h-[360px] w-full max-w-[960px] overflow-hidden rounded-2xl mx-auto ">
                    <img
                        className="w-full h-full object-cover"
                        src={LandingPageImg}
                        alt="Landing Page"
                    />
                </div>

                <div className="w-full max-w-7xl mx-auto mt-10 mb-20 flex flex-wrap justify-center gap-6 px-4">
                    <FeatureCard
                        icon={<User size={22} className="text-blue-400" />}
                        title="Real-time Collaboration"
                        description="Experience sub-10ms latency in shared workspaces. Multi-cursor editing that feels as native as your local environment."
                    />

                    <FeatureCard
                        icon={<Code2Icon size={22} className="text-blue-400" />}
                        title="Snippet Management"
                        description="Centralize your team's logic. Search, tag, and deploy reusable blocks of code across projects with absolute ease."
                    />

                    <FeatureCard
                        icon={<StarsIcon size={22} className="text-blue-400" />}
                        title="AI-Powered Insights"
                        description="Predictive performance analytics and automated code review summaries powered by our proprietary kinetic models."
                    />
                </div>

                <section className="w-full max-w-7xl mx-auto py-24 px-4 bg-black">
                    {/* heading */}
                    <div className="text-center mb-12">
                        <h2 className="text-6xl md:text-6xl font-bold text-white">
                            Engineering Harmony
                        </h2>
                        <p className="text-xs tracking-[0.3em] text-gray-500 mt-5 ">
                            DESIGNED FOR THE KINETIC MONOLITH
                        </p>
                    </div>

                    {/* editor card */}
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-3 mx-50">
                        <div className="flex bg-[#0f0f0f] rounded-xl overflow-hidden min-h-[420px]">

                            {/* left sidebar */}
                            <div className="w-64 bg-[#1f1f1f] p-6 border-r border-white/10 hidden md:block">
                                <div className="flex gap-2 mb-8">
                                    <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                </div>

                                <div className="space-y-3 mb-12">
                                    <div className="h-3 w-40 bg-white/10 rounded-full"></div>
                                    <div className="h-3 w-52 bg-white/10 rounded-full"></div>
                                    <div className="h-3 w-32 bg-white/10 rounded-full"></div>
                                </div>

                                <div className="space-y-4 text-xs text-gray-400">
                                    <p>📁 PROJECT_A1</p>
                                    <p className="pl-4 text-blue-300">📄 MAIN.PY</p>
                                    <p className="pl-4">📄 README.MD</p>
                                </div>
                            </div>

                            {/* right editor */}
                            <div className="flex-1 p-6 md:p-8 flex flex-col">

                                {/* top row */}
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                                            👨‍💻
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold text-sm">
                                                Harshdeep Singh
                                            </h3>
                                            <p className="text-blue-400 text-xs">Editing Live</p>
                                        </div>
                                    </div>

                                    <span className="text-[10px] text-blue-200 bg-blue-500/20 border border-blue-400/20 px-3 py-1 rounded-full">
                                        DEPLOYED
                                    </span>
                                </div>

                                {/* code block */}
                                <div className="font-mono text-sm text-gray-400 space-y-5 flex-1">
                                    <p>
                                        <span className="text-blue-400">import</span>{" "}
                                        <span className="text-purple-300">devcollab</span>
                                    </p>

                                    <p className="text-gray-500">
                                        # Initialize workspace with kinetic architecture
                                    </p>

                                    <p>
                                        workspace = devcollab.
                                        <span className="text-blue-400">connect</span>
                                        (<span className="text-orange-300">"monolith-01"</span>)
                                    </p>

                                    <p>
                                        <span className="text-blue-400">def</span>{" "}
                                        <span className="text-cyan-300">accelerate</span>
                                        (velocity):
                                    </p>

                                    <div className="bg-white/5 border-l-2 border-blue-400 py-2 px-5 -mx-5">
                                        <p>
                                            <span className="text-purple-300">return</span>{" "}
                                            workspace.sync(velocity *{" "}
                                            <span className="text-orange-300">1.2</span>)
                                        </p>
                                    </div>

                                    <p>
                                        print(<span className="text-orange-300">"System optimized."</span>)
                                    </p>
                                </div>

                                {/* bottom row */}
                                <div className="border-t border-white/10 pt-5 flex items-center justify-between gap-4">
                                    <div className="flex items-center">
                                        <div className="w-8 h-8 rounded-full bg-blue-500 border border-[#0f0f0f]"></div>
                                        <div className="w-8 h-8 rounded-full bg-slate-500 border border-[#0f0f0f] -ml-3"></div>
                                        <div className="w-8 h-8 rounded-full bg-blue-300 border border-[#0f0f0f] -ml-3 flex items-center justify-center text-xs text-black font-bold">
                                            +5
                                        </div>
                                    </div>

                                    <input
                                        className="w-full max-w-md bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none"
                                        placeholder="Type @ for collaborators..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full bg-[#0f0f0f] px-4 mt-5">
                    <div className="w-full max-w-5xl mx-auto rounded-2xl border border-white/20 bg-black px-6 py-20 text-center ">

                        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                            Ready to join the <br />
                            Engineering Elite?
                        </h2>

                        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto mt-6">
                            Get started with DevCollab today. Secure your workspace in the
                            next generation of developer orchestration.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mt-10">
                            <button className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:bg-gray-200">
                                Join the Community
                            </button>

                            <button className="bg-blue-500/30 text-blue-200 border border-blue-400/30 px-8 py-4 rounded-xl font-semibold hover:bg-blue-500/40">
                                Request Demo Access
                            </button>
                        </div>

                    </div>

                </section>
                <MainFooter />
            </div>


        </>
    )
}

export default LandingPage;