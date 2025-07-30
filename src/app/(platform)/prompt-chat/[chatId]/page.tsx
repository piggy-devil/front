"use client";

import { mutate } from "swr";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { USER_CHATS_KEY } from "@/hooks/use-user-chats";

type Message = {
  id: string;
  content: string;
  role: string;
};

export default function ChatPage() {
  const { chatId } = useParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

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

  const handleSend = async () => {
    if (!input.trim()) return;

    const res = await fetch(`/api/prompt-chat/${chatId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: input,
        role: "HUMAN",
      }),
    });

    mutate(USER_CHATS_KEY);

    const newMessage = await res.json();
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
  };

  return (
    <div className="max-w-2xl mx-auto py-6 space-y-4">
      <div className="space-y-2">
        {messages.map((msg) => (
          <div key={msg.id} className="p-2 border rounded">
            <span className="font-semibold">{msg.role}: </span>
            {msg.content}
          </div>
        ))}
      </div>

      <div className="flex gap-2 pt-4">
        <Input
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button onClick={handleSend}>Send</Button>
      </div>
    </div>
  );
}
