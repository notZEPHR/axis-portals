import { AnimatePresence, MotionDiv } from "@/components/lazy-motion"
import { Button } from "@/components/ui/button"
import {FieldGroup, Field, FieldSet, FieldLabel, FieldError} from "@/components/ui/field"
import {useNetwork} from "@/components/providers/network-provider";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import SuccessAnimation from "@/components/success-animation";
import {z} from "zod";
import { ClientSchema } from "@/lib/form-schemas";
import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import { useState } from "react";
import { gooeyToast } from "@/components/ui/goey-toaster";
import { Input } from "@/components/ui/input";
import {Spinner} from "@/components/ui/spinner";

export type ClientValues = z.input<typeof ClientSchema>

interface ClientFormProps {
    mode: "add" | "edit";
    defaultValues?: ClientValues;
    onCompleteChange?: (isComplete: boolean) => void;
    onClose?: () => void;
}

const ClientForm = ({ mode, defaultValues, onCompleteChange, onClose }: ClientFormProps) => {
    const { isOnline } = useNetwork();
    const [isComplete, setIsComplete] = useState(false)
    const userId = "1"

    const { control, handleSubmit, reset } = useForm<ClientValues>({
        resolver: zodResolver(ClientSchema),
        defaultValues: defaultValues ?? {
            name: "",
            contact: "",
            email: "",
            status: "active"
        },
    });

    const status = [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
        { value: "suspended", label: "Suspended" },
    ]

    const addClient = async (values: ClientValues, userId: string) => {
        return { values, userId }
    }

    const queryClient = useQueryClient()
    const { mutate: addClientMutation, isPending: addingClient } = useMutation({
        mutationKey: ["add-client"],
        mutationFn: (values: ClientValues) => addClient(values, userId),
        onSuccess: () => {
            setIsComplete(true);
            onCompleteChange?.(true);
            queryClient.invalidateQueries({ queryKey: ["clients", userId] });
        }
    })

    const handleAddClient = (values: ClientValues) => {
        gooeyToast.promise(
            new Promise<void>((resolve, reject) => {
                addClientMutation(values, {
                    onSuccess: () => resolve(),
                    onError: (error) => reject(error),
                });
            }),
            {
                loading: `Adding ${values.name}...`,
                success: `${values.name} added successfully`,
                error: (error) =>
                    error instanceof Error
                        ? error.message
                        : "Failed to add client",
            }
        );
    }

    const updateClient = async (values: ClientValues, userId: string) => {
        return { values, userId }
    }

    const {mutate: updateClientMutation, isPending: updatingClient} = useMutation({
        mutationKey: ["update-client"],
        mutationFn: (values: ClientValues) => updateClient(values, userId),
        onSuccess: () => {
            setIsComplete(true);
            onCompleteChange?.(true)
            queryClient.invalidateQueries({ queryKey: ["clients", userId]})
        }
    })

    const handleUpdateClient = (values: ClientValues) => {
        gooeyToast.promise(
            new Promise<void>((resolve, reject) => {
                updateClientMutation(values, {
                    onSuccess: () => resolve(),
                    onError: (error) => reject(error),
                });
            }),
            {
                loading: `Updating ${values.name}...`,
                success: "Client updated successfully",
                error: (error) =>
                    error instanceof Error
                        ? error.message
                        : "Failed to update client",
            }
        );
    }

    const onSubmit = (values: ClientValues) => {
        if (mode === "edit") return handleUpdateClient(values);
        handleAddClient(values)
    }

    const resetAll = () => {
        setIsComplete(false);
        onCompleteChange?.(false);
        reset(defaultValues);
    }
    return (
        <div className="max-h-[70vh] overflow-y-auto px-1 py-1">
            {!isComplete ? (
                <AnimatePresence>
                    <MotionDiv
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{duration: 0.3}}
                    >
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <FieldGroup>
                                <FieldSet>
                                    <Controller
                                        name="name"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <Field data-invalid={fieldState.invalid}>
                                                <FieldLabel
                                                    htmlFor="name"
                                                    className="text-xs font-semibold text-foreground mb-1.5 block uppercase tracking-wider"
                                                >
                                                    Client Name
                                                </FieldLabel>
                                                <Input
                                                    noRing
                                                    {...field}
                                                    value={field.value ?? ""}
                                                    type="text"
                                                    id="name"
                                                    className="w-full p-5 styled-shape rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#214079]/40 focus:border-[#214079] transition-all"
                                                    placeholder="Enter client name"
                                                    disabled={addingClient || updatingClient}
                                                    aria-label="name"
                                                    aria-invalid={fieldState.invalid}
                                                    aria-describedby={fieldState.invalid ? "name-error" : undefined}
                                                />
                                                {fieldState.invalid && (
                                                    <FieldError id="name-error" errors={[fieldState.error]} />
                                                )}
                                            </Field>
                                        )}
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Controller
                                            name="contact"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel
                                                        htmlFor="contact"
                                                        className="text-xs font-semibold text-foreground mb-1.5 block uppercase tracking-wider"
                                                    >
                                                        Contact Name
                                                    </FieldLabel>
                                                    <Input
                                                        noRing
                                                        {...field}
                                                        type="text"
                                                        value={field.value ?? ""}
                                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                                        id="contact"
                                                        className="w-full p-5 styled-shape rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#214079]/40 focus:border-[#214079] transition-all"
                                                        placeholder="Enter contact name"
                                                        disabled={addingClient || updatingClient}
                                                        aria-label="contact"
                                                        aria-invalid={fieldState.invalid}
                                                        aria-describedby={fieldState.invalid ? "contact-error" : undefined}
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError id="contact-error" errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            name="email"
                                            control={control}
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel
                                                        htmlFor="email"
                                                        className="text-xs font-semibold text-foreground mb-1.5 block uppercase tracking-wider"
                                                    >
                                                        Email
                                                    </FieldLabel>
                                                    <Input
                                                        noRing
                                                        {...field}
                                                        type="email"
                                                        id="email"
                                                        className="w-full p-5 styled-shape rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#214079]/40 focus:border-[#214079] transition-all"
                                                        placeholder="Enter contact/client email"
                                                        disabled={addingClient || updatingClient}
                                                        aria-label="email"
                                                        aria-invalid={fieldState.invalid}
                                                        aria-describedby={fieldState.invalid ? "demailate-error" : undefined}
                                                    />
                                                    {fieldState.invalid && (
                                                        <FieldError id="email-error" errors={[fieldState.error]} />
                                                    )}
                                                </Field>
                                            )}
                                        />
                                    </div>
                                    <Controller
                                        name="status"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <Field data-invalid={fieldState.invalid}>
                                                <FieldLabel
                                                    htmlFor="status"
                                                    className="text-xs font-semibold text-foreground mb-1.5 block uppercase tracking-wider"
                                                >
                                                    Staff Member
                                                </FieldLabel>
                                                <Select
                                                    items={status}
                                                    name="status"
                                                    value={field.value}
                                                    onValueChange={field.onChange}
                                                    disabled={addingClient || updatingClient}
                                                >
                                                    <SelectTrigger
                                                        id="status-trigger"
                                                        aria-invalid={fieldState.invalid}
                                                        className="cursor-pointer w-full p-5 h-13 styled-shape rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-[#214079]/40 focus:border-[#214079] transition-all"
                                                    >
                                                        <SelectValue placeholder="Select staff member"/>
                                                    </SelectTrigger>
                                                    <SelectContent alignItemWithTrigger={false} className="styled-shape rounded-lg">
                                                        <SelectGroup>
                                                            {status.map((item) => (
                                                                <SelectItem key={item.value} value={item.value} className="cursor-pointer">{item.label}</SelectItem>
                                                            ))}
                                                        </SelectGroup>
                                                    </SelectContent>
                                                </Select>
                                                {fieldState.invalid && (
                                                    <FieldError id="status-error" errors={[fieldState.error]} />
                                                )}
                                            </Field>
                                        )}
                                    />
                                </FieldSet>
                            </FieldGroup>
                            <Field className="flex flex-col items-end gap-3 pt-4">
                                <Button
                                    type="submit"
                                    disabled={addingClient || updatingClient || !isOnline}
                                    className="styled-shape rounded-lg w-full py-5 mt-6 bg-[#214079] hover:bg-[#1A3260] text-[#FFFFFF] font-bold text-sm transition-colors shadow-md shadow-[#214079]/20 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-95 active:translate-y-0.5 active:shadow-sm"
                                >
                                    {(addingClient || updatingClient) ? <Spinner className="h-5 w-5"/> : mode === "edit" ? "Save changes" : "Add client"}
                                </Button>
                                {!isOnline && (
                                    <p className="text-xs text-yellow-600 font-medium">
                                        You must be online to perform this action
                                    </p>
                                )}
                            </Field>
                        </form>
                    </MotionDiv>
                </AnimatePresence>
            ) : (
                <MotionDiv
                    initial={{opacity: 0, scale: 0.9}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{duration: 0.5}}
                    className="text-center py-10"
                >
                    <div className="inline-flex items-center justify-center">
                        <SuccessAnimation/>
                    </div>
                    <h2 className="text-2xl font-bold mb-2 text-ring">
                        {mode === "edit" ? "Client updated!" : "Client added!"}
                    </h2>
                    <p className="text-muted-foreground mb-6">
                        {mode === "edit"
                            ? "The client details have been updated."
                            : "The client details have been added. You can close this dialog or add another one."}
                    </p>
                    {mode === "add" ? (
                        <Button
                            className="styled-shape rounded-lg bg-ring hover:bg-[#1A3260] text-white text-sm transition-colors shadow-sm active:scale-95 active:translate-y-0.5 active:shadow-sm cursor-pointer"
                            onClick={resetAll}
                        >
                            Add Another
                        </Button>
                    ) : (
                        <Button
                            className="styled-shape rounded-lg bg-ring hover:bg-[#1A3260] text-white text-sm transition-colors shadow-sm active:scale-95 active:translate-y-0.5 active:shadow-sm cursor-pointer"
                            onClick={onClose}
                        >
                            Close
                        </Button>
                    )}
                </MotionDiv>
            )}
        </div>
    )
}
export default ClientForm
