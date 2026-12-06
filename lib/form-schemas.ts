import {z} from "zod";

export const ClientSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1, "Name is required"),
    contact: z.string().nullable(),
    email: z.email("Email is required"),
    status: z.enum(["active", "inactive", "invited"]),
})