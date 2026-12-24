"use client"

import * as React from "react"
import {
  ArrowUpIcon,
  PlusIcon,
} from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"


export default function PromptInput() {
  const [input, setInput] = React.useState("")


  function onSubmit(e: React.SubmitEvent) {
    e.preventDefault();
  }


  return (
    <div className="mx-auto w-full max-w-lg py-6">
      <form onSubmit={onSubmit}>
        <InputGroup>
          <InputGroupTextarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask the agent to change your code..."
            className="p-3"
          />
          <InputGroupAddon align="block-end">
            <InputGroupButton
              type="submit"
              size="icon-sm"
              variant="default"
              className="rounded-full"
              disabled={input.trim() === ""}
              aria-label="Send"
            >
              <ArrowUpIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}
