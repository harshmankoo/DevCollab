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
    <div className="w-[310px] bg-[#202020] border-r border-white/5">
      {/* SEARCH BOX */}
      <div className="p-5">
        <div className="flex items-center gap-3 bg-[#111111] rounded-xl px-4 py-3 text-gray-400">
          <Search size={18} />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="bg-transparent outline-none text-sm w-full text-white placeholder:text-gray-500"
          />
        </div>
      </div>

      {/* USERS LIST */}
      <div>
        {filteredUsers.length === 0 ? (
          <p className="px-5 py-4 text-sm text-gray-500">
            No users found
          </p>
        ) : (
          filteredUsers.map((user) => {
            const isSelected = selectedUser?._id === user._id;

            return (
              <div
                key={user._id}
                onClick={() => setSelectedUser(user)}
                className={`relative flex items-center gap-4 px-5 py-4 cursor-pointer ${isSelected
                  ? "bg-[#343434] border-l-4 border-blue-300"
                  : "hover:bg-white/5 border-l-4 border-transparent"
                  }`}
              >
                {/* AVATAR */}
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                </div>

                {/* USER INFO */}
                <div className="flex-1 overflow-hidden">
                  <h3 className="text-sm font-semibold text-gray-100">
                    {user.name}
                  </h3>

                  <p className="text-xs text-gray-400 truncate">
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