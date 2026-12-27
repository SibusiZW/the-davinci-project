"use client"

import * as React from "react"
import {
  CheckIcon,
  CopyIcon,
  ArrowUpIcon,
  Loader2
} from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useQuery, useAction, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "./ui/toast";

const reply = `Install Dialog, then open it from the gear button in \`site-header.tsx\`.



Wrap the button in a \`DialogTrigger\` and put the settings form in \`DialogContent\`. Focus moves into the dialog when it opens, and **Esc** closes it.`

export function ChatInterface({ id }: { id: string }) {
  const [copied, setCopied] = React.useState(false);
  const messages = useQuery(api.messages.fetchMessages, { conversationId: id });

  React.useEffect(() => {
    if (!copied) {
      return
    }

    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])
    
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const generateAgentResponse = useAction(api.ai.generateAgentResponse);
  const createMessage = useMutation(api.messages.createMessage);

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    setLoading(true);
    const { res, statusCode } = await generateAgentResponse({ prompt: input, threadId: id });

    if (statusCode === 200) {
      await createMessage({ conversationId: id, aiMessage: res, humanMessage: input });
      toast.add({
        type: "success",
        description: "response is ready"
      })
    } else {
      toast.add({
        type: "error",
        description: "Could not send message"
      });

      return
    }
    setLoading(false);
    setInput("");
    
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-8 py-6 text-sm">
      
      <div className="w-full h-[350px] p-6 border-none rounded-2xl overflow-y-auto relative [scrollbar-width:thin] [scrollbar-color:#CBB9A8_#DCC7BE] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-[#DCC7BE] [&::-webkit-scrollbar-thumb]:bg-[#CBB9A8] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb:hover]:bg-[#0B4F6C]">
        {messages?.map((m) => <div key={m._id}>
          <Message align="end">
              <MessageContent className="gap-2 mb-4">
              <Bubble align="end" variant="muted">
                  <BubbleContent>
                      {m.human}
                  </BubbleContent>
              </Bubble>
              </MessageContent>
          </Message>
          <Message>
              <MessageContent className="gap-2 mb-4">
              <ReactMarkdown
                  rehypePlugins={[rehypeKatex]}
                  remarkPlugins={[remarkGfm, remarkMath]}
              >
                  {m.ai}
              </ReactMarkdown>
              <MessageFooter className="px-0">
                  <MessageAction
                  label={copied ? "Copied" : "Copy"}
                  onClick={() => {
                      navigator.clipboard.writeText(m.ai)
                      setCopied(true)
                  }}
                  >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  </MessageAction>

              </MessageFooter>
              </MessageContent>
          </Message>
        
        </div>)}
      </div>

      <div className="mx-auto w-full max-w-lg py-6">
        <form onSubmit={handleSubmit}>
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

    </div>
  )
}

function MessageAction({
  label,
  children,
  ...props
}: React.ComponentProps<typeof Button> & { label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon-sm" aria-label={label} {...props}>{children}</Button>} />
      <TooltipContent>
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  )
}
