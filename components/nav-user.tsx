"use client"

import Link from "next/link"
import { UserRound, LogOutIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar"
// import {useAuth} from "@/lib/context/auth-context";
import {useUIStore} from "@/lib/store/ui-store";
import {gooeyToast} from "@/components/ui/goey-toaster";
// import {getAvatarUrl} from "@/lib/utils";
// import {user} from "@/drizzle/schema/user-schema";

// type User = typeof user.$inferSelect

type User = { id: string, firstName: string, lastName: string, email: string, image?: string }

const UserInfo = ({ user }: { user: User })=> {
  const name = `${user?.firstName} ${user?.lastName}`

  return (
      <>
        <div className="relative">
          <Avatar className="size-9">
            {/*<AvatarImage src={getAvatarUrl(user.image)} alt={name} />*/}
            <AvatarImage src={user.image} alt={name} />
            <AvatarFallback>
              {name.trim().split(/\s+/).filter(Boolean).map((word) => word[0]).join("").toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="grid flex-1 text-left leading-tight">
          <span className="truncate text-sm font-semibold">{name}</span>
          <span className="truncate text-xs text-muted-foreground">{user.email}</span>
        </div>
      </>
  )
}

export const NavUser = ({ user }: { user: User }) => {
  const { isMobile, setOpenMobile } = useSidebar()
  // const { signOut } = useAuth();
  const signOut = async () => {
    return
  }

  const setIsSigningOut = useUIStore((state) => state.setIsSigningOut)

  const name = `${user?.firstName} ${user?.lastName}`

  const handleLogout = async () => {
    if (isMobile) setOpenMobile(false)
    setIsSigningOut(true)

    const signOutPromise = signOut()

    gooeyToast.promise(signOutPromise, {
      loading: "Signing out...",
      success: "Successfully signed out!",
      error: (error) => error instanceof Error ? error.message : "Something went wrong.",
    });

    try {
      await signOutPromise;
      window.location.href = "/sign-in";
    } catch (error) {
      setIsSigningOut(false)
      console.error(error);
    }
  }

  return (
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger
                render={
                  <SidebarMenuButton
                      size="lg"
                      className="gap-3 cursor-pointer group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:!justify-center group-data-[collapsible=icon]:overflow-visible"
                  />
                }
            >
              <div className="relative shrink-0 group-data-[collapsible=icon]:size-8">
                <Avatar className="size-9 group-data-[collapsible=icon]:!size-8">
                  {/*<AvatarImage src={getAvatarUrl(user?.image)} alt={name} />*/}
                  <AvatarImage src={user?.image} alt={name} />
                  <AvatarFallback className="group-data-[collapsible=icon]:text-xs">
                    {name.trim().split(/\s+/).filter(Boolean).map((word) => word[0]).join("").toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-sidebar bg-emerald-500" />
              </div>

              <div className="grid flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate capitalize text-sm font-semibold">{name}</span>
                <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                side="top"
                align="start"
                sideOffset={8}
                className="styled-shape rounded-lg w-(--anchor-width) min-w-56 bg-sidebar"
            >
              {/* header: avatar, name, email */}
              <div className="flex items-center gap-3 px-2 py-2">
                <UserInfo user={user} />
              </div>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                  render={<Link href={`/admin/${user.id}/profile`} onClick={() => isMobile && setOpenMobile(false)} />}
                  className="gap-2 cursor-pointer"
              >
                <UserRound />
                Profile
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem onClick={handleLogout} className="gap-2 cursor-pointer">
                <LogOutIcon />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
  )
}