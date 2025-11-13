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
  BookCopy,
  BarChart3,
  Users,
  LifeBuoy,
  Trophy,
  Settings,
  LogOut,
} from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';
import { useMedhaBot } from '@/context/medha-bot-context';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/issues', label: 'All Issues', icon: Flag },
  { href: '/report', label: 'Report Issue', icon: Megaphone },
  { href: '/case-studies', label: 'Case Studies', icon: BookCopy },
  { href: '/league', label: 'My League', icon: Trophy },
  { href: '/dashboard', label: 'Analytics', icon: BarChart3 },
  { href: '/community', label: 'Community', icon: Users },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { setMedhaOpen } = useMedhaBot();
  
  const isActive = (href: string) => {
    if (href === '/dashboard' && pathname === '/') return false;
    if (href === '/' && pathname !== '/') return false;
    return pathname.startsWith(href);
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
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={() => setMedhaOpen(true)}
              tooltip={{ children: 'Medha Support', side: 'right' }}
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
            <SidebarMenuButton tooltip={{ children: 'Logout', side: 'right' }}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
