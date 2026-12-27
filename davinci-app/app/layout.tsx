import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import ConvexClientProvider from "@/components/convex-client-provider";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/toast";
import { Suspense } from "react";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "The DaVinci Project",
  description: "An AI agent for learning",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("antialiased", inter.className)}>
        <ClerkProvider>
          <Suspense fallback={null}>
            <ConvexClientProvider>
              {children}
              <Toaster />
            </ConvexClientProvider>
          </Suspense>
        </ClerkProvider>
      </body>
    </html>
  );
}
