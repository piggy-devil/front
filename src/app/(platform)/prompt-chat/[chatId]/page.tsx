"use client";

import { mutate } from "swr";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { USER_CHATS_KEY } from "@/hooks/use-user-chats";
import { useState, useEffect, useRef, useTransition } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { SendHorizontal } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import {
  ChatMessage,
  Message,
} from "@/app/(platform)/_components/chat-message";

export default function PromptChatIdPage() {
  const { chatId } = useParams();

  const [inputValue, setInputValue] = useState("");

  const [model, setModel] = useState<string>("");

  const [pending, startTransition] = useTransition();

  const [messages, setMessages] = useState<Message[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // const [isProcessing, setIsProcessing] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    startTransition(async () => {
      const res = await fetch(`/api/prompt-chat/${chatId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: inputValue,
          role: "HUMAN",
        }),
      });

      mutate(USER_CHATS_KEY);

      const newMessage = await res.json();
      setMessages((prev) => [...prev, newMessage]);
      setInputValue("");
    });
  };

  useEffect(() => {
    const fetchMessages = async () => {
      const res = await fetch(`/api/prompt-chat/${chatId}/messages`, {
        method: "GET",
      });
      const data = await res.json();
      setMessages(data);
    };

    if (chatId) fetchMessages();
  }, [chatId]);

  // 🔹 โหลดค่าจาก localStorage เมื่อ component ถูก mount
  useEffect(() => {
    const savedModel = localStorage.getItem("chat_selected_model");
    if (savedModel) {
      setModel(savedModel);
    }
  }, []);

  // 🔹 อัปเดต localStorage ทุกครั้งที่ model เปลี่ยน
  useEffect(() => {
    localStorage.setItem("chat_selected_model", model);
  }, [model]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <main className="flex flex-col h-full">
      <div className="flex flex-col p-0 overflow-y-auto pb-24 max-w-2xl">
        <div className="flex-grow space-y-2">
          {messages.map((message) => (
            // <ChatMessage
            //   key={message.id}
            //   message={message}
            //   isStreaming={message.id === streamingId} // จาก state
            // />
            <ChatMessage key={message.id} message={message} />
          ))}

          <div ref={messagesEndRef} />

          {pending && (
            <div className="flex items-center px-4 py-2">
              <div className="text-sm text-muted-foreground">
                AI is thinking...
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 left-0 w-full px-4 pb-2 mt-auto mx-auto">
        <Card className="border rounded-xl overflow-hidden p-2 mt-4 max-w-2xl mx-auto">
          <div className="flex items-end gap-2">
            <Textarea
              ref={textareaRef}
              disabled={pending}
              className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none py-4 px-2 h-auto text-base resize-none"
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage().finally(() => {
                    textareaRef.current?.focus();
                  });
                }
              }}
            />
            <div className="flex items-center gap-2">
              <Select value={model} onValueChange={setModel} disabled={pending}>
                <SelectTrigger className="border-0 bg-transparent px-3 py-1.5 h-9 w-auto gap-1 text-sm cursor-pointer">
                  <SelectValue placeholder="Select a model" />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectItem value="llama3.2:latest">llama3.2</SelectItem>
                  <SelectItem value="gemma3:4b">gemma3:4b</SelectItem>
                  <SelectItem value="deepseek-r1:1:5b">
                    deepseek-r1:1:5b
                  </SelectItem>
                </SelectContent>
              </Select>

              <Button
                size="icon"
                className="rounded-full size-8 bg-foreground text-background hover:bg-foreground/90 cursor-pointer"
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || pending}
              >
                <SendHorizontal className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Card>
        <span className="flex items-center justify-center font-medium text-xs pt-2 text-slate-500">
          ผลงาน 1 ฝ่าย 1 นวัตกรรม ฝ่ายยุทธศาสตร์และนวัตกรรมดิจิทัล (ฝยท.)
        </span>
      </div>
    </main>
  );
}
