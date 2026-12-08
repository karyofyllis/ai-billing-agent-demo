import { Fragment, ReactNode } from "react"
import { cn } from "@/lib/utils"

type TBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; lines: string[] }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }

const UL_ITEM = /^\s*[-*•]\s+/
const OL_ITEM = /^\s*\d+[.)]\s+/
const HEADING = /^#{1,6}\s+/
const TABLE_ROW = /^\s*\|.*\|\s*$/
const TABLE_DIVIDER = /^\s*\|?[\s:|-]+\|?\s*$/

const splitRow = (line: string) => {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim())
}

const parseBlocks = (text: string) => {
  const lines = text.split("\n")
  const blocks: TBlock[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (!line.trim()) {
      i++
      continue
    }

    if (HEADING.test(line)) {
      blocks.push({ type: "heading", text: line.replace(HEADING, "") })
      i++
      continue
    }

    if (TABLE_ROW.test(line) && TABLE_DIVIDER.test(lines[i + 1] ?? "")) {
      const header = splitRow(line)
      const rows: string[][] = []

      i += 2
      while (i < lines.length && TABLE_ROW.test(lines[i])) {
        rows.push(splitRow(lines[i]))
        i++
      }

      blocks.push({ type: "table", header, rows })
      continue
    }

    const listType = UL_ITEM.test(line)
      ? "ul"
      : OL_ITEM.test(line)
        ? "ol"
        : null

    if (listType) {
      const marker = listType === "ul" ? UL_ITEM : OL_ITEM
      const items: string[] = []

      while (i < lines.length && marker.test(lines[i])) {
        items.push(lines[i].replace(marker, ""))
        i++
      }

      blocks.push({ type: listType, items })
      continue
    }

    // Always take the current line, so a lone table row (e.g. a header still
    // streaming in, before its divider) can't stall the loop
    const paragraph: string[] = [line]
    i++

    while (
      i < lines.length &&
      lines[i].trim() &&
      !HEADING.test(lines[i]) &&
      !UL_ITEM.test(lines[i]) &&
      !OL_ITEM.test(lines[i]) &&
      !TABLE_ROW.test(lines[i])
    ) {
      paragraph.push(lines[i])
      i++
    }

    blocks.push({ type: "paragraph", lines: paragraph })
  }

  return blocks
}

// Supports **bold**, *italic* and `code`
const renderInline = (text: string) => {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g)

  return tokens.map((t, i) => {
    if (t.startsWith("**") && t.endsWith("**") && t.length > 4)
      return <strong key={i}>{t.slice(2, -2)}</strong>
    if (t.startsWith("`") && t.endsWith("`") && t.length > 2)
      return (
        <code
          key={i}
          className="rounded bg-background/60 px-1 font-mono text-[0.9em]"
        >
          {t.slice(1, -1)}
        </code>
      )
    if (t.startsWith("*") && t.endsWith("*") && t.length > 2)
      return <em key={i}>{t.slice(1, -1)}</em>
    return <Fragment key={i}>{t}</Fragment>
  })
}

const renderBlock = (block: TBlock, key: number): ReactNode => {
  switch (block.type) {
    case "heading":
      return (
        <p key={key} className="font-semibold">
          {renderInline(block.text)}
        </p>
      )

    case "paragraph":
      return (
        <p key={key}>
          {block.lines.map((l, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {renderInline(l)}
            </Fragment>
          ))}
        </p>
      )

    case "ul":
    case "ol": {
      const List = block.type
      const listClass = block.type === "ul" ? "list-disc" : "list-decimal"

      return (
        <List key={key} className={cn("flex flex-col gap-1 pl-5", listClass)}>
          {block.items.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </List>
      )
    }

    case "table":
      return (
        <div key={key} className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                {block.header.map((h, i) => (
                  <th key={i} className="py-1 pr-4 font-semibold">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b last:border-0">
                  {row.map((cell, c) => (
                    <td key={c} className="py-1 pr-4">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export interface IMarkdownProps {
  text: string
}

export function Markdown({ text }: IMarkdownProps) {
  const blocks = parseBlocks(text)

  return <div className="flex flex-col gap-2">{blocks.map(renderBlock)}</div>
}
