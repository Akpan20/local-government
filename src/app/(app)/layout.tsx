// src/app/(app)/layout.tsx
"use client";

import React, { useEffect } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Building, Menu } from 'lucide-react'; 
import Link from 'next/link';
import { useIsMobile } from '@/hooks/use-mobile';
import { lgaInfo } from '@/lib/data';


export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedState = localStorage.getItem('sidebar_state');
      if (storedState !== null) {
        setSidebarOpen(JSON.parse(storedState));
      }
    }
  }, []);


  const handleSidebarOpenChange = (open: boolean) => {
    setSidebarOpen(open);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sidebar_state', JSON.stringify(open));
    }
  };


  return (
    <>
      <SidebarProvider open={sidebarOpen} onOpenChange={handleSidebarOpenChange}>
        <Sidebar variant="sidebar" collapsible={isMobile ? "offcanvas" : "icon"}>
          <SidebarHeader className="p-4 items-center justify-between">
              <Link href="/" className="flex items-center space-x-2">
                <Building className="h-7 w-7 text-sidebar-primary" />
                <span className="font-bold text-lg text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                  {lgaInfo.name || "LGA Hub"}
                </span>
              </Link>
            <div className="md:hidden">
               {/* Mobile trigger is in Header, or can be added here if Header structure changes */}
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarNav />
          </SidebarContent>
          <SidebarFooter className="p-2 group-data-[collapsible=icon]:hidden">
            <p className="text-xs text-sidebar-foreground/70 mt-4 text-center">
              &copy; {new Date().getFullYear()} {lgaInfo.name || "LGA Hub"}
            </p>
          </SidebarFooter>
           <SidebarFooter className="p-2 group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:items-center hidden md:block">
           </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-background">
            {children}
          </main>
          <Footer />
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
