import {LayoutDashboard, Users, FolderOpen, Send, FileText ,Cog} from "lucide-react";

export { cn } from "cn"

export const getAdminNavItems = (id: string) => [
    { title: "Dashboard", url: `/admin/${id}`, icon: LayoutDashboard },
    { title: "Clients", url: `/admin/${id}/clients`, icon: Users },
    { title: "Projects", url: `/admin/${id}/projects`, icon: FolderOpen },
    { title: "Messages", url: `/admin/${id}/messages`, icon: Send },
    { title: "Invoices", url: `/admin/${id}/invoices`, icon: FileText },
    { title: "Settings", url: `/admin/${id}/settings`, icon: Cog },
];
