// Core domain types for Miojo TV demo data layer.

export type FamilySlug =
  | "beauty"
  | "wellness"
  | "fashion"
  | "food"
  | "cities"
  | "brand-worlds"
  | "creators"
  | "miojo-signal"

export type Ritual =
  | "morning-reset"
  | "get-ready"
  | "workday-break"
  | "cook-host"
  | "evening-wind-down"
  | "live-salon"
  | "weekend-city-guide"

export type SourceType =
  | "miojo_original"
  | "beauty_days_archive"
  | "partner_upload"
  | "creator_submission"
  | "youtube_embed"
  | "external_embed"
  | "mock_demo"

export type RightsStatus =
  | "owned"
  | "partner_approved"
  | "creator_licensed"
  | "embed_only"
  | "needs_review"
  | "mock_only"

export type MiojoCodeStatus = "approved" | "pending" | "needs_review" | "exempt"

export type ProgramStatus =
  | "live"
  | "loop"
  | "premiere"
  | "partner"
  | "members"
  | "scheduled"
  | "draft"
  | "review"

export type ConversionType =
  | "rsvp"
  | "join"
  | "shop"
  | "book"
  | "partner"
  | "save"
  | "subscribe"
  | "apply"
  | "inquire"

export interface ChannelFamily {
  id: string
  slug: FamilySlug
  name: string
  shortName: string
  description: string
  longDescription: string
  accent: "teal" | "gold" | "cream" | "live" | "fire"
  glyph: string
  primaryAudience: string
  primaryConversion: string
  subchannelCount: number
  followers: number
  city?: string
  featuredProgramId?: string
  curatorNote: string
}

export interface Channel {
  id: string
  familySlug: FamilySlug
  number: string // e.g., "01", "02-A"
  name: string
  description: string
  status: "active" | "draft" | "paused"
  type: "house" | "community" | "brand" | "creator" | "city" | "partner" | "signal"
  visibility: "public" | "members" | "demo"
  defaultCtaId?: string
  hostName?: string
  brandName?: string
  followers: number
}

export interface Program {
  id: string
  slug: string
  channelId: string
  familySlug: FamilySlug
  title: string
  description: string
  hostName?: string
  brandName?: string
  creatorName?: string
  curatorNote?: string
  sourceType: SourceType
  rightsStatus: RightsStatus
  miojoCode: MiojoCodeStatus
  status: ProgramStatus
  rituals: Ritual[]
  durationSeconds: number
  posterTone: "deep" | "warm" | "sage" | "rose" | "clay" | "ink" | "gold"
  ctaId?: string
  tags: string[]
  saves: number
  watchTime: number
  completion: number // 0..1
  premiereLabel?: string // e.g., "Premiere · Tonight 8 PM"
}

export interface ScheduleItem {
  channelId: string
  programId: string
  startMin: number // minutes from 00:00 today, 0..1439
  endMin: number
  label: ProgramStatus
}

export interface InterestCircle {
  id: string
  name: string
  familySlug: FamilySlug
  description: string
  members: number
  weeklyActive: number
  topRitual: Ritual
}

export interface CityCommunity {
  id: string
  name: string
  members: number
  upcomingEvents: number
  topInterests: string[]
  ambassadorOpen: boolean
  hostName: string
  featuredEvent: {
    title: string
    date: string
    venue: string
    rsvps: number
  }
}

export interface PartnerBrand {
  id: string
  name: string
  category: string
  packageTier: "test_learn" | "engagement_rights" | "strategic_multi" | "flagship_category"
  programsContributed: number
  watchTime: number
  ctaClicks: number
  rsvpAttribution: number
  status: "active" | "pilot" | "in_review"
  miojoCode: MiojoCodeStatus
  blurb: string
}

export interface Creator {
  id: string
  name: string
  category: string
  city: string
  audience: number
  programs: number
  topRitual: Ritual
  miojoCode: MiojoCodeStatus
  status: "active" | "in_review" | "guest_curator"
  blurb: string
}

export interface ConversionTarget {
  id: string
  label: string
  type: ConversionType
  detail: string
  family?: FamilySlug
  city?: string
  inventoryRemaining?: string
  trend: "up" | "flat" | "down"
}

export interface AnalyticsSeriesPoint {
  label: string
  watchTime: number
  saves: number
  rsvps: number
  ctaClicks: number
}

export interface AudienceCluster {
  id: string
  name: string
  size: number
  growth: number
  signature: string[]
  topFamily: FamilySlug
  topCity?: string
}

export interface AIRecommendation {
  id: string
  type:
    | "channel_fit"
    | "auto_tag"
    | "cta_match"
    | "schedule_gap"
    | "audience_cluster"
    | "stale_content"
    | "sponsor_report"
    | "miojo_code"
    | "transcript_summary"
    | "moderation_triage"
  title: string
  body: string
  rationale: string
  status: "suggested" | "reviewed" | "approved" | "rejected" | "applied"
  reviewer?: string
  confidence: number // 0..1
  targetEntity: string
  maturity: "demo_now" | "phase_2" | "later"
}

export interface MediaAsset {
  id: string
  programId: string
  sourceType: SourceType
  rightsStatus: RightsStatus
  duration: number
  uploader: string
  createdAt: string
  processingStatus: "ready" | "processing" | "needs_caption" | "failed"
  transcriptStatus: "ready" | "draft" | "missing"
  channelAssignment: string
  tags: string[]
}

export interface IntakeItem {
  id: string
  source: "partner_upload" | "creator_submission" | "external_link" | "beauty_days_archive" | "miojo_original"
  title: string
  contributor: string
  submittedAt: string
  status: "needs_review" | "miojo_code_pending" | "approved" | "rejected"
  rightsStatus: RightsStatus
  proposedFamily: FamilySlug
  notes: string
}
