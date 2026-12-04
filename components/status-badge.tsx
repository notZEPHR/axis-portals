'use client'

import {Badge} from "@/components/ui/badge";
import {AlertTriangle, CheckCircle, RotateCwFadingClock, CircleQuestionMark, Lightbulb, Bug, Loader, CheckCheck, CircleX} from "lucide-react";

const StatysBadge = ({ status }: { status: string }) => {
    if (status === "change-request") return <Badge className="bg-amber-500/10 text-amber-600"><AlertTriangle size={9} />Change Request</Badge>;
    if (status === "waiting") return <Badge className="bg-amber-500/10 text-amber-600"><RotateCwFadingClock size={9} />Waiting</Badge>;
    if (status === "question") return <Badge className="bg-[#8162a6]/10 text-[#8162a6]"><CircleQuestionMark size={9} />Question</Badge>;
    if (status === "suggestion") return <Badge className="bg-[#5c74bd]/10 text-[#5c74bd]"><Lightbulb size={9} />Suggestion</Badge>;
    if (status === "bug") return <Badge className="bg-red-500/10 text-red-500"><Bug size={9} />Bug</Badge>;
    if (status === "in-progress") return <Badge className="bg-[#8162a6]/10 text-[#8162a6]"><Loader size={9} />In Progress</Badge>;
    if (status === "done") return <Badge className="bg-emerald-500/10 text-emerald-600"><CheckCircle size={9} />Done</Badge>;
    if (status === "acknowledged") return <Badge className="bg-[#5c74bd]/10 text-[#5c74bd]"><CheckCheck size={9} />Acknowledged</Badge>;
    if (status === "declined") return <Badge className="bg-red-500/10 text-red-500"><CircleX size={9} />Declined</Badge>;
}
export default StatysBadge