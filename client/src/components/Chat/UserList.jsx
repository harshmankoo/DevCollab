import { useState } from "react";
import { Search } from "lucide-react";

export default function UserList({
  users = [],
  selectedUser,
  setSelectedUser,
}) {
  const [search, setSearch] = useState("");

  console.log("USERS:", users);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-[310px] bg-[#090a0f] border-r border-white/[0.08] select-none">
      {/* SEARCH BOX */}
      <div className="p-5">
        <div className="flex items-center gap-3 bg-[#0e1017] border border-white/[0.08] rounded-xl px-4 py-2.5 text-slate-500">
          <Search size={14} />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="bg-transparent outline-none text-xs w-full text-white placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* USERS LIST */}
      <div className="space-y-0.5">
        {filteredUsers.length === 0 ? (
          <p className="px-5 py-4 text-xs text-slate-500 font-bold uppercase tracking-wider">
            No users found
          </p>
        ) : (
          filteredUsers.map((user) => {
            const isSelected = selectedUser?._id === user._id;

            return (
              <div
                key={user._id}
                onClick={() => setSelectedUser(user)}
                className={`relative flex items-center gap-4 px-5 py-3.5 cursor-pointer border-l-2 transition-all duration-200 ${isSelected
                  ? "bg-blue-600/10 border-blue-500 text-blue-400"
                  : "hover:bg-white/[0.02] border-transparent"
                  }`}
              >
                {/* AVATAR */}
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-10 w-10 rounded-lg object-cover border border-white/[0.08]"
                  />
                  {user.active && (
                    <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-500 border border-[#090a0f]" />
                  )}
                </div>

                {/* USER INFO */}
                <div className="flex-1 overflow-hidden">
                  <h3 className="text-xs font-bold text-gray-100 tracking-wide">
                    {user.name}
                  </h3>

                  <p className="text-[10px] text-slate-500 truncate mt-0.5">
                    {user.email}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}