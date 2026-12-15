"use client"

import { Building2, Check, Copy, Mail, ShieldCheck, TriangleAlert } from "lucide-react"
import { useMemo, useState } from "react"
import { TrackedLink } from "@/components/ui/tracked-link"
import { trackOnboardingEvent } from "@/lib/onboarding-events"
import { product } from "@/lib/product"

export type WorkflowFocus =
  | "project-intake"
  | "rough-cut-assembly"
  | "loudness-and-qc"
  | "multi-client-rollout"

export type TeamSeatRange = "1-3" | "4-10" | "10+"
export type OsMix = "macos" | "windows" | "mixed"
export type AssistantOption = "Claude Desktop" | "Cursor" | "Codex" | "Windsurf / other MCP client"

export type TeamWorkflowBriefInput = {
  workflowFocus: WorkflowFocus
  seatRange: TeamSeatRange
  assistants: AssistantOption[]
  osMix: OsMix
  goalNote: string
}

const workflowFocusOptions: { value: WorkflowFocus; label: string; detail: string }[] = [
  {
    value: "project-intake",
    label: "Project intake & handoff review",
    detail: "Standardize read-only project checks, bin conventions, and reviewable handoff reports.",
  },
  {
    value: "rough-cut-assembly",
    label: "Rough-cut assembly & timeline hygiene",
    detail: "Repeat predictable sequence setup, markers, and clip organization with human sign-off.",
  },
  {
    value: "loudness-and-qc",
    label: "Loudness, markers & QC checks",
    detail: "Pair structured audio level checks and review markers across edit bays.",
  },
  {
    value: "multi-client-rollout",
    label: "Multi-workstation MCP rollout",
    detail: "Deploy pinned npm package versions and signed connector installs across editors.",
  },
]

const seatRangeOptions: { value: TeamSeatRange; label: string }[] = [
  { value: "1-3", label: "1–3 editors" },
  { value: "4-10", label: "4–10 editors & AEs" },
  { value: "10+", label: "10+ workstations / facility" },
]

const assistantOptions: AssistantOption[] = [
  "Claude Desktop",
  "Cursor",
  "Codex",
  "Windsurf / other MCP client",
]

const osOptions: { value: OsMix; label: string }[] = [
  { value: "macos", label: "macOS" },
  { value: "windows", label: "Windows" },
  { value: "mixed", label: "Mixed macOS + Windows" },
]

