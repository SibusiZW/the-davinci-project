import { ChatInterface } from "@/components/chat-interface";

export default async function ChatPage({ params }: PageProps<"/dashboard/[id]">) {
    const { id } = await params;

    return (
        <ChatInterface id={id}/>
    )
}