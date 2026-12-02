import type { Metadata } from "next";
import {Bebas_Neue, Geist, Geist_Mono, Inter} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import {OfflineBanner} from "@/components/network/offline-banner";
import {NetworkProvider} from "@/components/providers/network-provider";
import TanstackProvider from "@/components/providers/tanstack-provider";
// import {AuthProvider} from "@/lib/context/auth-context";
import {GooeyToaster} from "@/components/ui/goey-toaster";
import {TooltipProvider} from "@/components/ui/tooltip";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400"
})

export const metadata: Metadata = {
  title: "Axis Portals",
  description: "A web application that provides a client and admin portal for ease of access to project information",
  icons: {
    icon: "favicon.ico",
  }
};

export default function RootLayout(props: LayoutProps<"/">) {
  return (
      <html lang="en" className={cn("font-sans", inter.variable)} suppressHydrationWarning={true}>
      <body className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} antialiased`}>
      <NetworkProvider>
        <TanstackProvider>
          {/*<AuthProvider>*/}
            <TooltipProvider>
                <OfflineBanner/>
                {props.children}
            </TooltipProvider>
            <GooeyToaster position="top-right" duration={3000} showTimestamp={false} closeButton={true}/>
          {/*</AuthProvider>*/}
        </TanstackProvider>
      </NetworkProvider>
      </body>
      </html>
  );
}