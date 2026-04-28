"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { watchTimeSeries, familyShare, cityHeat } from "@/data/analytics"
import { Eyebrow } from "@/components/ui/Eyebrow"

const tooltipStyle = {
  background: "#14181C",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 8,
  color: "#F4F4F4",
  fontSize: 12,
  padding: "8px 10px",
}

export function WatchTimeChart() {
  return (
    <div className="surface-ink rounded-lg p-5">
      <Eyebrow>Engagement · 7 days</Eyebrow>
      <h3 className="text-[15px] font-semibold mt-2">Watch-minutes, saves, and RSVPs</h3>
      <div className="mt-4 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={watchTimeSeries} margin={{ top: 6, right: 6, bottom: 4, left: -12 }}>
            <defs>
              <linearGradient id="g-watch" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1FB6B8" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#1FB6B8" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="g-rsvp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E68A3F" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#E68A3F" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="label" stroke="rgba(255,255,255,0.45)" tick={{ fontSize: 11 }} />
            <YAxis stroke="rgba(255,255,255,0.45)" tick={{ fontSize: 11 }} width={40} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area
              type="monotone"
              dataKey="watchTime"
              stroke="#1FB6B8"
              strokeWidth={2}
              fill="url(#g-watch)"
              name="Watch min"
            />
            <Area
              type="monotone"
              dataKey="rsvps"
              stroke="#E68A3F"
              strokeWidth={2}
              fill="url(#g-rsvp)"
              name="RSVPs"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function FamilyShareChart() {
  return (
    <div className="surface-ink rounded-lg p-5">
      <Eyebrow>Family share of attention</Eyebrow>
      <h3 className="text-[15px] font-semibold mt-2">Where the Miojo world is watching</h3>
      <div className="mt-4 h-[220px] flex items-center">
        <ResponsiveContainer width="60%" height="100%">
          <PieChart>
            <Pie
              data={familyShare}
              dataKey="value"
              nameKey="family"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              stroke="none"
            >
              {familyShare.map((d) => (
                <Cell key={d.family} fill={d.fill} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <ul className="flex-1 space-y-1.5">
          {familyShare.map((d) => (
            <li key={d.family} className="flex items-center gap-2.5 text-[12px] text-white/75">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.fill }} />
              <span className="flex-1">{d.family}</span>
              <span className="mono text-white/55">{d.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function CityHeatChart() {
  return (
    <div className="surface-ink rounded-lg p-5">
      <Eyebrow>City attribution · weekly</Eyebrow>
      <h3 className="text-[15px] font-semibold mt-2">Where attention turns into action</h3>
      <div className="mt-4 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={cityHeat} margin={{ top: 6, right: 6, bottom: 4, left: -12 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="city" stroke="rgba(255,255,255,0.45)" tick={{ fontSize: 11 }} />
            <YAxis stroke="rgba(255,255,255,0.45)" tick={{ fontSize: 11 }} width={32} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="weeklyActive" fill="#1FB6B8" radius={[4, 4, 0, 0]} name="Weekly active" />
            <Bar dataKey="attribution" fill="#E68A3F" radius={[4, 4, 0, 0]} name="Attribution %" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
