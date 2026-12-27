export default async function ChatPage({ params }: PageProps<"/dashboard/[id]">) {
    const { id } = await params;
}