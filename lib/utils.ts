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

export const getAvatarUrl = (path?: string | null) => {
    if (!path) return "";

    const BASE = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/avatars`
    return `${BASE}/${path}`;
}

export const formatCurrency = (value: { amount: string }[] | string | number) => {
    const total = Array.isArray(value)
        ? value.reduce((sum, item) => sum + Number(item.amount), 0)
        : Number(value);

    if (isNaN(total)) return "TSh 0"

    if (Math.abs(total) >= 100_000_000) {
        const millions = Math.round(Math.abs(total) / 1_000_000)
        return `${total < 0 ? "-" : ""}TSh ${millions} Mil`
    }

    return total.toLocaleString("sw-TZ", {
        style: "currency",
        currency: "TZS",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    })
}

export const formatTimeAgo = (timestamp?: string | Date) => {
    if (!timestamp) return "";
    const now = new Date();
    const messageTime = new Date(timestamp);
    if (isNaN(messageTime.getTime())) {
        return typeof timestamp === "string" ? timestamp : "";
    }
    const diff = Math.floor(
        (now.getTime() - messageTime.getTime()) / 1000
    );
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
    if (diff < 2592000) {
        const days = Math.floor(diff / 86400);
        return `${days} day${days > 1 ? "s" : ""} ago`;
    }
    if (diff < 31536000) {
        const months = Math.floor(diff / 2592000);
        return `${months} month${months > 1 ? "s" : ""} ago`;
    }
    const years = Math.floor(diff / 31536000);
    return `${years} year${years > 1 ? "s" : ""} ago`;
};

type FormatDateOptions = {
    timeStyle?: Intl.DateTimeFormatOptions["timeStyle"];
}
export const formatDate = (date: Date | null, options?: FormatDateOptions) => {
    if (!date) return "-";

    const {timeStyle} = options ?? {};
    return new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        ...(timeStyle && {timeStyle}),
    }).format(new Date(date));
}