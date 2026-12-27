"use client"

import * as React from "react"
import {
  ArrowUpIcon,
  Loader2,
} from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { useState } from "react";
import { useAction, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import { toast } from "./ui/toast";

export default function PromptInput() {
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false);
  const createConversation = useMutation(api.conversations.createConversation);
  const generateAgentResponse = useAction(api.ai.generateAgentResponse);
  const createMessage = useMutation(api.messages.createMessage);
  const router = useRouter();

  async function onSubmit(e: React.SubmitEvent) {
    e.preventDefault();

    setLoading(true);
    
    const conversationId = await createConversation({ title: input });
    const { res, statusCode } = await generateAgentResponse({ prompt: input, threadId: conversationId });
    
    if (statusCode === 200) {
      await createMessage({ conversationId: conversationId, aiMessage: res, humanMessage: input });
      setLoading(false);
      router.push(`/dashboard/${conversationId}`)
    } else {
      toast.add({
        type: "error",
        description: "Could not create chat"
      });

      return
    }

  }


  return (
    <div className="mx-auto w-full max-w-lg py-6">
      <form onSubmit={onSubmit}>
        <InputGroup>
          <InputGroupTextarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="p-3"
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton
              type="submit"
              size="icon-sm"
              variant="default"
              className="rounded-full"
              disabled={input.trim() === "" || loading}
              aria-label="Send"
            >
              {loading ? <Loader2 className="animate-spin"/> : <ArrowUpIcon />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}
