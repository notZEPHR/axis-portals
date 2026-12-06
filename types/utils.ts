import {Route} from "next";

export type Notification = {
    id: string;
    type: string;
    message: string;
    href: Route | string | null;
    time: string | Date;
    read: boolean;
}

export type ClientStatus = "active" | "inactive" | "invited";