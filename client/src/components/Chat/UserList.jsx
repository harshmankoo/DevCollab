import { Search } from "lucide-react";

const users = [
  {
    name: "Alex Rivera",
    message: "The deploy pipeline is fixed now.",
    time: "2m ago",
    active: true,
    selected: true,
    img: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Sarah Chen",
    message: "I've pushed the new React compone...",
    time: "1h ago",
    active: false,
    img: "https://i.pravatar.cc/100?img=32",
  },
  {
    name: "Marcus Wright",
    message: "Check out this snippet I wrote.",
    time: "3h ago",
    active: true,
    unread: true,
    img: "https://i.pravatar.cc/100?img=56",
  },
  {
    name: "Elena Popova",
    message: "Meeting starts in 15 minutes.",
    time: "5h ago",
    active: false,
    img: "https://i.pravatar.cc/100?img=47",
  },
];

export default function UserList() {
  return (
    <div className="w-[310px] bg-[#202020] border-r border-white/5">
      <div className="p-5">
        <div className="flex items-center gap-3 bg-[#111111] rounded-xl px-4 py-3 text-gray-400">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search conversations..."
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>
      </div>

      <div>
        {users.map((user, index) => (
          <div
            key={index}
            className={`relative flex items-center gap-4 px-5 py-4 cursor-pointer ${
              user.selected ? "bg-[#343434] border-l-4 border-blue-300" : "hover:bg-white/5"
            }`}
          >
            <div className="relative">
              <img
                src={user.img}
                alt={user.name}
                className="h-12 w-12 rounded-xl object-cover"
              />
              <span
                className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#202020] ${
                  user.active ? "bg-green-500" : "bg-gray-500"
                }`}
              ></span>
            </div>

            <div className="flex-1 overflow-hidden">
              <h3 className="text-sm font-semibold text-gray-100">{user.name}</h3>
              <p className="text-xs text-gray-400 truncate">{user.message}</p>
            </div>

            <div className="flex flex-col items-end gap-3">
              <span className="text-[10px] text-gray-500">{user.time}</span>
              {user.unread && <span className="h-2 w-2 bg-blue-300 rounded-full"></span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}