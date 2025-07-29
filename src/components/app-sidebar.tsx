import { MessageSquare, PlusCircle } from "lucide-react";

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
import { Button } from "./ui/button";

// Menu items.
const items = [
  {
    title: "Chats",
    url: "#",
    icon: MessageSquare,
  },
];

export function AppSidebar() {
  return (
    <Sidebar variant="inset">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent className="space-y-4">
            <Button
              className="w-full justify-between rounded-md h-10 text-sm font-normal hover:cursor-pointer"
              variant="outline"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              New Chat
              <PlusCircle className="mr-2 h-4 w-4" />
            </Button>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title} className="px-4">
                  <SidebarMenuButton
                    asChild
                    className="w-full justify-start rounded-md h-9 text-sm font-normal hover:bg-secondary"
                  >
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
            <div className="mt-6 text-center text-sm text-muted-foreground">
              No Chat History
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
