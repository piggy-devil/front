import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full h-screen flex flex-col">
        <div className="flex items-center justify-between">
          <SidebarTrigger className="m-2 hover:cursor-pointer" />
          <ThemeToggle />
        </div>
        {children}
      </main>
    </SidebarProvider>
  );
}
