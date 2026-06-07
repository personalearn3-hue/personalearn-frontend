export type ChatRole = "avatar" | "user";

interface Props {
  role: ChatRole;
  avatarName?: string;
  text: string;
  timestamp?: string;
}

export function ChatBubble({ role, avatarName = "Avatar", text, timestamp }: Props) {
  const isUser = role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold text-white ${
          isUser
            ? "bg-gradient-to-br from-blue-500 to-cyan-500"
            : "bg-gradient-to-br from-orange-500 to-pink-600"
        }`}
      >
        {isUser ? "You" : avatarName.charAt(0)}
      </div>
      <div className={`max-w-[80%] ${isUser ? "items-end" : "items-start"} flex flex-col`}>
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm ${
            isUser
              ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-br-md"
              : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-md"
          }`}
        >
          {text}
        </div>
        {timestamp && (
          <span className="mt-1 text-[11px] text-gray-400">{timestamp}</span>
        )}
      </div>
    </div>
  );
}
