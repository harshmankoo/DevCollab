import { useState } from "react";

function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  const [profileData, setProfileData] = useState({
    name: "HARSHDEEP SINGH",
    role: "Senior Full-Stack Engineer",
    bio: "Senior Full-stack Engineer. Coffee enthusiast. Building the next generation of developer tools with a focus on modularity and user experience.",
    skills: "React, Node.js",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfileData({
      ...profileData,
      [name]: value,
    });
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-8 flex flex-col gap-10">
      <div className="flex gap-10 items-start">
        {/* Profile Card */}
        <div className="w-[800px] min-h-[430px] bg-[#1b1b1b] border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center gap-5 shadow-2xl">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-400 to-slate-700 border-4 border-white/10 shadow-lg"></div>

          {isEditing ? (
            <div className="w-full max-w-xl flex flex-col gap-4">
              <input
                name="name"
                value={profileData.name}
                onChange={handleChange}
                placeholder="Name"
                className="bg-[#101010] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-400"
              />

              <input
                name="role"
                value={profileData.role}
                onChange={handleChange}
                placeholder="Role"
                className="bg-[#101010] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-400"
              />

              <textarea
                name="bio"
                value={profileData.bio}
                onChange={handleChange}
                placeholder="Bio"
                className="bg-[#101010] border border-white/10 rounded-xl px-4 py-3 h-24 outline-none resize-none focus:border-blue-400"
              />

              <input
                name="skills"
                value={profileData.skills}
                onChange={handleChange}
                placeholder="Skills: React, Node.js"
                className="bg-[#101010] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-400"
              />

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-blue-400 hover:bg-blue-300 transition h-11 px-8 rounded-xl text-black font-medium"
                >
                  Save Profile
                </button>

                <button
                  onClick={() => setIsEditing(false)}
                  className="border border-white/10 h-11 px-8 rounded-xl text-gray-400 hover:text-white transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-center">
                <h2 className="text-4xl font-bold tracking-wide">
                  {profileData.name}
                </h2>

                <h3 className="text-sm tracking-[4px] text-gray-400 mt-2">
                  {profileData.role.toUpperCase()}
                </h3>
              </div>

              <p className="max-w-2xl text-center text-gray-300 leading-7">
                {profileData.bio}
              </p>

              <div className="flex gap-3 flex-wrap justify-center">
                {profileData.skills.split(",").map((skill, index) => (
                  <span
                    key={index}
                    className="bg-white/10 border border-white/10 px-5 py-2 rounded-full text-sm"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-center gap-4 mt-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-400 hover:bg-blue-300 transition h-11 px-8 rounded-xl text-black font-medium shadow-lg shadow-blue-400/20"
                >
                  Edit Profile
                </button>

                <button className="h-11 px-8 rounded-xl text-gray-400 border border-white/10 hover:text-white hover:border-white/20 transition">
                  View Public Profile
                </button>
              </div>
            </>
          )}
        </div>

        {/* Stats Cards */}
        <div className="w-[260px] flex flex-col gap-5">
          <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-6 h-32">
            <span className="text-xs tracking-[3px] text-gray-400">
              TOTAL CONTRIBUTION
            </span>
            <h2 className="text-3xl font-bold mt-5">12,482</h2>
          </div>

          <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-6 h-32">
            <span className="text-xs tracking-[3px] text-gray-400">
              ACTIVE PROJECTS
            </span>
            <h2 className="text-3xl font-bold mt-5">14</h2>
          </div>

          <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-6 h-32">
            <span className="text-xs tracking-[3px] text-gray-400">
              CERTIFICATIONS
            </span>
            <h2 className="text-3xl font-bold mt-5">6</h2>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h1 className="text-2xl font-bold mb-5">RECENT ACTIVITY</h1>

        <div className="bg-[#1b1b1b] border border-white/10 rounded-2xl p-6 w-[1050px]">
          <span className="text-xs text-gray-500">2 HOURS AGO</span>

          <h2 className="text-xl font-bold mt-2">
            Updated profile information
          </h2>

          <p className="text-gray-400 mt-2">
            User changed profile details, skills, role, and bio successfully.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;