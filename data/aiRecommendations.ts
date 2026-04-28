import type { AIRecommendation } from "./types"

export const aiRecommendations: AIRecommendation[] = [
  {
    id: "ai-1",
    type: "channel_fit",
    title: "Move Pilar Cendoya's mobility flow into Soft Life / Reset",
    body: "AI recommends moving the new Pilar Cendoya mobility flow into Soft Life / Reset for Tuesday morning, where saved-ritual completion is currently 21% higher than Movement & Recovery.",
    rationale: "Soft Life / Reset has 0.81 completion vs Movement & Recovery 0.69 across the last seven mornings.",
    status: "suggested",
    confidence: 0.86,
    targetEntity: "prog-wellness-3",
    maturity: "demo_now",
  },
  {
    id: "ai-2",
    type: "auto_tag",
    title: "Auto-tag candidate · Sleep Stack · Soft Life",
    body: "Suggested tags: evening, sleep, partner-candle, low-impact, no-claims. Awaiting editorial confirm.",
    rationale: "Tag set inferred from transcript and partner brief; flagged 'no-claims' because of wellness/sleep adjacency.",
    status: "reviewed",
    reviewer: "Editorial · Naima",
    confidence: 0.92,
    targetEntity: "prog-wellness-4",
    maturity: "demo_now",
  },
  {
    id: "ai-3",
    type: "cta_match",
    title: "Pair Closet of Tobi with the London Tea & Trend RSVP",
    body: "AI recommends pairing the Closet of Tobi premiere with the London Tea & Trend pop-up RSVP — overlap on London Curious cluster is 64%.",
    rationale: "Cluster overlap (64%) and shared creator (Tobi Asare) suggest higher attribution than the default Cuento de Casa shop CTA.",
    status: "approved",
    reviewer: "Conversion · Daniela",
    confidence: 0.79,
    targetEntity: "prog-fashion-3",
    maturity: "phase_2",
  },
  {
    id: "ai-4",
    type: "schedule_gap",
    title: "Underprogrammed: Wednesday 6:00 PM, Wellness",
    body: "AI detected an underprogrammed Wednesday 6 PM block in Wellness — saves on evening wind-down content rose 31% week over week.",
    rationale: "Save-rate surface anomaly + no scheduled wellness program in 18:00–19:00 window.",
    status: "suggested",
    confidence: 0.74,
    targetEntity: "ch-wellness-reset",
    maturity: "phase_2",
  },
  {
    id: "ai-5",
    type: "audience_cluster",
    title: "New cluster forming: 'CDMX Table'",
    body: "A new audience cluster is forming around residency RSVPs and pantry saves in Mexico City. AI recommends a Sunday programming block to anchor it.",
    rationale: "31% growth in 14 days, 3,910 members, top conversions: residency RSVP + pantry saves.",
    status: "applied",
    reviewer: "Programming · Sandra",
    confidence: 0.88,
    targetEntity: "cl-cdmx-table",
    maturity: "phase_2",
  },
  {
    id: "ai-6",
    type: "stale_content",
    title: "Stale content alert · Brand Salon Soriano (re-promote)",
    body: "Brand Salon · Soriano No. 9 has not been promoted in 11 days but completion rate remains 54%. Recommend a re-promote in Friday's Now hero.",
    rationale: "Above-threshold completion + no recent promotion + active partner relationship.",
    status: "suggested",
    confidence: 0.81,
    targetEntity: "prog-beauty-4",
    maturity: "demo_now",
  },
  {
    id: "ai-7",
    type: "sponsor_report",
    title: "Sponsor report draft · Vesalia Botanicals (Q-spring)",
    body: "Draft Q-spring sponsor report for Vesalia: 41,300 watch-minutes, 1,840 CTA clicks, 220 RSVP attribution, top cluster Soft Life Builders.",
    rationale: "All metrics from cleared analytics events; AI assembled into the standard sponsor template. Awaiting human approval before send.",
    status: "reviewed",
    reviewer: "Partnerships · Luca",
    confidence: 0.91,
    targetEntity: "brand-vesalia",
    maturity: "later",
  },
  {
    id: "ai-8",
    type: "miojo_code",
    title: "Miojo Code review · Estuario Recovery",
    body: "Estuario Recovery's cold-plunge segment is awaiting a second clearance pass — claims phrasing and disclaimer placement flagged for editor.",
    rationale: "Wellness/recovery claim language requires manual editorial pass before partner adjacency is enabled.",
    status: "reviewed",
    reviewer: "Editorial · Ciarra",
    confidence: 0.83,
    targetEntity: "brand-estuario",
    maturity: "demo_now",
  },
  {
    id: "ai-9",
    type: "transcript_summary",
    title: "Transcript summary · Founder Notes · The Hospitality Layer",
    body: "Three-paragraph editor summary auto-generated from the transcript. Suggested pull-quote: \"The next era of brand-building is hospitality-shaped.\"",
    rationale: "Standard summary format; transcript ready, no clinical content to escalate.",
    status: "applied",
    reviewer: "Editorial · Ciarra",
    confidence: 0.94,
    targetEntity: "prog-signal-2",
    maturity: "demo_now",
  },
  {
    id: "ai-10",
    type: "moderation_triage",
    title: "Moderation triage · Tristan Aoki · Pantry submission",
    body: "Music in Tristan Aoki's pantry submission flagged as needing rights confirmation. Routed to creator with one-line clearance request.",
    rationale: "Music match against the rights catalog returned a 'needs_review' for one 38-second segment.",
    status: "suggested",
    confidence: 0.77,
    targetEntity: "cr-tristan",
    maturity: "demo_now",
  },
  {
    id: "ai-11",
    type: "channel_fit",
    title: "Promote 'Hosting Ritual · Sunday for Six' to Now hero on Saturday morning",
    body: "AI recommends promoting Hosting Ritual · Sunday for Six to the Now hero on Saturday between 9 and 11 AM — overlap with Cook/Host ritual cluster is 58%.",
    rationale: "Saturday Cook/Host ritual cluster shows highest save-to-RSVP conversion of the week.",
    status: "suggested",
    confidence: 0.72,
    targetEntity: "prog-food-4",
    maturity: "phase_2",
  },
  {
    id: "ai-12",
    type: "audience_cluster",
    title: "Underserved overlap: London Curious × Closet Rotators",
    body: "Two clusters overlap by 38% but only one program (Closet of Tobi) currently serves both. Recommend a second creator-closet program for the London circle.",
    rationale: "Cluster overlap analysis surfaced an underserved intersection with a strong creator candidate (Tobi Asare).",
    status: "suggested",
    confidence: 0.69,
    targetEntity: "cl-london-curious",
    maturity: "phase_2",
  },
]

export function maturityLabel(m: AIRecommendation["maturity"]) {
  switch (m) {
    case "demo_now":
      return "Demo now"
    case "phase_2":
      return "Phase 2"
    case "later":
      return "Later"
  }
}

export function statusLabel(s: AIRecommendation["status"]) {
  switch (s) {
    case "suggested":
      return "Suggested"
    case "reviewed":
      return "Reviewed"
    case "approved":
      return "Approved"
    case "rejected":
      return "Rejected"
    case "applied":
      return "Applied"
  }
}
