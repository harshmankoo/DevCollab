function ProfilePage() {
    return (
        <>
            <div className="min-h-screen bg-[#111111] text-white p-8 flex flex-col gap-8">

                {/* Top Section */}
                <div className="flex gap-8">

                    {/* Profile Card */}
                    <div className="bg-[#1b1b1b] border border-white/10 w-180 h-90 rounded-3xl flex justify-center items-center flex-col gap-4">
                        <div className="bg-gray-700 w-25 h-25 rounded-full"></div>

                        <div className="w-170 h-14 flex items-center flex-col">
                            <h2 className="text-4xl font-bold">Alex Dev</h2>
                            <h2 className="text-sm tracking-widest text-gray-400">
                                SENIOR FULL-STACK ENGINEER
                            </h2>
                        </div>

                        <div className="w-170 h-20 text-center text-gray-300">
                            <p>
                                Senior Full-stack Engineer. Coffee enthusiast.
                                Building the next generation of developer tools with
                                a focus on modularity and user experience.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <span className="bg-white/10 px-4 py-2 rounded-full text-sm">React</span>
                            <span className="bg-white/10 px-4 py-2 rounded-full text-sm">Node.js</span>
                        </div>

                        <div className="w-170 h-14 flex items-center justify-center gap-2.5">
                            <button className="bg-blue-300 h-10 w-30 rounded-xl text-black">
                                Edit profile
                            </button>
                            <button className="h-10 w-40 rounded-xl text-gray-500 border border-white/10">
                                View Public Profile
                            </button>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="w-65 flex flex-col gap-4">
                        <div className="bg-[#1b1b1b] border border-white/10 h-25 w-55 rounded-xl p-4">
                            <span className="text-xs tracking-widest text-gray-400">
                                TOTAL CONTRIBUTION
                            </span>
                        </div>

                        <div className="bg-[#1b1b1b] border border-white/10 h-25 w-55 rounded-xl p-4">
                            <span className="text-xs tracking-widest text-gray-400">
                                ACTIVE PROJECTS
                            </span>
                        </div>

                        <div className="bg-[#1b1b1b] border border-white/10 h-25 w-55 rounded-xl p-4">
                            <span className="text-xs tracking-widest text-gray-400">
                                CERTIFICATIONS
                            </span>
                        </div>
                    </div>

                </div>

                {/* Recent Activity */}
                <div className="h-70 mt-5">
                    <div>
                        <h1 className="text-2xl font-bold">RECENT ACTIVITY</h1>

                        <div className="bg-[#1b1b1b] border border-white/10 h-32 w-full rounded-xl mt-5 p-6">
                            <span className="text-xs text-gray-400">2 HOURS AGO</span>

                            <h2 className="text-xl font-bold mt-2">
                                Merged Pull Request #412 into <span className="text-blue-400">main</span>
                            </h2>

                            <p className="text-gray-400 mt-2">
                                Refactored authentication middleware and optimized session handling.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}

export default ProfilePage;