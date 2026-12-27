"use client";

import DeleteButton from "@/components/delete-button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

export default function ViewChatsPage() {
    const conversations = useQuery(api.conversations.fetchConversations);

    return (
        <div className="p-4">
            <h1 className="text-3xl font-serif mb-4">View and manage conversations</h1>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {conversations?.map(c => <TableRow key={c._id}>
                        <TableCell>{c.title}</TableCell>
                        <TableCell>
                            <DeleteButton id={c._id}/>
                        </TableCell>
                    </TableRow>)}
                </TableBody>
                
            </Table>
        </div>
    )
}