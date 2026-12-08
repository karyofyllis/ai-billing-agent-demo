import { Button } from "@/components/ui/button"

const SUGGESTIONS = [
  "Why is my bill higher this month?",
  "Γιατί ανέβηκε ο λογαριασμός μου;",
  "Show me the bill for 6900000002",
]

export interface IChatSuggestionsProps {
  onSelect: (text: string) => void
}

export function ChatSuggestions({ onSelect }: IChatSuggestionsProps) {
  return (
    <div className="flex flex-col items-start gap-2">
      <p className="text-muted-foreground">Try one of these:</p>
      {SUGGESTIONS.map((s) => (
        <Button key={s} variant="outline" onClick={() => onSelect(s)}>
          {s}
        </Button>
      ))}
    </div>
  )
}
