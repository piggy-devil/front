/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { USER_CHATS_KEY, useUserChats } from "@/hooks/use-user-chats";
import { MoreHorizontal, Trash2 } from "lucide-react";
import { mutate } from "swr";
import { useRouter } from "next/navigation";

export function NavChats() {
  const { isMobile } = useSidebar();
  const { chats } = useUserChats();
  const router = useRouter();

  if (chats.length === 0) {
    return <></>;
  }

  const handleChatDelete = async (chatId: string) => {
    const confirmed = confirm("Are you sure you want to delete this chat?");
    if (!confirmed) return;

    await fetch(`/api/prompt-chat/${chatId}`, {
      method: "DELETE",
    });

    mutate(USER_CHATS_KEY); // รีโหลดแชททั้งหมดหลังลบ

    router.push("/prompt-chat");
  };

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>
        {chats.length > 1 ? "Chats" : "Chat"}
      </SidebarGroupLabel>
      <SidebarMenu>
        {chats.map((chat: any) => (
          <SidebarMenuItem key={chat.id}>
            <SidebarMenuButton asChild>
              <Link href={`/prompt-chat/${chat.id}`}>
                <span className="truncate max-w-[160px]">
                  {chat.title || "Untitled Chat"}
                </span>
              </Link>
            </SidebarMenuButton>
            <DropdownMenu>
              <DropdownMenuTrigger
                asChild
                className="hover:cursor-pointer focus-visible:outline-none focus-visible:ring-0 ring-0"
              >
                <SidebarMenuAction showOnHover>
                  <MoreHorizontal />
                  <span className="sr-only">More</span>
                </SidebarMenuAction>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-32 rounded-lg"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                <DropdownMenuItem
                  className="flex items-center justify-center gap-2 cursor-pointer"
                  onClick={() => handleChatDelete(chat.id)}
                >
                  <Trash2
                    className="w-4 h-4 text-muted-foreground"
                    color="#fb2c36"
                  />
                  <span className="text-red-500">Delete</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
