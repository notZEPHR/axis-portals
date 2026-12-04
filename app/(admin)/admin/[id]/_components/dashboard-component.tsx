'use client'

import ProjectCategories from "./project-categories";
import RevenueChart from "./revenue-chart";
import StatCard from "./stat-card";
import AttentionTable from "./attention-table";
import {getStats} from "@/constants/utils";
// import {getDashboardData} from "@/lib/actions/dashboard/queries";
import { useQuery } from "@tanstack/react-query";
// import {useAuth} from "@/lib/context/auth-context";

const DashboardComponent = () => {
    // const { user } = useAuth()
    // const userId = user?.id

    const userId = "1"
    const role = "admin"

    const getDashboardData = (userId: string, role: string) => {
        return { userId, role }
    }

    const {data: _stat, isLoading: loadingStats} = useQuery({
        queryKey: ['stats'],
        queryFn: () => getDashboardData(userId, role),
        staleTime: 24 * 60 * 60 * 1000,
        enabled: !!userId
    })

    const stats = getStats()

    return (
        <div className="space-y-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats?.map((s) => {
                    const {key, ...rest} = s
                    // const live = stat?.[s.key as keyof typeof stat]
                    return (
                        <StatCard
                            key={s.title}
                            {...rest}
                            value={0}
                            pct={null}
                            direction="flat"
                            sentiment="neutral"
                            note="note"
                            loading={loadingStats}
                            // key={s.title}
                            // {...rest}
                            // value={live?.value ?? 0}
                            // pct={live?.pct ?? null}
                            // direction={live?.direction ?? "flat"}
                            // sentiment={live?.sentiment ?? "neutral"}
                            // note={live?.note}
                            // loading={loadingStats}
                        />
                    )
                })}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <RevenueChart userId={userId} role={role}/>
                <div className="bg-card shadow-md styled-shape rounded-lg p-5">
                    <ProjectCategories userId={userId} role={role}/>
                </div>
            </div>

            <AttentionTable userId={userId}/>
        </div>
    )
}
export default DashboardComponent