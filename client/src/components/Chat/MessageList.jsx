import MessageBubble from "./MessageBubble";

export default function MessageList() {
  return (
    <div className="px-6 py-6 space-y-8">
      <div className="flex justify-center">
        <span className="text-[10px] tracking-wider bg-[#111111] text-gray-500 px-4 py-2 rounded-full">
          TODAY, OCT 24
        </span>
      </div>

      <MessageBubble
        type="received"
        avatar="https://i.pravatar.cc/100?img=32"
        message="Hey! Did you have a chance to look at the PR I submitted for the auth module?"
        time="10:15 AM"
      />

      <MessageBubble
        type="sent"
        message="Checking it right now. Looks like there might be a conflict in the `user-store.ts` file though."
        time="10:18 AM"
      />

      <MessageBubble
        type="received"
        avatar="https://i.pravatar.cc/100?img=12"
        message="Ah, I see it. I think we just need to rebase. Here's what I was trying to fix:"
        code={`export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("No context!");
  return context;
}`}
      />
    </div>
  );
}