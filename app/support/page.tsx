import { ArrowRight, CheckCircle2, Coffee, HeartHandshake, ShieldCheck, Users } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { PublicPage } from "@/components/site/public-page"
import { HomeLink } from "@/components/ui/home-link"
import { TrackedLink } from "@/components/ui/tracked-link"
import { product } from "@/lib/product"
import { pageMetadata } from "@/lib/seo"
import { TeamWorkflowBriefBuilder } from "./team-workflow-brief-builder"

const pageUrl = "https://premiere-pro-mcp.com/support/"
const buyMeACoffeeUrl = "https://buymeacoffee.com/leancoderkavy"

export const metadata: Metadata = pageMetadata({
  title: { absolute: "Sponsor Premiere Pro MCP & Scope Team Rollouts" },
  description:
    "Back MIT-licensed MCP for Adobe Premiere Pro via Buy Me a Coffee, or build a path-redacted rollout brief for your multi-editor team or post facility.",
  alternates: { canonical: "/support/" },
  keywords: [
    "Sponsor Premiere Pro MCP",
    "Premiere Pro MCP team rollout",
    "post production facility MCP workflow",
    "Premiere Pro automation support",
  ],
  openGraph: {
    title: "Sponsor Premiere Pro MCP & Scope Team Workflow Rollouts",
    description:
      "Support ongoing local-first Premiere Pro compatibility releases or prepare a path-redacted rollout brief for your team.",
    url: "/support/",
    type: "website",
    images: [
      {
        url: "/marketing/premiere-pro-mcp-social-square-v1.png",
        width: 1254,
        height: 1254,
        alt: "MCP for Adobe Premiere Pro — Sponsor and Team Rollouts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sponsor Premiere Pro MCP & Scope Team Workflow Rollouts",
    description:
      "Support ongoing local-first Premiere Pro compatibility releases or prepare a path-redacted rollout brief for your team.",
    images: ["/marketing/premiere-pro-mcp-social-square-v1.png"],
  },
})

const faqs = [
  {
    question: "Does sponsoring change the MIT license of Premiere Pro MCP?",
    answer:
      "No. The published npm package and signed CEP connector remain MIT-licensed open source with no account gate or per-edit fee. Sponsorships fund maintenance across new Adobe Premiere Pro releases.",
  },
  {
    question: "Does the Team Rollout Brief Builder transmit our project paths or media?",
    answer:
      "No. The brief builder formats text locally in your browser and redacts pasted filesystem paths before you copy or email the summary. Start every evaluation on a copied, non-sensitive test project.",
  },
  {
    question: "What can a scoped team or facility rollout cover?",
    answer:
      "Typical engagements cover pinning package versions across workstations, aligning Project Intake starter templates with your bay conventions, and reviewing connector setup across macOS and Windows teams.",
  },
  {
    question: "How do teams verify package identity before deploying to editors?",
    answer:
      `Verify that your team installs ${product.name}@${product.version} from leancoderkavy/premiere-pro-mcp and follows the setup guide before rolling out to production edit bays.`,
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      name: "Sponsor Premiere Pro MCP & Scope Team Rollouts",
      description:
        "Back MIT-licensed MCP for Adobe Premiere Pro via Buy Me a Coffee, or build a path-redacted rollout brief for your multi-editor team or post facility.",
      url: pageUrl,
      isPartOf: { "@id": "https://premiere-pro-mcp.com/#website" },
      about: { "@id": "https://premiere-pro-mcp.com/#software" },
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "MCP for Adobe Premiere Pro", item: "https://premiere-pro-mcp.com/" },
        { "@type": "ListItem", position: 2, name: "Sponsor & Teams", item: pageUrl },
      ],
    },
  ],
}

