
import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DocsSidebar } from "@/components/DocsSidebar";
import { DocsContent } from "@/components/DocsContent";

const Index = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">
        <DocsSidebar />
        <DocsContent />
      </div>
    </SidebarProvider>
  );
};

export default Index;
