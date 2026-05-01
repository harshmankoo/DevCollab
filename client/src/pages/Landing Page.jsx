import FeatureCard from "../components/ProjectUi/FeatureCard";
import { AirVent, Code, Code2Icon, StarsIcon, User } from "lucide-react";
import LandingPageImg from "../../src/Images/LandingPage.jpg"
import MainFooter from "../components/Footer/Footer";
import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <>
            <div className="min-h-screen bg-[#0f0f0f] flex flex-col justify-start items-center relative">  {/* background */}


                <section className="fixed top-0 z-50 flex justify-center w-full bg-transparent border-b h-14 backdrop-blur-md border-white/10">

                    <nav className="flex items-center justify-between w-full h-full ">

                        <div className="flex gap-8">
                            <div className="pl-2 text-xl font-semibold text-blue-400">DevCollab</div>       {/* logo */}

                            <div className="flex justify-center gap-6">
                                <div className="flex items-center justify-center text-sm text-gray-400">Features</div>
                                <div className="flex items-center justify-center text-sm text-gray-400">Community</div>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-5 pr-1">
                            <Link to="/login">
                                <button className="flex items-center justify-center h-8 font-semibold text-white border border-gray-500 rounded-lg w-22 hover:bg-gray-500">Sign In</button>
                            </Link>
                             <Link to="/register">
                            <button className="flex items-center justify-center h-8 font-semibold text-black bg-blue-400 rounded-lg w-30 hover:bg-blue-500 hover:text-white">Get Started</button>
                            </Link>
                        </div>
                    </nav>
                </section>

                <section className="flex flex-col items-center justify-start text-center h-110 w-250 mt-30">
                    <div className="py-1 mb-6 text-xs text-gray-300 border rounded-lg bg-white/10 border-white/10 px-7 ">VERSION V1.0.4 STABLE LIVE</div>

                    <div className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl text-amber-50"><span className="">Accelerating <br />
                        Engineering </span><span className="text-blue-400">Velocity</span>
                    </div>

                    <p className="max-w-2xl mt-6 text-base text-gray-400 ">The singular, living terminal for modern development teams, Connect,
                        atmospheric precielon and real-time
                        code, and deploy with atmospheric precision and real-time <br />
                        synchronization.

                    </p>

                    <div className="flex items-center gap-4 mt-8">
                        <Link to="/login">
                            <button className="flex items-center justify-center px-6 py-3 font-semibold text-black bg-blue-400 rounded-xl hover:bg-blue-500">
                                Get Started →
                            </button>
                        </Link>

                        <button className="px-6 py-3 font-semibold text-white border bg-white/10 rounded-xl border-white/10 hover:bg-gray-500">
                            View Documentation
                        </button>
                    </div>

                </section>


                <div className="bg-black h-[360px] w-full max-w-[960px] overflow-hidden rounded-2xl mx-auto ">
                    <img
                        className="object-cover w-full h-full"
                        src={LandingPageImg}
                        alt="Landing Page"
                    />
                </div>

                <div className="flex flex-wrap justify-center w-full gap-6 px-4 mx-auto mt-10 mb-20 max-w-7xl">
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

                <section className="w-full px-4 py-24 mx-auto bg-black max-w-7xl">
                    {/* heading */}
                    <div className="mb-12 text-center">
                        <h2 className="text-6xl font-bold text-white md:text-6xl">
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
                                    <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                                    <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                                    <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                                </div>

                                <div className="mb-12 space-y-3">
                                    <div className="w-40 h-3 rounded-full bg-white/10"></div>
                                    <div className="h-3 rounded-full w-52 bg-white/10"></div>
                                    <div className="w-32 h-3 rounded-full bg-white/10"></div>
                                </div>

                                <div className="space-y-4 text-xs text-gray-400">
                                    <p>📁 PROJECT_A1</p>
                                    <p className="pl-4 text-blue-300">📄 MAIN.PY</p>
                                    <p className="pl-4">📄 README.MD</p>
                                </div>
                            </div>

                            {/* right editor */}
                            <div className="flex flex-col flex-1 p-6 md:p-8">

                                {/* top row */}
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full">
                                            👨‍💻
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-white">
                                                Harshdeep Singh
                                            </h3>
                                            <p className="text-xs text-blue-400">Editing Live</p>
                                        </div>
                                    </div>

                                    <span className="text-[10px] text-blue-200 bg-blue-500/20 border border-blue-400/20 px-3 py-1 rounded-full">
                                        DEPLOYED
                                    </span>
                                </div>

                                {/* code block */}
                                <div className="flex-1 space-y-5 font-mono text-sm text-gray-400">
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

                                    <div className="px-5 py-2 -mx-5 border-l-2 border-blue-400 bg-white/5">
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
                                <div className="flex items-center justify-between gap-4 pt-5 border-t border-white/10">
                                    <div className="flex items-center">
                                        <div className="w-8 h-8 rounded-full bg-blue-500 border border-[#0f0f0f]"></div>
                                        <div className="w-8 h-8 rounded-full bg-slate-500 border border-[#0f0f0f] -ml-3"></div>
                                        <div className="w-8 h-8 rounded-full bg-blue-300 border border-[#0f0f0f] -ml-3 flex items-center justify-center text-xs text-black font-bold">
                                            +5
                                        </div>
                                    </div>

                                    <input
                                        className="w-full max-w-md px-4 py-3 text-sm text-gray-300 border outline-none bg-black/40 border-white/10 rounded-xl"
                                        placeholder="Type @ for collaborators..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full bg-[#0f0f0f] px-4 mt-5">
                    <div className="w-full max-w-5xl px-6 py-20 mx-auto text-center bg-black border rounded-2xl border-white/20 ">

                        <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                            Ready to join the <br />
                            Engineering Elite?
                        </h2>

                        <p className="max-w-2xl mx-auto mt-6 text-sm text-gray-300 md:text-base">
                            Get started with DevCollab today. Secure your workspace in the
                            next generation of developer orchestration.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mt-10">
                            <button className="px-8 py-4 font-semibold text-black bg-white rounded-xl hover:bg-gray-200">
                                Join the Community
                            </button>

                            <button className="px-8 py-4 font-semibold text-blue-200 border bg-blue-500/30 border-blue-400/30 rounded-xl hover:bg-blue-500/40">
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