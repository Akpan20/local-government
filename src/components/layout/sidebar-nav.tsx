

"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  ListChecks,
  Megaphone,
  GalleryThumbnails,
  Trophy,
  Vote,
  BarChart3, 
  Users2, 
  Camera as CameraIcon,
  ScrollText, 
  Building2, 
  AlertOctagon, // Icon for reporting incidents
  type LucideIcon,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/history', label: 'Our History', icon: ScrollText },
  { href: '/wards', label: 'Wards & Villages', icon: Building2 },
  { href: '/services', label: 'Services', icon: ListChecks },
  { href: '/announcements', label: 'Announcements', icon: Megaphone },
  { href: '/gallery', label: 'Official Gallery', icon: GalleryThumbnails },
  { href: '/community-leaders', label: 'Community Leaders', icon: Users2 },
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/tourist-attractions', label: 'Tourist Attractions', icon: CameraIcon },
  { href: '/report-incident', label: 'Report Incident', icon: AlertOctagon }, // New Item
  { href: '/polls', label: 'Citizen Polls', icon: Vote },
  { href: '/reports', label: 'Reports & Analytics', icon: BarChart3 },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              className={cn(
                'w-full justify-start',
                pathname === item.href && 'bg-sidebar-accent text-sidebar-accent-foreground'
              )}
              isActive={pathname === item.href}
              tooltip={item.label}
            >
              <item.icon className="h-5 w-5 mr-2" />
              <span className="truncate">{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

    