export default function SupportPage() {
  return (
    <PublicPage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main id="main-content" className="min-h-screen bg-site-bg text-site-text">
        <section className="border-b border-site-line px-5 pb-16 pt-14 sm:pb-24 sm:pt-20">
          <div className="mx-auto max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-site-muted">
              <HomeLink href="/" className="hover:text-site-accent">MCP for Adobe Premiere Pro</HomeLink>{" "}
              <span aria-hidden="true">/</span> Sponsor &amp; Teams
            </nav>
            <p className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-site-accent">
              Open-source core · Buy Me a Coffee &amp; team rollouts
            </p>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold tracking-[-0.045em] text-site-text sm:text-6xl">
              Back local-first Premiere automation—or <span className="text-site-accent">scope a team rollout.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-site-muted sm:text-xl">
              {product.name} v{product.version} stays free under the MIT license for solo editors and studios alike. Sponsor ongoing Premiere Pro {product.premiereCompatibility} compatibility work on Buy Me a Coffee, or generate a path-redacted rollout brief for your post team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TrackedLink
                href={buyMeACoffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                trackingLocation="support_hero"
                trackingDestination="buymeacoffee"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-site-accent px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <Coffee className="h-4 w-4" aria-hidden="true" />
                Sponsor via Buy Me a Coffee
              </TrackedLink>
              <a
                href="#team-brief"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-site-line bg-site-panel px-5 py-3 text-sm font-semibold text-site-text transition-colors hover:border-zinc-500 hover:bg-zinc-900"
              >
                Scope a team rollout
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 text-sm text-site-muted">
              No account gate · {product.coreToolCount} core tools ({product.defaultProfileToolCount} in the default profile) · macOS &amp; Windows
            </p>
          </div>
        </section>

        <section className="px-5 py-14 sm:py-20" aria-labelledby="paths-heading">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-site-accent">
                Three ways to engage
              </p>
              <h2 id="paths-heading" className="mt-4 text-3xl font-bold tracking-tight text-site-text sm:text-5xl">
                Free open-source core, direct sponsorship, or scoped facility setup.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <article className="flex flex-col justify-between border border-site-line bg-site-panel p-6 sm:p-7">
                <div>
                  <ShieldCheck className="h-6 w-6 text-site-accent" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-site-muted">
                    MIT Open-Source Core · $0
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-site-text">
                    Solo editors &amp; evaluation
                  </h3>
                  <p className="mt-3 leading-7 text-site-muted">
                    Full access to published {product.name}@{product.version} ({product.coreToolCount} core tools plus {product.uxpAdditionalToolCount} connected UXP tools) and local setup guides.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-6 text-site-detail">
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-site-accent" aria-hidden="true" />
                      <span>Works with Claude Desktop, Cursor, Codex, and Windsurf</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-site-accent" aria-hidden="true" />
                      <span>Signed CEP connector &amp; read-only first connection check</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/docs/"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-site-accent underline underline-offset-4 hover:text-site-text"
                >
                  Follow the install docs <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>

              <article className="flex flex-col justify-between border border-site-accent/60 bg-site-panel p-6 sm:p-7">
                <div>
                  <HeartHandshake className="h-6 w-6 text-site-accent" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-site-accent">
                    Direct Sponsor · One-time or monthly
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-site-text">
                    Back open-source maintenance
                  </h3>
                  <p className="mt-3 leading-7 text-site-muted">
                    Helps fund Adobe Premiere Pro point-release verification, Windows/macOS connector signing builds, and documented workflow expansions.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-6 text-site-detail">
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-site-accent" aria-hidden="true" />
                      <span>100% goes to the solo maintainer (leancoderkavy)</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-site-accent" aria-hidden="true" />
                      <span>Instant checkout on Buy Me a Coffee with no platform lock-in</span>
                    </li>
                  </ul>
                </div>
                <TrackedLink
                  href={buyMeACoffeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  trackingLocation="support_card"
                  trackingDestination="buymeacoffee"
                  className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-site-accent px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-white"
                >
                  <Coffee className="h-4 w-4" aria-hidden="true" />
                  Buy Me a Coffee
                </TrackedLink>
              </article>

              <article className="flex flex-col justify-between border border-site-line bg-site-panel p-6 sm:p-7">
                <div>
                  <Users className="h-6 w-6 text-site-accent" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-site-muted">
                    Teams &amp; Post Houses · Scoped
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-site-text">
                    Multi-bay workflow rollouts
                  </h3>
                  <p className="mt-3 leading-7 text-site-muted">
                    Tailored rollout planning for creative teams standardizing Project Intake policies, safe assistant defaults, and pinned MCP releases across edit bays.
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-6 text-site-detail">
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-site-accent" aria-hidden="true" />
                      <span>Custom Project Intake templates &amp; review checklists</span>
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-site-accent" aria-hidden="true" />
                      <span>Start directly below with a path-redacted brief</span>
                    </li>
                  </ul>
                </div>
                <a
                  href="#team-brief"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-site-accent underline underline-offset-4 hover:text-site-text"
                >
                  Configure team brief below <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        <section id="team-brief" className="border-y border-site-line bg-[#050506] px-5 py-14 sm:py-20" aria-labelledby="team-brief-heading">
          <div className="mx-auto max-w-4xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-site-accent">
              Team &amp; facility workflow brief builder
            </p>
            <h2 id="team-brief-heading" className="mt-4 text-3xl font-bold tracking-tight text-site-text sm:text-5xl">
              Scope a rollout without sharing private media or local paths.
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-site-muted">
              Select your bay size, assistant clients, and priority workflow to copy a concise brief or send it directly to the maintainer.
            </p>
            <div className="mt-8">
              <TeamWorkflowBriefBuilder />
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/project-intake/" className="inline-flex min-h-11 items-center text-site-accent underline underline-offset-4 hover:text-site-text">
                Try the Project Intake starter templates
              </Link>
              <Link href="/premiere-pro-collaboration-workflow/" className="inline-flex min-h-11 items-center text-site-accent underline underline-offset-4 hover:text-site-text">
                Compare solo vs team collaboration contexts
              </Link>
              <Link href="/facts/" className="inline-flex min-h-11 items-center text-site-accent underline underline-offset-4 hover:text-site-text">
                Inspect published product facts
              </Link>
            </div>
          </div>
        </section>

        <section className="px-5 py-14 sm:py-20" aria-labelledby="support-faq-heading">
          <div className="mx-auto max-w-4xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-site-accent">
              Frequently asked questions
            </p>
            <h2 id="support-faq-heading" className="mt-4 text-3xl font-bold tracking-tight text-site-text sm:text-5xl">
              Answers for sponsors and studio leads.
            </h2>
            <div className="mt-10 divide-y divide-zinc-800 border-y border-site-line">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="cursor-pointer list-none pr-8 font-medium text-site-text marker:content-none group-open:text-site-accent">
                    {faq.question}
                  </summary>
                  <p className="mt-3 max-w-3xl leading-7 text-site-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PublicPage>
  )
}
