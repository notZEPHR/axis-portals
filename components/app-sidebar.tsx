"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
// import { ClientSwitcher } from "@/components/client-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import {getAdminNavItems} from "@/lib/utils";

// This is sample data.
const user = { id:"1", firstName: "Zachariah", lastName: "Rodrick", email: "zachariahrodrick@gmail.com", image: "/images/avatar.jpg" }
const navItems = getAdminNavItems(user.id)

// const clients = [
//   { id:"10", name: "Rodrick Benjamin", email: "rodrickbenjamin@gmail.com" },
//   { id:"11", name: "Dorah Macha", email: "dorahmacha@gmail.com" },
//   { id:"12", name: "Owen Pallangyo", email: "owenpallangyo@gmail.com" },
// ]

{/*{loadingUser ? (*/}
{/*    <Skeleton className="h-6 w-44" />*/}
{/*) : (*/}
{/*    user?.store*/}
{/*)}*/}


export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className="gap-0 p-0">
            <div className="flex h-16 items-center border-b gap-2 px-4 font-semibold group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
                <div className="size-8 shrink-0 rounded-full bg-foreground" />
                <span className="truncate group-data-[collapsible=icon]:hidden">
                    Axis Portals
                </span>
            </div>

            {/*<div className="px-2 py-2">*/}
            {/*    <ClientSwitcher clients={clients} />*/}
            {/*</div>*/}
        </SidebarHeader>

      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>

      <SidebarFooter className="border-t p-2">
          <NavUser user={user}/>
        {/*{loadingUser ? (*/}
        {/*    <NavUserSkeleton />*/}
        {/*) : user ? (*/}
        {/*    <NavUser user={user}/>*/}
        {/*) : null}*/}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
