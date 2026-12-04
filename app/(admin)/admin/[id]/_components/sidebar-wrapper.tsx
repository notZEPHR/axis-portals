'use client'

import React, {Suspense} from 'react';
import {SidebarInset, SidebarProvider, SidebarTrigger} from "@/components/ui/sidebar";
import {AppSidebar} from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList, BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import {useUIStore} from "@/lib/store/ui-store";
import PortalLoader from "@/components/portal-loader";
import {usePathname} from "next/navigation";
import NotificationDialog from "@/components/notification-dialog";

interface SidebarWrapperProps {
    children: React.ReactNode;
}

const SidebarWrapperContent = ({children}: SidebarWrapperProps) => {
    const isSigningOut = useUIStore((state) => state.isSigningOut);
    const pathname = usePathname();

    const pageName = pathname
        .split("/")
        .filter(Boolean)[2]
        ?.replace(/-/g, " ")
        .replace(/\b\w/g, (match) => match.toUpperCase()) ?? 'Dashboard';

    if (isSigningOut) {
        return (
            <PortalLoader text="Signing out" />
        )
    }

    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="h-svh overflow-hidden">
                <header className="flex h-16 shrink-0 shadow-md items-center justify-between gap-2 border-b bg-background px-4">
                    <div className="flex items-center gap-2">
                        <SidebarTrigger className="-ml-1" />
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4 my-auto"
                        />
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem>
                                    <BreadcrumbPage>{pageName}</BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>

                    <NotificationDialog />
                </header>
                <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}

const SidebarWrapper = (props: SidebarWrapperProps) => {
    return (
        <Suspense fallback={null}>
            <SidebarWrapperContent {...props} />
        </Suspense>
    )
}
export default SidebarWrapper