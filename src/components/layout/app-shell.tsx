'use client';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { AppHeader } from '@/components/layout/app-header';
import { BotProvider } from '@/components/bot/bot-provider';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function AppShell({ children }: { children: React.ReactNode }) {
    const [isClient, setIsClient] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setIsClient(true);
    }, []);
    
    const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/register');

    if (!isClient) {
        return null;
    }
    
    if (isAuthRoute) {
        return <main className="flex min-h-screen w-full items-center justify-center bg-muted/40">{children}</main>;
    }


    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <AppHeader />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </SidebarInset>
            <BotProvider />
        </SidebarProvider>
    );
}
