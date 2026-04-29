import FeatureCard from "../components/ProjectUi/FeatureCard";
import { AirVent, Code, Code2Icon, StarsIcon, User } from "lucide-react";
import LandingPageImg from "../../public/LandingPage.jpg"

function LandingPage() {
    return (
        <>
            <div className="min-h-screen bg-linear-to-br from-gray-900- via-gray-900 to-slate-800 flex flex-col justify-start items-center relative">  {/* background */}


                <section className="w-full h-13  bg-black flex justify-center relative top-0">

                    <nav className=" w-full flex justify-between items-center ">

                        <div className="flex gap-8">
                            <div className="text-blue-400 font-semibold text-xl pl-2">DevCollab</div>       {/* logo */}

                            <div className="flex justify-center gap-6">
                                <div className="text-sm text-gray-400 flex justify-center items-center">Features</div>
                                <div className="text-sm text-gray-400 flex justify-center items-center">Community</div>
                            </div>
                        </div>

                        <div className="flex justify-center items-center gap-5 pr-1">
                            <button className="h-8 w-22 border border-gray-500 text-white font-semibold flex justify-center items-center rounded-lg hover:bg-gray-500">Sign In</button>
                            <button className="h-8 w-30 bg-blue-400  text-black font-semibold flex justify-center items-center rounded-lg hover:bg-blue-500 hover:text-white">Get Started</button>
                        </div>
                    </nav>
                </section>

                <section className="h-110 w-250 flex justify-start items-center flex-col text-center mt-15">
                    <div className="text-xs text-gray-300 bg-white/10 border border-white/10 px-3 py-1 rounded-full mb-6">Version 2.0 Live</div>

                    <div className="text-5xl md:text-7xl font-bold text-amber-50 leading-tight max-w-5xl"><span className="">Accelerating <br />
                        Engineering </span><span className="text-blue-400">Velocity</span>
                    </div>

                    <p className=" text-gray-400 max-w-2xl mt-6 text-base">The singular, living terminal for modern development teams, Connect,
                        atmospheric precielon and real-time
                        code, and deploy with atmospheric precision and real-time <br />
                        synchronization.

                    </p>

                    <div className="flex gap-4 mt-8">
                        <button className="bg-blue-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-blue-500">
                            Get Started →
                        </button>

                        <button className="bg-white/10 text-white px-6 py-3 rounded-xl font-semibold border border-white/10 hover:bg-gray-500">
                            View Documentation
                        </button>
                    </div>

                </section>

                <div className="bg-black h-90 w-240  overflow-hidden">
                    <img  className= " bg-cover h-full w-full object-cover" src={LandingPageImg} alt="" />
                </div>

                <div className="w-full h-65 mt-10 mb-20 flex justify-between items-center px-3 ">
                    <FeatureCard
                        icon={<User size={22} className="text-blue-400" />}
                        title="Real-time Collaboration"
                        description="Experience sub-10ms latency in shared workspaces. Multi-cursor editing that feels as native as your local environment."
                    />

                    <FeatureCard
                        icon={<Code2Icon size={22} className="text-blue-400" />}
                        title="Snippet Managment"
                        description="Centralize your team's logic. Search, tag, and deploy reusable blocks of code across projects with absolute ease."
                    />

                    <FeatureCard
                        icon={<StarsIcon size={22} className="text-blue-400" />}
                        title="AI-Powered Insights"
                        description="Predictive performance analytics and automated code review summaries powered by our proprietary kinetic models."
                    />

                </div>

            </div>


        </>
    )
}

export default LandingPage;