import { ChatInput } from "@/app/(platform)/_components/chat-input";

export default function PromptChatPage() {
  return (
    <div className="flex-1 overflow-hidden bg-background mt-36">
      <div className="flex-grow flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-medium text-foreground mb-8">
          How can I help you today?
        </h1>
      </div>
      <ChatInput />
    </div>
  );
}
