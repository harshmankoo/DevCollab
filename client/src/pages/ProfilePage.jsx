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
    <div className="min-h-screen bg-[#111111] text-white p-8 flex flex-col gap-8">

      <div className="flex gap-8">

        <div className="bg-[#1b1b1b] border border-white/10 w-180 min-h-90 rounded-3xl flex justify-center items-center flex-col gap-4 p-6">

          <div className="bg-gray-700 w-25 h-25 rounded-full"></div>

          {isEditing ? (
            <div className="w-lg flex flex-col gap-3">

            Name :<input
                name="name"
                value={profileData.name}
                onChange={handleChange}
                className="bg-[#111111] border border-white/10 rounded-xl p-3"
              />

             Role : <input
                name="role"
                value={profileData.role}
                onChange={handleChange}
                className="bg-[#111111] border border-white/10 rounded-xl p-3"
              />

             Bio : <textarea
                name="bio"
                value={profileData.bio}
                onChange={handleChange}
                className="bg-[#111111] border border-white/10 rounded-xl p-3 h-24"
              />

            Skills  :   <input
                name="skills"
                value={profileData.skills}
                onChange={handleChange}
                className="bg-[#111111] border border-white/10 rounded-xl p-3"
              />

              <button
                onClick={() => setIsEditing(false)}
                className="bg-blue-400 h-10 rounded-xl text-black"
              >
                Save Profile
              </button>
            </div>
          ) : (
            <>
              <div className="text-center">
                <h2 className="text-4xl font-bold">{profileData.name}</h2>
                <h2 className="text-sm tracking-widest text-gray-400">
                  {profileData.role.toUpperCase()}
                </h2>
              </div>

              <p className="w-170 text-center text-gray-300">
                {profileData.bio}
              </p>

              <div className="flex gap-3">
                {profileData.skills.split(",").map((skill, index) => (
                  <span
                    key={index}
                    className="bg-white/10 px-4 py-2 rounded-full text-sm"
                  >
                    {skill.trim()}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-300 h-9 w-30 rounded-xl text-black"
                >
                  Edit Profile
                </button>

                <button className="h-9 w-40 rounded-xl text-gray-500 border border-white/10">
                  View Public Profile
                </button>
              </div>
            </>
          )}
        </div>

        <div className="w-65 flex flex-col gap-4">
          <div className="bg-[#1b1b1b] border border-white/10 h-25 w-55 rounded-xl p-4">
            <span className="text-xs tracking-widest text-gray-400">
              TOTAL CONTRIBUTION
            </span>
            <h2 className="text-2xl font-bold mt-3">12,482</h2>
          </div>

          <div className="bg-[#1b1b1b] border border-white/10 h-25 w-55 rounded-xl p-4">
            <span className="text-xs tracking-widest text-gray-400">
              ACTIVE PROJECTS
            </span>
            <h2 className="text-2xl font-bold mt-3">14</h2>
          </div>

          <div className="bg-[#1b1b1b] border border-white/10 h-25 w-55 rounded-xl p-4">
            <span className="text-xs tracking-widest text-gray-400">
              CERTIFICATIONS
            </span>
            <h2 className="text-2xl font-bold mt-3">6</h2>
          </div>
        </div>

      </div>

      <div>
        <h1 className="text-2xl font-bold">RECENT ACTIVITY</h1>

        <div className="bg-[#1b1b1b] border border-white/10 h-32 w-full rounded-xl mt-5 p-6">
          <span className="text-xs text-gray-400">2 HOURS AGO</span>
          <h2 className="text-xl font-bold mt-2">
            Merged Pull Request #412 into{" "}
            <span className="text-blue-400">main</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Refactored authentication middleware and optimized session handling.
          </p>
        </div>

        <div className="bg-[#1b1b1b] border border-white/10 h-32 w-full rounded-xl mt-5 p-6">
          <span className="text-xs text-gray-400">2 HOURS AGO</span>
          <h2 className="text-xl font-bold mt-2">
            Merged Pull Request #412 into{" "}
            <span className="text-blue-400">main</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Refactored authentication middleware and optimized session handling.
          </p>
        </div>

        <div className="bg-[#1b1b1b] border border-white/10 h-32 w-full rounded-xl mt-5 p-6">
          <span className="text-xs text-gray-400">2 HOURS AGO</span>
          <h2 className="text-xl font-bold mt-2">
            Merged Pull Request #412 into{" "}
            <span className="text-blue-400">main</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Refactored authentication middleware and optimized session handling.
          </p>
        </div>
      </div>

    </div>
  );
}

export default ProfilePage;