
'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo, LogoIcon } from '@/components/icons/logo';
import {
  LayoutDashboard,
  Megaphone,
  Flag,
  BarChart3,
  LogOut,
  Settings,
  Bot,
  Vote,
  BookText,
  LifeBuoy,
} from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/issues', label: 'All Issues', icon: Flag },
  { href: '/report', label: 'Report Issue', icon: Megaphone },
  { href: '/polls', label: 'Polls', icon: Vote },
  { href: '/case-studies', label: 'Case Studies', icon: BookText },
  { href: '/league', label: 'My League', icon: BarChart3 },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  
  const isActive = (href: string) => {
    return href === '/' ? pathname === href : pathname.startsWith(href);
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        {state === 'collapsed' ? <LogoIcon /> : <Logo />}
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  tooltip={{
                    children: item.label,
                    side: 'right',
                  }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="mt-auto">
        <SidebarMenu>
          {/* This button will now open the Medha Bot Sheet */}
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{ children: 'Medha Support', side: 'right' }}
              // This onClick will be handled by the MedhaBot component itself now.
              // For simplicity, we assume the MedhaBot component will handle its own visibility.
              // If we need to control it from here, we'd use a shared state (e.g., via Zustand or Context).
            >
              <LifeBuoy />
              <span>Medha Support</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
              <SidebarMenuButton tooltip={{ children: 'Settings', side: 'right' }}>
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/login">
              <SidebarMenuButton tooltip={{ children: 'Logout', side: 'right' }}>
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
