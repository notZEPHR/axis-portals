import DataTable from "@/app/(admin)/admin/[id]/_components/data-table";
import StatusBadge from "@/components/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import {useQuery} from "@tanstack/react-query";
import {SquareArrowUpRightExit, Package} from "lucide-react";
import {Button} from "@/components/ui/button";
import Pagination from "@/app/(admin)/admin/[id]/_components/pagination";
import {useState} from "react";

const AttentionTable = ({ userId }: { userId: string }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);

    const getAttentions = (userId: string) => {
        console.log(userId)
        return [
            { id: "1", status: "change-request", description: "Test Description 1", project: "Test Project 1" },
            { id: "2", status: "waiting", description: "Test Description 2", project: "Test Project 2" },
            { id: "3", status: "question", description: "Test Description 3", project: "Test Project 3" },
            { id: "4", status: "suggestion", description: "Test Description 4", project: "Test Project 4" },
            { id: "5", status: "bug", description: "Test Description 5", project: "Test Project 5" },
            { id: "6", status: "in-progress", description: "Test Description 6", project: "Test Project 6" },
            { id: "7", status: "done", description: "Test Description 7", project: "Test Project 7" },
            { id: "8", status: "acknowledged", description: "Test Description 8", project: "Test Project 8" },
            { id: "9", status: "declined", description: "Test Description 9", project: "Test Project 9" },
        ]
    }

    const { data = [], isLoading} = useQuery({
        queryFn:() => getAttentions(userId),
        queryKey: ["attentions"],
        enabled: !!userId,
        staleTime: 1000 * 60 * 5
    })

    const totalPages = Math.ceil(data.length / pageSize);
    const paginatedItems = data.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    return (
        <div>
            <DataTable
                headers={[
                    "Status",
                    "Description",
                    "Project",
                    ""
                ]}
                pagination={data.length > 0 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        pageSize={pageSize}
                        totalItems={data.length}
                        onPageChange={setCurrentPage}
                        onPageSizeChange={setPageSize}
                    />
                )}
            >
                {(isLoading && data.length === 0) ? (
                    Array.from({ length: 5 }).map((_, index) => (
                        <tr key={index}>
                            <td className="px-4 py-3.5"><Skeleton className="h-6 w-16 rounded-full" /></td>
                            <td className="px-4 py-3.5"><Skeleton className="h-5 w-28" /></td>
                            <td className="px-4 py-3.5"><Skeleton className="h-5 w-20" /></td>
                            <td className="px-4 py-3.5"><Skeleton className="h-5 w-5" /></td>
                        </tr>
                    ))
                ) : (
                    paginatedItems.map((item) => (
                        <tr key={item.id} className="hover:bg-muted/20 transition-colors group">
                            <td className="px-4 py-3.5"><StatusBadge status={item.status} /></td>
                            <td className="px-4 py-3.5 text-xs text-muted-foreground">{item.description}</td>
                            <td className="px-4 py-3.5 text-xs text-muted-foreground max-w-37.5 truncate">{item.project}</td>
                            <td className="px-4 py-3.5">
                                <div className="flex items-center gap-1 opacity:100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon-sm" title="Open" className="dark:hover:bg-foreground/10 cursor-pointer">
                                        <SquareArrowUpRightExit size={12} />
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))
                )}
            </DataTable>
            {(data.length === 0 && !isLoading) && (
                <div className="text-center py-20">
                    <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Package size={22} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground mb-1">Nothing needs attention at the moment</p>
                    <p className="text-xs text-muted-foreground">Try adjusting your search or filter</p>
                </div>
            )}
        </div>
    )
}
export default AttentionTable
