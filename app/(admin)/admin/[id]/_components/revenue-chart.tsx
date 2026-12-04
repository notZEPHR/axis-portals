'use client'

import SectionHeader from "@/components/section-header";
import {Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import CustomTooltip from "@/components/custom-tooltip";
import { useQuery } from "@tanstack/react-query";
// import {getMonthlyRevenue} from "@/lib/actions/dashboard/queries";
import {BarChartSkeleton} from "@/components/global-skeletons";
import { TrendingUp } from "lucide-react";

const RevenueChart = ({ userId, role }: { userId: string, role: string }) => {
    const getMonthlyRevenue = (userId: string, role: string) => {
        console.log(userId, role)
        return [{ rate: 0 }]
    }

    const {data: occupancyData = [], isLoading: loadingOccupancyData} = useQuery({
        queryKey: ["weekly-occupancy", userId],
        queryFn: () => getMonthlyRevenue(userId, role),
        enabled: !!userId,
        staleTime: 30 * 60 * 1000,
    });

    const hasData = !loadingOccupancyData && occupancyData.some((d) => d.rate > 0)

    return (
        <div className="lg:col-span-2 bg-card shadow-md styled-shape rounded-lg p-5">
            <SectionHeader title="Monthly Revenue" subtitle="For this year" />
            {loadingOccupancyData ? (
                <BarChartSkeleton />
            ) : !hasData ? (
                <div style={{ height: 210 }} className="flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mb-3">
                        <TrendingUp size={20} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm font-semibold text-foreground mb-1">No revenue data yet</p>
                    <p className="text-xs text-muted-foreground">
                        Payments will show your monthly revenue here
                    </p>
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={190}>
                    <BarChart data={occupancyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barSize={18}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                        <XAxis dataKey="day" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="rate" name="rate" fill="#214079" radius={[3, 3, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    )
}
export default RevenueChart