const windowsPathPattern = /\b[A-Za-z]:\\[^\s,;]+/g
const uncPathPattern = /\\\\[^\s,;]+/g
const posixSensitivePathPattern =
  /(?:^|(?<=[\s("'`]))\/(?:Users|home|Volumes|mnt|var|tmp|private|etc|opt|Applications|Library)(?:\/[^\s,;)"'`]+)*/g

/**
 * Redacts filesystem paths and control whitespace before formatting a shareable brief
 * so editors do not accidentally copy local drive mounts or project directory trees.
 */
export function redactLocalPaths(raw: string): string {
  return raw
    .replace(windowsPathPattern, "[redacted-local-path]")
    .replace(uncPathPattern, "[redacted-network-path]")
    .replace(posixSensitivePathPattern, "[redacted-local-path]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 240)
}

export function formatTeamWorkflowBrief(input: TeamWorkflowBriefInput): string {
  const focus = workflowFocusOptions.find((item) => item.value === input.workflowFocus) ?? workflowFocusOptions[0]
  const seats = seatRangeOptions.find((item) => item.value === input.seatRange)?.label ?? input.seatRange
  const osLabel = osOptions.find((item) => item.value === input.osMix)?.label ?? input.osMix
  const selectedAssistants = input.assistants.length ? input.assistants.join(", ") : "To be decided"
  const safeGoal = redactLocalPaths(input.goalNote) || "None added (non-sensitive scope only)"

  return [
    "Premiere Pro MCP — Team & Facility Workflow Brief (Path-Redacted)",
    `Target package: ${product.name}@${product.version} (MIT open-source core, Premiere Pro ${product.premiereCompatibility})`,
    `Workflow priority: ${focus.label}`,
    `Seats / bay count: ${seats}`,
    `Assistant clients: ${selectedAssistants}`,
    `Operating systems: ${osLabel}`,
    `Non-sensitive workflow goal: ${safeGoal}`,
    "Safety posture: Start with read-only connection checks and copied test projects; keep client names, local paths, and confidential media excluded.",
  ].join("\n")
}

type CopyState = "idle" | "copied" | "unavailable"

export function TeamWorkflowBriefBuilder() {
  const [workflowFocus, setWorkflowFocus] = useState<WorkflowFocus>("project-intake")
  const [seatRange, setSeatRange] = useState<TeamSeatRange>("4-10")
  const [assistants, setAssistants] = useState<AssistantOption[]>(["Claude Desktop"])
  const [osMix, setOsMix] = useState<OsMix>("mixed")
  const [goalNote, setGoalNote] = useState("")
  const [copyState, setCopyState] = useState<CopyState>("idle")

  const formattedBrief = useMemo(
    () =>
      formatTeamWorkflowBrief({
        workflowFocus,
        seatRange,
        assistants,
        osMix,
        goalNote,
      }),
    [workflowFocus, seatRange, assistants, osMix, goalNote],
  )

  const mailtoHref = useMemo(() => {
    const subject = `Premiere Pro MCP Team Rollout Brief (${seatRange} seats)`
    return `mailto:leancoderk@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBrief)}`
  }, [formattedBrief, seatRange])

  function toggleAssistant(option: AssistantOption) {
    setCopyState("idle")
    setAssistants((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option],
    )
  }

  async function copyBrief() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable")
      await navigator.clipboard.writeText(formattedBrief)
      setCopyState("copied")
      trackOnboardingEvent("primary_cta_clicked", {
        location: "support_team_brief",
        destination: "copy_team_brief",
      })
      window.setTimeout(() => setCopyState("idle"), 2200)
    } catch {
      setCopyState("unavailable")
    }
  }

  return (
    <div className="border border-site-line bg-site-panel p-5 sm:p-8">
      <div className="flex items-start gap-3">
        <Building2 className="mt-1 h-5 w-5 shrink-0 text-site-accent" aria-hidden="true" />
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-site-text sm:text-2xl">
            Build a path-redacted rollout brief
          </h3>
          <p className="mt-2 max-w-2xl leading-7 text-site-muted">
            Stays in your browser with no account required. File paths pasted into the optional note field are automatically redacted before copying or emailing.
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-7">
        <fieldset>
          <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-site-accent">
            1. Workflow priority
          </legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {workflowFocusOptions.map((option) => {
              const selected = workflowFocus === option.value
              return (
                <label
                  key={option.value}
                  className={`block cursor-pointer rounded-lg border p-4 transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-site-accent ${
                    selected
                      ? "border-site-accent bg-site-accent/10"
                      : "border-site-line bg-site-bg hover:border-zinc-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="team-workflow-focus"
                    value={option.value}
                    checked={selected}
                    onChange={() => {
                      setWorkflowFocus(option.value)
                      setCopyState("idle")
                    }}
                    className="sr-only"
                  />
                  <span className="block font-semibold text-site-text">{option.label}</span>
                  <span className="mt-1 block text-sm leading-6 text-site-muted">{option.detail}</span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="grid gap-6 md:grid-cols-2">
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-site-accent">
              2. Workstations & seats
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {seatRangeOptions.map((option) => {
                const selected = seatRange === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSeatRange(option.value)
                      setCopyState("idle")
                    }}
                    className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                      selected
                        ? "border-site-accent bg-site-accent text-black"
                        : "border-site-line bg-site-bg text-site-text hover:border-zinc-600"
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-site-accent">
              3. Operating systems
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {osOptions.map((option) => {
                const selected = osMix === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setOsMix(option.value)
                      setCopyState("idle")
                    }}
                    className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                      selected
                        ? "border-site-accent bg-site-accent text-black"
                        : "border-site-line bg-site-bg text-site-text hover:border-zinc-600"
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </fieldset>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-site-accent">
            4. MCP clients in your bay
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {assistantOptions.map((option) => {
              const selected = assistants.includes(option)
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleAssistant(option)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                    selected
                      ? "border-site-accent bg-site-accent/15 text-site-text"
                      : "border-site-line bg-site-bg text-site-muted hover:border-zinc-600 hover:text-site-text"
                  }`}
                >
                  {selected ? <Check className="h-4 w-4 text-site-accent" aria-hidden="true" /> : null}
                  {option}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div>
          <label htmlFor="team-workflow-goal" className="block text-sm font-semibold uppercase tracking-[0.14em] text-site-accent">
            5. Optional non-sensitive goal note
          </label>
          <p className="mt-1 text-sm text-site-muted">
            Do not enter client names, talent names, or drive mounts. Local paths are stripped automatically.
          </p>
          <input
            id="team-workflow-goal"
            type="text"
            value={goalNote}
            maxLength={240}
            onChange={(event) => {
              setGoalNote(event.target.value)
              setCopyState("idle")
            }}
            placeholder="e.g., Standardize assistant editor bin checks and loudness notes across 6 bays"
            className="mt-3 w-full rounded-lg border border-site-line bg-site-bg px-4 py-3 text-sm text-site-text placeholder:text-zinc-500 focus:border-site-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 border-t border-site-line pt-7">
        <div className="flex items-center gap-2 text-sm font-medium text-site-accent">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Generated brief preview (stays local in your browser)</span>
        </div>
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg border border-site-line bg-site-bg p-4 text-sm leading-6 text-site-text">
          <code>{formattedBrief}</code>
        </pre>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyBrief}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-site-accent bg-site-accent px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent"
          >
            {copyState === "copied" ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            <span>{copyState === "copied" ? "Brief copied" : "Copy brief"}</span>
          </button>
          <TrackedLink
            href={mailtoHref}
            trackingLocation="support_team_brief"
            trackingDestination="email_inquiry"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-site-line bg-site-bg px-5 py-2.5 text-sm font-semibold text-site-text transition-colors hover:border-zinc-500 hover:bg-zinc-900"
          >
            <Mail className="h-4 w-4 text-site-accent" aria-hidden="true" />
            Email brief to maintainer
          </TrackedLink>
          <TrackedLink
            href={product.links.issues}
            target="_blank"
            rel="noopener noreferrer"
            trackingLocation="support_team_brief"
            trackingDestination="github_issues"
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-site-muted underline underline-offset-4 transition-colors hover:text-site-accent"
          >
            Open a public GitHub issue
          </TrackedLink>
        </div>
        {copyState === "unavailable" ? (
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-amber-200" role="status">
            <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            Clipboard copy is unavailable in this browser context. Select the brief text above and copy it manually.
          </p>
        ) : null}
      </div>
    </div>
  )
}
