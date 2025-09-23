import { SidebarProvider, SidebarWrapper } from "@/components/ui/sidebar";

export const SidebarLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-[calc(100vh-4.5rem)] -mx-4 sm:-mx-6 lg:-mx-8 -my-6 bg-background">
      <SidebarWrapper className="relative h-full min-h-auto">
        <SidebarProvider className="h-full min-h-0">{children}</SidebarProvider>
      </SidebarWrapper>
    </div>
  );
};
