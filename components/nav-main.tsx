"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { ChevronDownIcon, ChevronRightIcon, type LucideIcon } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  SidebarGroup, SidebarMenu, SidebarMenuItem, SidebarMenuButton,
  SidebarMenuSub, SidebarMenuSubItem, SidebarMenuSubButton, useSidebar,
} from "@/components/ui/sidebar"
import {Route} from "next";

type Item = {
  title: string
  url?: string
  icon: LucideIcon
  items?: { title: string; url: string }[]
}

const spring = { type: "spring", stiffness: 450, damping: 38 } as const

function ActiveBackdrop() {
  return (
      <>
        <motion.span
            layoutId="nav-pill"
            transition={spring}
            className="absolute inset-0 rounded-lg bg-muted shadow-sm"
        />

        <motion.span
            layoutId="nav-bar"
            transition={spring}
            className="absolute left-0 top-2.5 h-6 w-1 rounded-r-xl bg-foreground group-data-[collapsible=icon]:hidden"
        />
      </>
  )
}

const button =
    "relative z-10 h-10 rounded-lg px-3 font-medium text-muted-foreground transition-colors duration-200 " +
    "data-active:bg-transparent data-active:hover:bg-transparent " +
    "data-active:font-semibold data-active:text-foreground"

const itemClass = "h-10 group-data-[collapsible=icon]:h-8"

export function NavMain({ items }: { items: Item[] }) {
  const pathname = usePathname()
  const { isMobile, setOpenMobile } = useSidebar()

  const closeOnMobile = () => {
    if (isMobile) setOpenMobile(false)
  }

  return (
      <SidebarGroup className="px-2">
        <SidebarMenu className="gap-1">
          {items.map((item) => {
            const Icon = item.icon

            if (!item.items) {
              const active = pathname === item.url
              return (
                  <SidebarMenuItem key={item.title} className={itemClass}>
                    {active && <ActiveBackdrop />}
                    <SidebarMenuButton
                        render={<Link href={item.url as Route} onClick={closeOnMobile} />}
                        isActive={active}
                        tooltip={item.title}
                        className={button}
                    >
                      <Icon />
                      <span>{item.title}</span>
                      {active && <ChevronRightIcon className="ml-auto" />}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
              )
            }

            const groupActive = item.items.some((s) => pathname.startsWith(s.url))
            return (
                <Collapsible key={item.title} defaultOpen={groupActive} className="group/collapsible">
                  <SidebarMenuItem>
                    <div className={`relative ${itemClass}`}>
                      {groupActive && <ActiveBackdrop />}
                      <CollapsibleTrigger
                          render={
                            <SidebarMenuButton
                                isActive={groupActive}
                                tooltip={item.title}
                                className={button}
                            />
                          }
                      >
                        <Icon />
                        <span>{item.title}</span>
                        <ChevronDownIcon className="ml-auto transition-transform duration-200 group-data-[open]/collapsible:rotate-180" />
                      </CollapsibleTrigger>
                    </div>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items.map((sub) => (
                            <SidebarMenuSubItem key={sub.title}>
                              <SidebarMenuSubButton
                                  render={<Link href={sub.url as Route} />}
                                  isActive={pathname === sub.url}
                              >
                                <span>{sub.title}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
            )
          })}
        </SidebarMenu>
      </SidebarGroup>
  )
}