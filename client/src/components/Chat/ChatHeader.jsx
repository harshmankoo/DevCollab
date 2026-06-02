import { Phone, Video, MoreVertical } from "lucide-react";

export default function ChatHeader({ selectedUser }) {
  if (!selectedUser) return null;

  return (
    <div className="h-[74px] bg-[#090a0f] border-b border-white/[0.08] px-6 flex items-center justify-between select-none">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={selectedUser.avatar || selectedUser.img}
            alt={selectedUser.name}
            className="h-10 w-10 rounded-lg object-cover border border-white/[0.08]"
          />
          {selectedUser.active && (
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-emerald-500 rounded-full border border-[#090a0f]"></span>
          )}
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">
            {selectedUser.name}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-5 text-slate-500">
        <Video size={16} className="cursor-pointer hover:text-white transition duration-150" />
        <Phone size={16} className="cursor-pointer hover:text-white transition duration-150" />
        <MoreVertical size={16} className="cursor-pointer hover:text-white transition duration-150" />
      </div>
    </div>
  );
}