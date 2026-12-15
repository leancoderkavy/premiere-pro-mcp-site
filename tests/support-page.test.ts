import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import sitemap from "@/app/sitemap"
import { analyticsPath } from "@/lib/onboarding-events"
import { siteNavigation } from "@/lib/site-navigation"
import {
  formatTeamWorkflowBrief,
  redactLocalPaths,
} from "@/app/support/team-workflow-brief-builder"

describe("/support sponsor and team workflow route", () => {
  it("registers /support in sitemap, navigation, and privacy-preserving analytics paths", () => {
    expect(analyticsPath("/support")).toBe("/support")
    expect(analyticsPath("/support/")).toBe("/support")

    const resourcesGroup = siteNavigation.find((group) => group.label === "Resources")
    expect(resourcesGroup?.links.some((link) => link.href === "/support/")).toBe(true)

    const urls = sitemap().map((entry) => entry.url)
    expect(urls).toContain("https://premiere-pro-mcp.com/support/")
  })

  it("redacts local POSIX, Windows, and UNC filesystem paths from team rollout briefs", () => {
    const raw =
      "Check /Users/editor/ClientShoots/cut.prproj and C:\\Projects\\Show\\timeline.prproj and \\\\NAS01\\Media\\spot"
    const cleaned = redactLocalPaths(raw)
    expect(cleaned).not.toContain("/Users/editor")
    expect(cleaned).not.toContain("C:\\Projects")
    expect(cleaned).not.toContain("\\\\NAS01")
    expect(cleaned).toContain("[redacted-local-path]")
    expect(cleaned).toContain("[redacted-network-path]")

    const brief = formatTeamWorkflowBrief({
      workflowFocus: "project-intake",
      seatRange: "4-10",
      assistants: ["Claude Desktop", "Cursor"],
      osMix: "mixed",
      goalNote: raw,
    })
    expect(brief).toContain("Premiere Pro MCP")
    expect(brief).toContain("Path-Redacted")
    expect(brief).toContain("Claude Desktop, Cursor")
    expect(brief).not.toContain("ClientShoots")
  })

  it("includes Buy Me a Coffee sponsor link without disallowed static claims", () => {
    const pageSource = fs.readFileSync(
      path.join(process.cwd(), "app/support/page.tsx"),
      "utf8",
    )
    expect(pageSource).toContain("https://buymeacoffee.com/leancoderkavy")
    expect(pageSource).not.toMatch(/never leave your computer/i)
    expect(pageSource).not.toMatch(/new Date\(\)\.toISOString/)
  })
})
