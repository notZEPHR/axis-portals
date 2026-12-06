import {AlertTriangle, DollarSign, FolderOpen, Users} from "lucide-react";

export const getStats = () => {
    return [
        { key: "projects",   title: "Active Projects",  changeLabel: "vs last month", icon: FolderOpen,    accent: false, type: "currency" },
        { key: "clients",  title: "Active Clients", changeLabel: "vs last month", icon: Users,  accent: false, type: "currency" },
        { key: "revenue", title: "Monthly Revenue",       changeLabel: "vs last month", icon: DollarSign,    accent: false, type: "currency", signed: true },
        { key: "outstanding",  title: "Total Outstanding",  changeLabel: "vs last month",  icon: AlertTriangle, accent: false, type: "number" },
    ]
}

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

export const CLIENT_FILTERS = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
    { label: "Invited", value: "invited" },
]