import { useState } from "react"
import { SendIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export interface IChatComposerProps {
  onSend: (text: string) => void
  disabled?: boolean
}

export function ChatComposer({ onSend, disabled = false }: IChatComposerProps) {
  const [input, setInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim() || disabled) return

    onSend(input)
    setInput("")
  }

  return (
    <CardFooter>
      <form className="flex w-full gap-2" onSubmit={handleSubmit}>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          aria-label="Message"
        />
        <Button type="submit" disabled={disabled || !input.trim()}>
          <SendIcon data-icon="inline-start" />
          Send
        </Button>
      </form>
    </CardFooter>
  )
}
