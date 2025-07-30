/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Logo from "./mwa-logo";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { useUserChats } from "@/hooks/use-user-chats";
import { PlusCircleIcon, SquarePenIcon } from "lucide-react";

export function AppSidebar() {
  const router = useRouter();
  const { data, isPending } = useSession();
  const { chats, isLoading, mutate } = useUserChats();

  if (!data?.user && !isPending) {
    router.push("/auth/login");
  }

  async function handleNewChat() {
    const res = await fetch("/api/prompt-chat/new", { method: "POST" });
    const data = await res.json();

    // ✅ 1. อัปเดต SWR cache list
    mutate(); // รีเฟรชแชททันที

    // ✅ 2. ไปยังหน้าแชท
    router.push(`/prompt-chat/${data.id}`);
  }

  return (
    <Sidebar variant="inset">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center pb-4">
            <Logo>
              <div className="text-sm">Prompt พร้อม</div>
            </Logo>
          </SidebarGroupLabel>
          <SidebarGroupContent className="space-y-4">
            <Button
              onClick={handleNewChat}
              className="w-full justify-between rounded-md h-10 text-sm font-normal hover:cursor-pointer"
              variant="outline"
            >
              <SquarePenIcon className="mr-2 h-4 w-4" />
              New Chat
              <PlusCircleIcon className="mr-2 h-4 w-4" />
            </Button>

            <SidebarMenu>
              {isLoading ? (
                <SidebarMenuItem className="mt-6 text-center px-4 text-muted-foreground text-sm">
                  Loading chats...
                </SidebarMenuItem>
              ) : chats.length === 0 ? (
                <SidebarMenuItem className="mt-6 text-center px-4 text-muted-foreground text-sm">
                  No Chat History
                </SidebarMenuItem>
              ) : (
                <SidebarMenuItem className="px-4 pb-2 text-muted-foreground text-sm">
                  {chats.length === 1 ? "Chat" : "Chats"}
                </SidebarMenuItem>
              )}

              {chats.length > 0 &&
                chats.map((chat: any) => (
                  <SidebarMenuItem key={chat.id} className="px-4">
                    <SidebarMenuButton
                      asChild
                      className="w-full justify-start rounded-md h-9 text-sm font-normal hover:bg-secondary"
                    >
                      <a href={`/prompt-chat/${chat.id}`}>
                        {/* <MessageSquare className="mr-2 h-4 w-4" /> */}
                        <span className="truncate max-w-[160px]">
                          {chat.title || "Untitled Chat"}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
