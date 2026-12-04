"use client"

import * as React from "react"
import { Building2, CheckCircle, ChevronsUpDownIcon, PlusIcon } from "lucide-react"

// import { cn, getOrgAvatar } from "@/lib/utils"
import { cn } from "@/lib/utils"
import { useNetwork } from "@/components/providers/network-provider"
// import ClientForm from "@/app/(admin)/admin/clients/_components/client-form"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

interface Client {
  id: string
  name: string
  email: string
}

interface ClientSwitcherProps {
  clients: Client[]
  onClientChange?: (client: Client) => void
}

export function ClientSwitcher({ clients, onClientChange }: ClientSwitcherProps) {
  const { isMobile, setOpenMobile } = useSidebar()
  const { isOnline } = useNetwork()
  const [activeId, setActiveId] = React.useState<string | undefined>(clients[0]?.id)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  // Falls back to the first client, so it still works if clients load after mount
  const activeClient = clients.find((c) => c.id === activeId) ?? clients[0]

  const handleSwitch = (client: Client) => {
    setActiveId(client.id)
    if (isMobile) setOpenMobile(false)
    onClientChange?.(client)
  }

  return (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                      size="lg"
                      className="styled-shape rounded-lg bg-sidebar data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground cursor-pointer"
                  />
                }
            >
              <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-[11px] font-bold text-primary">
                {/*{getOrgAvatar(activeClient?.name ?? "No client")}*/}
              </div>
              <div className="grid min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate text-xs font-semibold text-sidebar-foreground">
                {activeClient?.name ?? "No clients yet"}
              </span>
                <span className="truncate text-[10px] text-muted-foreground">
                {activeClient?.email}
              </span>
              </div>
              <ChevronsUpDownIcon className="ml-auto size-3 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
                className="styled-shape w-60 rounded-lg p-1 shadow-2xl"
                align="start"
                side={isMobile ? "bottom" : "right"}
                sideOffset={4}
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel className="px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
                  Your clients
                </DropdownMenuLabel>

                {!clients.length ? (
                    <p className="px-2.5 py-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      No clients found
                    </p>
                ) : (
                    clients.map((client) => (
                        <DropdownMenuItem
                            key={client.id}
                            disabled={!isOnline}
                            onClick={() => handleSwitch(client)}
                            className={cn(
                                "gap-2.5 rounded-lg px-2.5 py-2 cursor-pointer",
                                client.id === activeClient?.id && "bg-muted/60"
                            )}
                        >
                          <div className="flex size-6 shrink-0 items-center justify-center rounded bg-primary/15 text-[10px] font-bold text-primary">
                            {/*{getOrgAvatar(client.name)}*/}
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="truncate text-xs font-medium text-foreground">
                              {client.name}
                            </p>
                            <p className="truncate text-[10px] text-muted-foreground">
                              {client.email}
                            </p>
                          </div>
                          {client.id === activeClient?.id && (
                              <CheckCircle size={12} className="shrink-0 text-primary" />
                          )}
                        </DropdownMenuItem>
                    ))
                )}
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuGroup>
                <DropdownMenuItem
                    onClick={() => setDialogOpen(true)}
                    className="gap-2 rounded-lg px-2.5 py-2 text-xs text-muted-foreground cursor-pointer"
                >
                  <PlusIcon size={11} /> New client
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Outside the dropdown, so the dialog isn't unmounted when the menu closes */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent className="styled-shape rounded-lg">
              <DialogHeader className="flex flex-row gap-3 pt-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 styled-shape">
                  <Building2 size={18} className="text-primary" />
                </div>
                <div className="leading-2">
                  <DialogTitle>New client</DialogTitle>
                  <DialogDescription>Add a client and send their invite</DialogDescription>
                </div>
              </DialogHeader>
              {/*<ClientForm onSave={() => setDialogOpen(false)} />*/}
            </DialogContent>
          </Dialog>
        </SidebarMenuItem>
      </SidebarMenu>
  )
}