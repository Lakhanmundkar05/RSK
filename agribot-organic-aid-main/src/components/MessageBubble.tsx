import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  image?: string;
}

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex gap-3 animate-in fade-in slide-in-from-bottom-2", isUser ? "flex-row-reverse" : "flex-row")}>
      <div className={cn("flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center", isUser ? "bg-secondary" : "bg-primary")}>
        {isUser ? <User className="h-5 w-5 text-secondary-foreground" /> : <Bot className="h-5 w-5 text-primary-foreground" />}
      </div>
      <div className={cn("flex flex-col gap-2 max-w-[80%]", isUser ? "items-end" : "items-start")}>
        {message.image && (
          <img src={message.image} alt="Uploaded plant" className="rounded-lg max-w-xs border-2 border-border shadow-md" />
        )}
        <div className={cn("rounded-2xl px-4 py-3 shadow-sm", isUser ? "bg-secondary text-secondary-foreground" : "bg-card border border-border")}>
          <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
