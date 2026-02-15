import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { getIcon } from "@/lib/icons";
import { LayoutDashboard, Settings, Sparkles, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
    queryFn: api.getCategories,
  });

  const sidebarContent = (
    <>
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-sidebar-border/50">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-purple-800 flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.3)]">
            <span className="font-display font-bold text-white text-lg">A</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground/90">Auto<span className="text-primary">IT</span></span>
        </div>
        <button className="lg:hidden ml-auto text-muted-foreground" onClick={() => setMobileOpen(false)}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3">
        <nav className="space-y-1">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <div data-testid="nav-overview" className={cn(
              "group flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200",
              location === "/" 
                ? "bg-primary/10 text-primary shadow-[0_0_20px_rgba(124,58,237,0.1)] border border-primary/20" 
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
            )}>
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </div>
          </Link>

          <div className="pt-6 pb-2 px-3">
            <p className="text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider font-display">Markets</p>
          </div>

          {categories.map((category: any) => {
            const IconComp = getIcon(category.icon);
            return (
              <Link key={category.slug} href={`/category/${category.slug}`} onClick={() => setMobileOpen(false)}>
                <div data-testid={`nav-category-${category.slug}`} className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200",
                  location === `/category/${category.slug}`
                    ? "bg-primary/10 text-primary shadow-[0_0_20px_rgba(124,58,237,0.1)] border border-primary/20" 
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                )}>
                  <IconComp className="h-4 w-4" />
                  <span className="truncate">{category.title}</span>
                </div>
              </Link>
            );
          })}

          <div className="pt-6 pb-2 px-3">
            <p className="text-xs font-semibold text-muted-foreground/60 uppercase tracking-wider font-display">Intelligence</p>
          </div>
          
          <Link href="/admin" onClick={() => setMobileOpen(false)}>
            <div data-testid="nav-admin" className={cn(
              "group flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200",
              location === "/admin"
                ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                : "text-muted-foreground hover:bg-amber-500/10 hover:text-amber-500"
            )}>
              <Sparkles className="h-4 w-4" />
              Advanced Insights
            </div>
          </Link>
        </nav>
      </div>

      <div className="p-4 border-t border-sidebar-border/50">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center border border-white/10">
            <span className="font-medium text-xs">AI</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Autonomous IT</span>
            <span className="text-xs text-muted-foreground">Admin View</span>
          </div>
          <Settings className="h-4 w-4 ml-auto text-muted-foreground hover:text-foreground cursor-pointer" />
        </div>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-50 h-14 bg-sidebar/80 backdrop-blur-xl border-b border-sidebar-border flex items-center px-4">
        <button data-testid="button-mobile-menu" onClick={() => setMobileOpen(true)} className="text-foreground">
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2 ml-3">
          <div className="h-6 w-6 rounded bg-gradient-to-br from-primary to-purple-800 flex items-center justify-center">
            <span className="font-display font-bold text-white text-xs">A</span>
          </div>
          <span className="font-display font-bold text-lg">Auto<span className="text-primary">IT</span></span>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r border-sidebar-border bg-sidebar/50 backdrop-blur-xl hidden lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64 flex flex-col min-h-screen w-full relative z-0 pt-14 lg:pt-0">
        <div className="absolute top-0 left-0 w-full h-96 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none -z-10" />
        <main className="flex-1 p-6 md:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
