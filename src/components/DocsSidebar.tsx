
import { Home, Book, Code, Zap, Settings, ChevronRight } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useState } from "react";

interface NavItem {
  title: string;
  id: string;
  icon?: any;
  children?: { title: string; id: string }[];
}

const navigationItems: NavItem[] = [
  {
    title: "Getting Started",
    id: "getting-started",
    icon: Home,
    children: [
      { title: "Introduction", id: "introduction" },
      { title: "Quick Start", id: "quick-start" },
      { title: "Authentication", id: "authentication" },
    ],
  },
  {
    title: "API Reference",
    id: "api-reference",
    icon: Code,
    children: [
      { title: "Users", id: "users-api" },
      { title: "Orders", id: "orders-api" },
      { title: "Products", id: "products-api" },
    ],
  },
  {
    title: "Guides",
    id: "guides",
    icon: Book,
    children: [
      { title: "Best Practices", id: "best-practices" },
      { title: "Error Handling", id: "error-handling" },
      { title: "Rate Limiting", id: "rate-limiting" },
    ],
  },
  {
    title: "Webhooks",
    id: "webhooks",
    icon: Zap,
  },
  {
    title: "SDKs",
    id: "sdks",
    icon: Settings,
  },
];

export function DocsSidebar() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["getting-started"]);
  const [activeSection, setActiveSection] = useState("introduction");

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Sidebar className="border-r border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">API Docs</h2>
          <SidebarTrigger className="lg:hidden" />
        </div>
      </div>
      <SidebarContent>
        <div className="p-2">
          {navigationItems.map((item) => (
            <div key={item.id} className="mb-2">
              <SidebarMenuButton
                onClick={() => item.children ? toggleSection(item.id) : scrollToSection(item.id)}
                className={`w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition-colors ${
                  activeSection === item.id && !item.children ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  {item.icon && <item.icon size={16} />}
                  <span className="text-sm font-medium">{item.title}</span>
                </div>
                {item.children && (
                  <ChevronRight
                    size={14}
                    className={`transition-transform ${
                      expandedSections.includes(item.id) ? 'rotate-90' : ''
                    }`}
                  />
                )}
              </SidebarMenuButton>
              
              {item.children && expandedSections.includes(item.id) && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <SidebarMenuButton
                      key={child.id}
                      onClick={() => scrollToSection(child.id)}
                      className={`w-full text-left p-2 text-sm rounded-md hover:bg-gray-100 transition-colors ${
                        activeSection === child.id ? 'bg-blue-50 text-blue-700' : 'text-gray-600'
                      }`}
                    >
                      {child.title}
                    </SidebarMenuButton>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
