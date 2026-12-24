"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Authenticated, Unauthenticated } from "convex/react";
import IntroPage from "../page";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
    return (
        <>
            <Authenticated>
                <SidebarProvider>
                    <AppSidebar />

                    <SidebarInset>
                        <div className="flex p-2">
                            <SidebarTrigger />
                        </div>

                        <main className="p-4">
                            {children}
                        </main>
                    </SidebarInset>
                </SidebarProvider>
            </Authenticated>

            <Unauthenticated>
                <IntroPage />
            </Unauthenticated>
        </>
    )
}