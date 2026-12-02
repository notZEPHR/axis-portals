import {dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
// import {IdleProvider} from "@/components/providers/idle-provider";
import SidebarWrapper from "./_components/sidebar-wrapper";

export default async function DashboardLayout(props: LayoutProps<"/">) {
    const queryClient = new QueryClient()

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {/*<IdleProvider>*/}
                <SidebarWrapper>
                    {props.children}
                </SidebarWrapper>
            {/*</IdleProvider>*/}
        </HydrationBoundary>
    );
}