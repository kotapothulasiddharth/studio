'use client';
import React from 'react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { CircleUser, Home, LogOut, Settings, BarChart, LifeBuoy } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { currentUser } from '@/lib/data';
import { ThemeSwitch } from '../theme-switch';
import { YuktiBotIcon } from '../icons/yukti-bot-icon';

function getBreadcrumbs(pathname: string) {
    const paths = pathname.split('/').filter(p => p);
    const breadcrumbs = paths.map((path, index) => {
        const href = '/' + paths.slice(0, index + 1).join('/');
        const name = path.charAt(0).toUpperCase() + path.slice(1);
        return { href, name };
    });
    return breadcrumbs;
}

export function AppHeader() {
  const pathname = usePathname();
  const breadcrumbs = getBreadcrumbs(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <SidebarTrigger className="md:hidden" />
      
      <Breadcrumb className="hidden md:flex">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">
                <Home className="h-4 w-4" />
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.href}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {index === breadcrumbs.length - 1 ? (
                  <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={crumb.href}>{crumb.name}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      
      <div className="relative ml-auto flex-1 md:grow-0">
        <ThemeSwitch />
      </div>
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
            <Avatar>
              <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} data-ai-hint={currentUser.avatarHint} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{currentUser.name}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link href="/profile" className='flex items-center gap-2 w-full'>
                <CircleUser /> Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link href="/league" className='flex items-center gap-2 w-full'>
                <BarChart /> League
            </Link>
          </DropdownMenuItem>
           <DropdownMenuItem>
            <div className='flex items-center gap-2 w-full'>
             <YuktiBotIcon className="h-4 w-4" /> YUKTI Assistant
            </div>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <div className='flex items-center gap-2 w-full'>
                <LifeBuoy /> Medha Support
            </div>
          </DropdownMenuItem>
           <DropdownMenuItem>
            <div className='flex items-center gap-2 w-full'>
                <Settings /> Settings
            </div>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link href="/login" className='flex items-center gap-2 w-full'>
                <LogOut /> Logout
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
