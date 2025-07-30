"use client";

import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { USER_CHATS_KEY } from "@/hooks/use-user-chats";
import { PlusCircleIcon, SquarePenIcon } from "lucide-react";

export const NewChat = () => {
  const router = useRouter();

  const handleNewChat = async () => {
    const res = await fetch("/api/prompt-chat/new", { method: "POST" });

    const data = await res.json();

    mutate(USER_CHATS_KEY);

    router.push(`/prompt-chat/${data.id}`);
  };

  return (
    <Button
      onClick={handleNewChat}
      className="w-full justify-between rounded-md h-10 text-sm font-normal hover:cursor-pointer"
      variant="outline"
    >
      <SquarePenIcon className="mr-2 h-4 w-4" />
      New Chat
      <PlusCircleIcon className="mr-2 h-4 w-4" />
    </Button>
  );
};
