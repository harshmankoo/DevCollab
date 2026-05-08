import { Send, Plus, Smile, Image } from "lucide-react";

function MessageArea() {
  return (
    <div className="min-h-screen bg-[#0f0f10] text-white flex flex-col px-8 py-6">


      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto py-10 space-y-10">

        {/* Date Line */}
        <div className="flex items-center gap-4 text-gray-500 text-xs tracking-widest">
          <div className="h-px bg-white/10 flex-1"></div>
          TODAY
          <div className="h-px bg-white/10 flex-1"></div>
        </div>

        {/* Left Message */}
        <div className="flex gap-4 items-start max-w-4xl">
          <img
            src="https://i.pravatar.cc/100?img=32"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <div className="flex gap-2 text-sm mb-2">
              <span className="font-semibold text-blue-300">alice.dev</span>
              <span className="text-gray-500">10:24 AM</span>
            </div>

            <div className="bg-[#2b2b2b] border border-white/10 rounded-2xl rounded-tl-none px-6 py-4 text-gray-100 leading-relaxed">
              Hey team! I just pushed the final components for the new Kinetic
              Monolith design system. Can someone check the Tailwind config?
            </div>
          </div>
        </div>

        {/* Right Message */}
        <div className="flex gap-4 items-start justify-end">
          <div className="max-w-3xl">
            <div className="flex justify-end gap-2 text-sm mb-2">
              <span className="text-gray-500">10:26 AM</span>
              <span className="font-semibold">You</span>
            </div>

            <div className="bg-blue-500 text-[#06142e] rounded-2xl rounded-tr-none px-6 py-4 leading-relaxed shadow-lg">
              On it now, Alice. I'll verify the HSL values match the Figma spec.
              The transition looks much smoother now.
            </div>
          </div>

          <img
            src="https://i.pravatar.cc/100?img=12"
            className="w-10 h-10 rounded-full"
          />
        </div>

        {/* Left Message With File */}
        <div className="flex gap-4 items-start max-w-4xl">
          <img
            src="https://i.pravatar.cc/100?img=14"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <div className="flex gap-2 text-sm mb-2">
              <span className="font-semibold text-orange-300">bob_stack</span>
              <span className="text-gray-500">10:28 AM</span>
            </div>

            <div className="bg-[#2b2b2b] border border-white/10 rounded-2xl rounded-tl-none px-6 py-4">
              The glassmorphism cards in the Repositories tab look incredible.
              Great work!
            </div>

            <div className="mt-4 bg-[#090909] border border-white/5 rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <Image size={20} />
              </div>

              <div>
                <p className="font-semibold text-sm">monolith-preview-v2.png</p>
                <p className="text-xs text-gray-500">1.2 MB • DESIGN ASSET</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Message */}
        <div className="flex gap-4 items-start justify-end">
          <div className="max-w-3xl">
            <div className="flex justify-end gap-2 text-sm mb-2">
              <span className="text-gray-500">10:31 AM</span>
              <span className="font-semibold">You</span>
            </div>

            <div className="bg-blue-500 text-[#06142e] rounded-2xl rounded-tr-none px-6 py-4 leading-relaxed shadow-lg">
              Agreed. I'm going to start implementing the Activity Stream now 🚀
            </div>
          </div>

          <img
            src="https://i.pravatar.cc/100?img=11"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>

      {/* Message Input Box */}
      <div className="h-20 flex items-center gap-4">
        <div className="flex-1 h-14 bg-[#0b0b0c] border border-white/10 rounded-full flex items-center px-5 gap-4">
          <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
            <Plus size={18} />
          </button>

          <input
            type="text"
            placeholder="Message Project Chat..."
            className="flex-1 bg-transparent outline-none text-gray-300 placeholder:text-gray-600"
          />

          <Smile size={22} className="text-gray-500 cursor-pointer" />
        </div>

        <button className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center hover:bg-blue-400 transition">
          <Send size={24} className="text-[#06142e]" />
        </button>
      </div>
    </div>
  );
}

export default MessageArea;