'use client'

import { useState } from 'react'
import SearchInput from "@/components/search-input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import {Button} from "@/components/ui/button";
import {Edit2, Plus, Trash2, UserRound, UserRoundPen, Users} from "lucide-react";
import ExportButton from "@/components/export-button";
import { Badge } from "@/components/ui/badge";
import ClientForm from "./client-form";
// import {listClients} from "@/lib/actions/clients/queries";
// import {deleteClient} from "@/lib/actions/clients/mutations";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {Skeleton} from "@/components/ui/skeleton";
import InfoCard from "@/app/(admin)/admin/[id]/_components/info-card";
import DataTable from "@/components/data-table";
import Pagination from "@/app/(admin)/admin/[id]/_components/pagination";
import {
    AlertDialog, AlertDialogCancel,
    AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import {Spinner} from "@/components/ui/spinner";
import {gooeyToast} from "@/components/ui/goey-toaster";
import {useNetwork} from "@/components/providers/network-provider";
import FilterPills from "@/components/filter-pills";
import {CLIENT_FILTERS} from "@/constants/utils";
import {ClientStatus} from "@/types/utils";

const ClientsWrapper = () => {
    const [search, setSearch]           = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize]       = useState(10);
    const [deleteClientId, setDeleteClientId] = useState<string | undefined>(undefined);
    const [editClientId, setEditClientId] = useState<string | null>(null);
    const [isFormComplete, setIsFormComplete] = useState<boolean>(false);
    const [isEditFormComplete, setIsEditFormComplete] = useState<boolean>(false);
    const [dialog, setDialog] = useState(false);
    const [filter, setFilter] = useState("all");
    const {isOnline} = useNetwork()

    const userId = "1"

    const listClients = () => {
        return [
            { id: "1", name: "NMB Bank PLC",contact: "Meshack Benjamin", email: "meshack@example.com", projects: 1, status: "active" as ClientStatus },
            { id: "2", name: "Dorah Macha",contact: null, email: "dorah@example.com", projects: 5, status: "invited" as ClientStatus },
            { id: "3", name: "Room 87",contact: "Martin Mmanga", email: "martin@example.com", projects: 3, status: "inactive" as ClientStatus },
        ]
    }

    const {data: clients = [], isLoading: loadingClients, isFetching} = useQuery({
        queryKey: ["clients", userId],
        queryFn: () => listClients(),
        enabled: !!userId,
        staleTime: Infinity,
    })

    const filtered = clients.filter((client) => {
        const matchSearch = client.name.toLowerCase().includes(search.toLowerCase()) || client?.contact?.toLowerCase().includes(search.toLowerCase()) || client?.email?.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === "all" || client.status === filter
        return matchSearch && matchFilter
    });

    const totalPages     = Math.ceil(filtered.length / pageSize);
    const paginatedItems = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const deleteClient = async (clientId: string) => {
        return clientId
    }

    const queryClient = useQueryClient()
    const {mutate: deleteClientMutation, isPending: deletingClient} = useMutation({
        mutationKey: ["delete-client"],
        mutationFn: (clientId: string) => deleteClient(clientId),
        onSuccess: () => {
            setDeleteClientId(undefined)
            queryClient.invalidateQueries({queryKey: ["clients", userId]})
        }
    })

    const handleDeleteClient = (values: string) => {
        gooeyToast.promise(
            new Promise<void>((resolve, reject) => {
                deleteClientMutation(values, {
                    onSuccess: () => resolve(),
                    onError: (error) => reject(error),
                });
            }),
            {
                loading: "Deleting client...",
                success: "Client deleted successfully.",
                error: (error) =>
                    error instanceof Error
                        ? error.message
                        : "Failed to delete client",
            }
        );
    }

    return (
        <div>
            <div className="flex flex-col md:flex-row gap-3 mb-5 items-stretch md:items-center">
                <SearchInput search={search} setSearch={setSearch} placeholder="Search clients..." />
                <FilterPills filters={CLIENT_FILTERS} active={filter} onClick={setFilter}/>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
                    <ExportButton
                        headers={["Name", "Contact", "Email", "Projects", "Status"]}
                        rows={clients.map((p) => [
                            p.name,
                            p.contact ?? "",
                            p.email ?? "",
                            p.projects,
                            p.status,
                        ])}
                        filename="all_clients"
                        sheetName="clients"
                        className="w-full"
                    />
                </div>
                <Dialog open={dialog} onOpenChange={(open) => {
                    setDialog(open)
                    if (!open) setIsFormComplete(false)
                }}>
                    <DialogTrigger
                        render={
                            <Button disabled={!isOnline} className="flex items-center justify-center gap-2 px-4 py-2 bg-[#214079] hover:bg-[#1A3260] text-[#FFFFFF] styled-shape rounded-lg text-sm font-bold transition-colors shadow-sm md:ml-auto cursor-pointer active:scale-95 active:translate-y-0.5 active:shadow-sm">
                                <Plus size={14} /> New Client
                            </Button>
                        }
                    />
                    <DialogContent className="styled-shape rounded-lg">
                        {!isFormComplete && (
                            <DialogHeader className="flex flex-row gap-3 pt-3">
                                <div className="w-10 h-10 bg-[#214079]/15 styled-shape rounded-lg flex items-center justify-center">
                                    <UserRound size={18} className="text-[#214079]" />
                                </div>
                                <div className="leading-2">
                                    <DialogTitle>Add Client</DialogTitle>
                                    <DialogDescription>Add and manage clients</DialogDescription>
                                </div>
                            </DialogHeader>
                        )}
                        <ClientForm
                            mode="add"
                            onCompleteChange={setIsFormComplete}
                            onClose={() => setDialog(false)}
                        />
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mb-5">
                <InfoCard label="Total Clients" value={clients.length} loading={loadingClients}/>
                <InfoCard label="Active Clients" value={clients.filter((p) => p.status === "active").length} color="text-emerald-500" loading={loadingClients}/>
                <InfoCard label="Invited Clients" value={clients.filter((p) => p.status === "invited").length} color="text-amber-500" loading={loadingClients}/>
            </div>

            <DataTable
                headers={["Name", "Contact", "Projects", "Status", ""]}
                pagination={
                    filtered.length > 0 && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            pageSize={pageSize}
                            totalItems={filtered.length}
                            onPageChange={setCurrentPage}
                            onPageSizeChange={setPageSize}
                        />
                    )
                }
            >
                {(loadingClients || isFetching) ? (
                    Array.from({ length: pageSize }).map((_, index) => (
                        <tr key={index}>
                            <td className="px-4 py-3.5"><Skeleton className="h-5 w-28" /></td>
                            <td className="px-4 py-3.5"><Skeleton className="h-5 w-28" /></td>
                            <td className="px-4 py-3.5"><Skeleton className="h-5 w-20" /></td>
                            <td className="px-4 py-3.5"><Skeleton className="h-6 w-16 rounded-full" /></td>
                            <td className="px-4 py-3.5"><Skeleton className="h-5 w-5" /></td>
                        </tr>
                    ))
                ) : (
                    paginatedItems.map((client) => (
                        <tr key={client.id} className="hover:bg-muted/20 transition-colors group">
                            {/*<td className="px-4 py-3.5 text-xs text-muted-foreground whitespace-nowrap">{formatDate(new Date(client.date))}</td>*/}
                            <td className="px-4 py-3.5 text-sm font-semibold text-foreground">{client.name}</td>
                            <td className="px-4 py-3.5">
                                { client.contact ? (
                                    <>
                                        <p className="text-sm font-semibold text-foreground max-w-50 truncate">{client.contact}</p>
                                        <p className="text-[10px] text-muted-foreground font-mono truncate">{client.email}</p>
                                    </>
                                ) : (
                                    <p className="text-sm font-semibold text-foreground max-w-50 truncate">{client.email}</p>
                                )}
                            </td>
                            <td className="px-4 py-3.5 text-sm text-foreground whitespace-nowrap">
                                {client.projects}
                            </td>
                            <td className="px-4 py-3.5">
                                <Badge className={client.status === "active" ? "bg-emerald-500/10 text-emerald-500" : client.status === "invited" ? "bg-amber-500/10 text-amber-500" : "bg-zinc-500/10 text-zinc-500"}>
                                    {client.status}
                                </Badge>
                            </td>

                            <td className="px-4 py-3.5">
                                <div className="flex items-center gap-1 opacity:100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Dialog open={editClientId === client.id} onOpenChange={(open) => {
                                        setEditClientId(open ? client.id : null)
                                        if (!open) setIsEditFormComplete(false)
                                    }}>
                                        <DialogTrigger
                                            render={
                                                <Button variant="ghost" size="icon-sm" title="Edit" className="dark:hover:bg-foreground/10 cursor-pointer">
                                                    <Edit2 size={12} />
                                                </Button>
                                            }
                                        />
                                        <DialogContent>
                                            {!isEditFormComplete && (
                                                <DialogHeader className="flex flex-row gap-3 pt-3">
                                                    <div className="w-10 h-10 bg-[#214079]/15 styled-shape rounded-lg flex items-center justify-center">
                                                        <UserRoundPen size={18} className="text-[#214079]" />
                                                    </div>
                                                    <div className="leading-2">
                                                        <DialogTitle>Edit Client</DialogTitle>
                                                        <DialogDescription>Update client details</DialogDescription>
                                                    </div>
                                                </DialogHeader>
                                            )}
                                            <ClientForm
                                                mode="edit"
                                                onCompleteChange={setIsEditFormComplete}
                                                onClose={() => {
                                                    setEditClientId(null)
                                                    setIsEditFormComplete(false)
                                                }}
                                                defaultValues={
                                                    {
                                                        id: client.id,
                                                        name: client.name,
                                                        contact: client.contact,
                                                        email: client.email,
                                                        status: client.status,
                                                    }
                                                }
                                            />
                                        </DialogContent>
                                    </Dialog>

                                    <AlertDialog
                                        open={deleteClientId === client.id}
                                        onOpenChange={(open) => setDeleteClientId(open ? client.id : undefined)}
                                    >
                                        <AlertDialogTrigger
                                            render={
                                                <Button
                                                    variant="destructive" size="icon-sm" title="Delete" className="dark:hover:bg-destructive/10 cursor-pointer">
                                                    <Trash2 size={12} />
                                                </Button>
                                            }
                                        />
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Delete Client?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This permanently removes the client and cannot be undone.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel disabled={deletingClient} className="cursor-pointer">Cancel</AlertDialogCancel>
                                                <Button
                                                    disabled={deletingClient}
                                                    onClick={() => handleDeleteClient(client.id)}
                                                    className="bg-destructive text-white hover:bg-destructive/90 cursor-pointer"
                                                >
                                                    {deletingClient ? <Spinner className="h-4 w-4" /> : "Delete Client"}
                                                </Button>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </td>
                        </tr>
                    ))
                )}
            </DataTable>

            {(filtered.length === 0 && !loadingClients) && (
                <div className="text-center py-20">
                    <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Users size={22} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground mb-1">No clients found</p>
                    <p className="text-xs text-muted-foreground">Try adjusting your search or filters</p>
                </div>
            )}
        </div>
    );
}
export default ClientsWrapper