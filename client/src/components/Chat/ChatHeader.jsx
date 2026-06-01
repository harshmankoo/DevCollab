import { Phone, Video, MoreVertical } from "lucide-react";

export default function ChatHeader({ selectedUser }) {
  if (!selectedUser) return null;

  return (
    <div className="h-[74px] bg-[#1f1f1f] border-b border-white/5 px-6 flex items-center justify-between">

      <div className="flex items-center gap-4">

        <div className="relative">
          <img
            src={selectedUser.img}
            alt={selectedUser.name}
            className="h-11 w-11 rounded-xl object-cover"
          />

          <span className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-[#1f1f1f]"></span>
        </div>

        <div>
          <h2 className="text-sm font-semibold">
            {selectedUser.name}
          </h2>
        </div>

      </div>

      <div className="flex items-center gap-5 text-gray-400">
        <Video size={20} className="cursor-pointer hover:text-white" />
        <Phone size={20} className="cursor-pointer hover:text-white" />
        <MoreVertical size={20} className="cursor-pointer hover:text-white" />
      </div>
    </div>
  );
}