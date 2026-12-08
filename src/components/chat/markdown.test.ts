import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { Markdown } from "./markdown"

const render = (text: string) => {
  return renderToStaticMarkup(createElement(Markdown, { text }))
}

describe("Markdown", () => {
  it("renders a table", () => {
    const html = render("| Month | Amount |\n|---|---|\n| 2026-11 | 37 |")

    expect(html).toContain("<table")
    expect(html).toContain("<td")
  })

  it("renders a table row without a divider as text", () => {
    // A table header that is still streaming in, before its divider line
    const html = render("Here:\n\n| Month | Amount |")

    expect(html).not.toContain("<table")
    expect(html).toContain("| Month | Amount |")
  })

  it("renders a table row followed by text as a paragraph", () => {
    const html = render("| not a table |\nplain text")

    expect(html).toContain("| not a table |")
    expect(html).toContain("plain text")
  })
})
