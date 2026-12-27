"use client";
import type { Id } from "@/convex/_generated/dataModel";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Loader2, Trash } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";
import { toast } from "./ui/toast";

export default function DeleteButton({ id }: { id: Id<"conversations"> }) {
    const delConversation = useMutation(api.conversations.deleteConversation);
    const [loading, setLoading] = useState(false);

    async function handleDelete() {
        setLoading(true);
        await delConversation({ id });
        setLoading(false);
        toast.add({
            type: "success",
            description: "conversation deleted succesfully"
        });
    }

    return (
        <Dialog>
            <DialogTrigger>
                <Button variant={'ghost'}>
                    <Trash />

                </Button>
            </DialogTrigger>

            <DialogContent className={'text-center'}>
                <DialogTitle>Confirm deletion</DialogTitle>
                <Button variant={'destructive'}>
                    {loading ? <Loader2 className="animate-spin"/> : <><Trash /> Confirm deletion</>}
                </Button>

                <DialogDescription>This action is irreversible</DialogDescription>
            </DialogContent>
        </Dialog>
    )
}