"use client"

import React, { useMemo, useState, useEffect, useRef, useCallback } from "react"

// --- Types ---
type Anchor = { percentile: number; marks: number }
type Shift = { id: string; label: string; difficulty: string; anchors: Anchor[] }

// --- Data: JEE Main 2026 Session 1 shift-wise anchors (unchanged) ---
const shifts: Shift[] = [
  {
    id: "jan21_s1",
    label: "January 21, 2026 - Shift 1 (9:00 AM - 12:00 PM)",
    difficulty: "Moderate",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.9, marks: 224 },
      { percentile: 99, marks: 158 },
      { percentile: 95, marks: 101 },
      { percentile: 93.24, marks: 89 },
      { percentile: 90, marks: 80 },
      { percentile: 80, marks: 60 },
      { percentile: 70, marks: 50 },
      { percentile: 50, marks: 35 },
      { percentile: 30, marks: 20 },
      { percentile: 10, marks: 10 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan21_s2",
    label: "January 21, 2026 - Shift 2 (3:00 PM - 6:00 PM)",
    difficulty: "Moderate-Easy",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.9, marks: 230 },
      { percentile: 99, marks: 174 },
      { percentile: 95, marks: 123 },
      { percentile: 93.24, marks: 111 },
      { percentile: 90, marks: 100 },
      { percentile: 80, marks: 75 },
      { percentile: 70, marks: 55 },
      { percentile: 50, marks: 35 },
      { percentile: 30, marks: 20 },
      { percentile: 10, marks: 10 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan22_s1",
    label: "January 22, 2026 - Shift 1 (9:00 AM - 12:00 PM)",
    difficulty: "Easy",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.9, marks: 243 },
      { percentile: 99, marks: 186 },
      { percentile: 95, marks: 129 },
      { percentile: 93.24, marks: 117 },
      { percentile: 90, marks: 105 },
      { percentile: 80, marks: 80 },
      { percentile: 70, marks: 60 },
      { percentile: 50, marks: 40 },
      { percentile: 30, marks: 25 },
      { percentile: 10, marks: 12 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan22_s2",
    label: "January 22, 2026 - Shift 2 (3:00 PM - 6:00 PM)",
    difficulty: "Moderate-Difficult",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.9, marks: 219 },
      { percentile: 99, marks: 153 },
      { percentile: 95, marks: 99 },
      { percentile: 93.24, marks: 88 },
      { percentile: 90, marks: 78 },
      { percentile: 80, marks: 58 },
      { percentile: 70, marks: 48 },
      { percentile: 50, marks: 33 },
      { percentile: 30, marks: 18 },
      { percentile: 10, marks: 8 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan23_s1",
    label: "January 23, 2026 - Shift 1 (9:00 AM - 12:00 PM)",
    difficulty: "Moderate",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.9, marks: 227 },
      { percentile: 99, marks: 166 },
      { percentile: 95, marks: 112 },
      { percentile: 93.24, marks: 101 },
      { percentile: 90, marks: 90 },
      { percentile: 80, marks: 70 },
      { percentile: 70, marks: 55 },
      { percentile: 50, marks: 38 },
      { percentile: 30, marks: 22 },
      { percentile: 10, marks: 10 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan23_s2",
    label: "January 23, 2026 - Shift 2 (3:00 PM - 6:00 PM)",
    difficulty: "Difficult",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.9, marks: 214 },
      { percentile: 99, marks: 152 },
      { percentile: 95, marks: 98 },
      { percentile: 93.24, marks: 88 },
      { percentile: 90, marks: 80 },
      { percentile: 80, marks: 60 },
      { percentile: 70, marks: 50 },
      { percentile: 50, marks: 34 },
      { percentile: 30, marks: 19 },
      { percentile: 10, marks: 9 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan24_s1",
    label: "January 24, 2026 - Shift 1 (9:00 AM - 12:00 PM)",
    difficulty: "Moderate",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.75, marks: 242 },
      { percentile: 99.5, marks: 184 },
      { percentile: 99, marks: 165 },
      { percentile: 95, marks: 103 },
      { percentile: 90, marks: 85 },
      { percentile: 80, marks: 65 },
      { percentile: 70, marks: 50 },
      { percentile: 50, marks: 35 },
      { percentile: 30, marks: 20 },
      { percentile: 10, marks: 10 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan24_s2",
    label: "January 24, 2026 - Shift 2 (3:00 PM - 6:00 PM)",
    difficulty: "Moderate-Difficult",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.75, marks: 243 },
      { percentile: 99.5, marks: 187 },
      { percentile: 99, marks: 170 },
      { percentile: 95, marks: 110 },
      { percentile: 90, marks: 90 },
      { percentile: 80, marks: 70 },
      { percentile: 70, marks: 55 },
      { percentile: 50, marks: 38 },
      { percentile: 30, marks: 22 },
      { percentile: 10, marks: 10 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan28_s1",
    label: "January 28, 2026 - Shift 1 (9:00 AM - 12:00 PM)",
    difficulty: "Moderate-Difficult",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.75, marks: 248 },
      { percentile: 99.5, marks: 196 },
      { percentile: 99, marks: 180 },
      { percentile: 95, marks: 118 },
      { percentile: 90, marks: 95 },
      { percentile: 80, marks: 75 },
      { percentile: 70, marks: 60 },
      { percentile: 50, marks: 40 },
      { percentile: 30, marks: 25 },
      { percentile: 10, marks: 12 },
      { percentile: 0, marks: 0 },
    ],
  },
  {
    id: "jan28_s2",
    label: "January 28, 2026 - Shift 2 (3:00 PM - 6:00 PM)",
    difficulty: "Difficult",
    anchors: [
      { percentile: 100, marks: 300 },
      { percentile: 99.75, marks: 244 },
      { percentile: 99.5, marks: 189 },
      { percentile: 99, marks: 173 },
      { percentile: 95, marks: 111 },
      { percentile: 90, marks: 90 },
      { percentile: 80, marks: 70 },
      { percentile: 70, marks: 55 },
      { percentile: 50, marks: 38 },
      { percentile: 30, marks: 22 },
      { percentile: 10, marks: 10 },
      { percentile: 0, marks: 0 },
    ],
  },
]

const TOTAL_CANDIDATES = 1_350_000
const JEE_ADVANCED_PERCENTILE_CUTOFF = 93
const STORAGE_KEY = "jee-rank-predictor-input"

// Course recommendation (UI-only: infer from marks range; no class detection)
type CourseId = "inception" | "interstellar" | "bounce_back"
const COURSE_MARKS_BREAKS = { inceptionMax: 95, interstellarMax: 195 } as const

function getRecommendedCourseId(marks: number): CourseId {
  if (marks <= COURSE_MARKS_BREAKS.inceptionMax) return "inception"
  if (marks <= COURSE_MARKS_BREAKS.interstellarMax) return "interstellar"
  return "bounce_back"
}

const COURSES: Record<
  CourseId,
  {
    name: string
    tagline: string
    features: string[]
    price: string
    originalPrice?: string
    offerLabel?: string
    link: string
    accent: string
  }
> = {
  inception: {
    name: "Inception – Recorded (Class 11)",
    tagline: "Recorded – Class 11",
    features: ["Recorded Modules", "DPPs", "Class Tests (CT)"],
    price: "₹10,000",
    link: "https://courses.acadxl.com/courses/Inception-67de2bc774dc6f52c6bb253e",
    accent: "border-l-4 border-blue-500",
  },
  interstellar: {
    name: "Interstellar – Recorded (Class 12)",
    tagline: "Recorded – Class 12",
    features: ["Recorded Modules", "DPPs", "Class Tests (CT)"],
    price: "₹10,000",
    link: "https://courses.acadxl.com/courses/Interstellar-class-12th-JEE-2026-67de31b6ac877d59b296d151",
    accent: "border-l-4 border-indigo-500",
  },
  bounce_back: {
    name: "Bounce Back – Super 60 (13th / Dropper)",
    tagline: "Premium offline/structured program",
    features: ["Best for Droppers / Serious Aspirants"],
    price: "₹70,000",
    originalPrice: "₹1,45,000",
    offerLabel: "Offer",
    link: "https://courses.acadxl.com/",
    accent: "border-l-4 border-red-500",
  },
}

const MICRO_COURSE_LINK = "https://acadxl.com/micro_Course"

// --- Helpers (unchanged) ---
function formatNumber(n: number): string {
  return n.toLocaleString("en-IN")
}

function interpolatePercentile(anchors: Anchor[], marksInput: number): number {
  const sorted = [...anchors].sort((a, b) => a.marks - b.marks)
  const marks = Math.max(0, Math.min(300, marksInput))

  if (marks === 300) return 100
  for (const a of sorted) if (a.marks === marks) return a.percentile

  for (let i = 0; i < sorted.length - 1; i++) {
    const low = sorted[i]
    const high = sorted[i + 1]
    if (marks >= low.marks && marks <= high.marks) {
      const span = high.marks - low.marks || 1
      const t = (marks - low.marks) / span
      const p = low.percentile + t * (high.percentile - low.percentile)
      return Math.max(0, Math.min(100, p))
    }
  }

  const lowest = sorted[0]
  if (marks < lowest.marks) {
    const second = sorted[1] ?? lowest
    const span = second.marks - lowest.marks || 1
    const t = span ? (marks - lowest.marks) / span : 0
    const p = lowest.percentile + t * (second.percentile - lowest.percentile)
    return Math.max(0, Math.min(100, p))
  }

  const highest = sorted[sorted.length - 1]
  if (marks > highest.marks) {
    const secondLast = sorted[sorted.length - 2] ?? highest
    const span = highest.marks - secondLast.marks || 1
    const t = span ? (marks - highest.marks) / span : 0
    let p = highest.percentile + t * (highest.percentile - secondLast.percentile)
    p = Math.min(99.9999, Math.max(highest.percentile, p))
    return p
  }

  return 0
}

function percentileToSingleRank(percentile: number): number {
  let rank = Math.round(((100 - percentile) / 100) * TOTAL_CANDIDATES) + 1
  if (percentile >= 99.9) rank = Math.max(1, Math.round(rank / 4.5))
  else if (percentile >= 99.5) rank = Math.max(1, Math.round(rank / 2.2))
  else if (percentile >= 99) rank = Math.max(1, Math.round(rank / 1.4))
  return Math.max(1, Math.min(TOTAL_CANDIDATES, rank))
}

function getOutlook(percentile: number, rank: number): string {
  if (percentile >= 99.5) return "Outstanding! Competitive for top IITs and premier branches."
  if (percentile >= 99) return "Excellent! Strong chance for top IITs and NITs CSE."
  if (percentile >= 97) return "Very strong! Good for top NITs/IIITs and IITs."
  if (percentile >= 95) return "Strong! Competitive for NITs with CSE and good IIITs."
  if (percentile >= 93) return "Strong chance for NITs with CSE and JEE Advanced qualification."
  if (percentile >= 90) return "Good scope for NITs and IIITs in multiple branches."
  if (percentile >= 80) return "Competitive for many NITs and state-level top colleges."
  if (percentile >= 70) return "Viable for several NITs and good state engineering colleges."
  if (percentile >= 50) return "Focus on improvement; strong scope with better preparation."
  return "Keep practicing; concept clarity and mocks will help improve rank."
}

function difficultyBadgeClass(diff: string): string {
  const d = diff.toLowerCase()
  if (d === "easy" || d === "moderate-easy") return "bg-green-500/15 text-green-700 border border-green-500/30"
  if (d === "difficult" || d === "moderate-difficult") return "bg-red-500/15 text-red-700 border border-red-500/30"
  return "bg-amber-500/20 text-amber-800 border border-amber-500/40"
}

// --- Course UI (no prediction logic) ---
type Course = (typeof COURSES)[CourseId]

/* Course card: guided next step, not ad — clean hierarchy, subtle emphasis */
function CourseCard({ course }: { course: Course }) {
  return (
    <div className={`acadxl-card bg-white overflow-hidden ${course.accent}`}>
      <div className="p-6 space-y-4">
        <h3 className="text-title text-base font-semibold text-[var(--color-text)]">{course.name}</h3>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{course.tagline}</p>
        <ul className="text-sm text-[var(--color-text)] space-y-2 leading-relaxed">
          {course.features.map((f) => (
            <li key={f} className="flex gap-2">
              <span className="text-[var(--color-primary)] shrink-0">•</span>
              {f}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-baseline gap-2 pt-1">
          {course.originalPrice && (
            <span className="text-sm text-[var(--color-text-muted)] line-through">{course.originalPrice}</span>
          )}
          <span className="text-lg font-semibold text-[var(--color-primary)]">{course.price}</span>
          {course.offerLabel && (
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Offer</span>
          )}
        </div>
        <a
          href={course.link}
          target="_blank"
          rel="noopener noreferrer"
          className="acadxl-btn-primary block w-full min-h-[44px] py-2.5 text-center text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:ring-offset-2"
        >
          View course
        </a>
      </div>
    </div>
  )
}

/* Micro course: subtle, not overpowering */
function MicroCourseUpsell() {
  return (
    <div className="pt-6 text-center border-t border-[var(--color-border-light)]">
      <p className="text-sm text-[var(--color-text-muted)] mb-2">Want to strengthen specific chapters instead?</p>
      <a
        href={MICRO_COURSE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-[var(--color-primary)] hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 rounded"
      >
        Explore Micro Courses
      </a>
    </div>
  )
}

// --- Component ---
export default function Page() {
  const [selectedShiftId, setSelectedShiftId] = useState<string>("")
  const [marksInput, setMarksInput] = useState<string>("")
  const [isCalculating, setIsCalculating] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [result, setResult] = useState<null | {
    percentile: number
    rank: number
    qualifiesAdvanced: boolean
    outlook: string
  }>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const predictTimeoutRef = useRef<number | null>(null)

  const selectedShift = useMemo(
    () => shifts.find((s) => s.id === selectedShiftId) ?? null,
    [selectedShiftId]
  )
  const marksNum = Number(marksInput)
  const isMarksValid = Number.isFinite(marksNum) && marksNum >= 0 && marksNum <= 300
  const recommendedCourseId = result && isMarksValid ? getRecommendedCourseId(marksNum) : null
  const recommendedCourse = recommendedCourseId ? COURSES[recommendedCourseId] : null

  // Restore from localStorage (UI only; no logic change)
  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
      if (raw) {
        const parsed = JSON.parse(raw) as { shift?: string; marks?: string }
        if (parsed.shift && shifts.some((s) => s.id === parsed.shift)) setSelectedShiftId(parsed.shift)
        if (parsed.marks !== undefined) setMarksInput(String(parsed.marks))
      }
    } catch {
      // ignore
    }
  }, [])

  // Persist to localStorage (UI only)
  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ shift: selectedShiftId || undefined, marks: marksInput || undefined })
      )
    } catch {
      // ignore
    }
  }, [selectedShiftId, marksInput])

  // Smooth scroll to result when result appears
  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [result])

  const handlePredict = useCallback(() => {
    if (!selectedShift || !isMarksValid) return
    if (predictTimeoutRef.current) clearTimeout(predictTimeoutRef.current)
    setIsCalculating(true)
    setResult(null)
    predictTimeoutRef.current = window.setTimeout(() => {
      const percentile = interpolatePercentile(selectedShift.anchors, marksNum)
      const rank = percentileToSingleRank(percentile)
      const qualifiesAdvanced = percentile >= JEE_ADVANCED_PERCENTILE_CUTOFF
      const outlook = getOutlook(percentile, rank)
      setResult({ percentile, rank, qualifiesAdvanced, outlook })
      setIsCalculating(false)
      predictTimeoutRef.current = null
    }, 320)
  }, [selectedShift, isMarksValid, marksNum])

  useEffect(() => () => { if (predictTimeoutRef.current) clearTimeout(predictTimeoutRef.current) }, [])

  const LOGO_URL = "https://www.acadxl.com/assets/images/AcadXl.png"

  // Short label for shift dropdown (e.g. "Jan 21, 2026 · Shift 1 (9:00 AM – 12:00 PM)")
  function shiftDisplayLabel(s: Shift): string {
    return s.label.replace(/^January/, "Jan").replace(" - ", " · ")
  }

  return (
    <div className="min-h-screen hero-pattern text-[var(--color-text)] antialiased flex flex-col">
      {/* Navbar: desktop horizontal, mobile hamburger */}
      <nav className="border-b border-[var(--color-border)]/80 bg-white/95 backdrop-blur-md sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="h-14 sm:h-16 flex items-center justify-between">
            <a href="https://acadxl.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 shrink-0 py-2">
              <img src={LOGO_URL} alt="AcadXL" className="h-7 sm:h-8 w-auto object-contain" width={100} height={32} />
            </a>
            {/* Desktop links */}
            <div className="hidden sm:flex items-center gap-6 text-sm">
              <a href="https://acadxl.com" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors font-medium py-2">
                Home
              </a>
              <a href="https://courses.acadxl.com" target="_blank" rel="noopener noreferrer" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors font-medium py-2">
                Courses
              </a>
              <a href="#get-prediction" className="text-white bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                Predict Rank
              </a>
            </div>
            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setNavOpen((o) => !o)}
              className="sm:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[var(--color-text)] hover:bg-[var(--color-border-light)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
              aria-expanded={navOpen}
              aria-label="Toggle menu"
            >
              {navOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
          {/* Mobile dropdown */}
          {navOpen && (
            <div className="sm:hidden py-3 border-t border-[var(--color-border)]/80">
              <div className="flex flex-col gap-1">
                <a href="https://acadxl.com" target="_blank" rel="noopener noreferrer" onClick={() => setNavOpen(false)} className="px-3 py-3 rounded-lg text-[var(--color-text)] hover:bg-[var(--color-border-light)] font-medium">
                  Home
                </a>
                <a href="https://courses.acadxl.com" target="_blank" rel="noopener noreferrer" onClick={() => setNavOpen(false)} className="px-3 py-3 rounded-lg text-[var(--color-text)] hover:bg-[var(--color-border-light)] font-medium">
                  Courses
                </a>
                <a href="#get-prediction" onClick={() => setNavOpen(false)} className="mx-3 mt-2 py-3 rounded-lg bg-[var(--color-primary)] text-white text-center font-semibold">
                  Predict Rank
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Two-column layout. Mobile: branding → form+rank → course. Desktop: left (branding+course), right (form+rank) */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 lg:py-14 min-h-0">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_auto] gap-10 lg:gap-14 items-start">
          {/* LEFT: Branding only — mobile order 1, desktop col 1 row 1 */}
          <div className="lg:sticky lg:top-24 space-y-8 order-1 lg:col-start-1 lg:row-start-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[var(--color-border)] px-4 py-2 text-xs font-medium text-[var(--color-text-muted)] shadow-sm">
              <svg className="w-4 h-4 text-[var(--color-primary)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Shift-wise normalization • Clear confidence bands
            </div>
            <div>
              <h1 className="text-display text-3xl sm:text-4xl lg:text-[2.5rem] tracking-tight text-[var(--color-text)]">
                JEE Main <br />Rank Predictor{" "}
                <span className="text-[var(--color-primary)]">2026</span>
              </h1>
              <p className="mt-4 text-[15px] sm:text-base text-[var(--color-text-muted)] max-w-md leading-relaxed">
                A modern, shift-aware estimate of rank and percentile— designed to help you understand where you stand, fast.
              </p>
            </div>
            <div className="hidden sm:grid gap-4 sm:grid-cols-1">
              <div className="acadxl-card bg-white p-5 flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                </div>
                <div>
                  <h3 className="text-title text-[15px] text-[var(--color-text)]">Know where you stand</h3>
                  <p className="text-sm text-[var(--color-text-muted)] mt-1 leading-relaxed">Shift-wise difficulty normalization to keep comparisons fair.</p>
                </div>
              </div>
              <div className="acadxl-card bg-white p-5 flex gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h3 className="text-title text-[15px] text-[var(--color-text)]">Simple & transparent</h3>
                  <p className="text-sm text-[var(--color-text-muted)] mt-1 leading-relaxed">Clear results with a confidence range, not a single scary number.</p>
                </div>
              </div>
            </div>
            
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-text-muted)]">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden />
                Trusted by JEE aspirants
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" aria-hidden />
                Based on shift analysis
              </li>
            </ul>
          </div>

          {/* RIGHT: Form + Rank/Percentile — mobile order 2, desktop col 2 spanning 2 rows */}
          <div className="space-y-6 min-w-0 order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2" id="get-prediction">
            <section className="acadxl-card form-card-gradient overflow-hidden border-[var(--color-border-light)]">
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-title text-lg text-[var(--color-text)]">Get your prediction</h2>
                  {/* <button type="button" className="shrink-0 w-6 h-6 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] hover:bg-[var(--color-border-light)] transition-colors" aria-label="More info">
                    <span className="text-xs font-semibold">i</span>
                  </button> */}
                </div>
                <p className="text-sm text-[var(--color-text-muted)]">Choose your shift, enter marks, and see an instant estimate.</p>
                <div className="space-y-2">
                  <label htmlFor="shift-select" className="block text-sm font-medium text-[var(--color-text)]">
                    Select your shift
                  </label>
                  <select
                    id="shift-select"
                    aria-label="Exam shift"
                    className="w-full min-h-[48px] px-4 py-3 border border-[var(--color-border)] rounded-[var(--input-radius)] bg-white text-[var(--color-text)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] transition-all"
                    value={selectedShiftId}
                    onChange={(e) => {
                      setSelectedShiftId(e.target.value)
                      setResult(null)
                    }}
                  >
                    <option value="">Choose your shift...</option>
                    {shifts.map((s) => (
                      <option key={s.id} value={s.id}>
                        {shiftDisplayLabel(s)}
                      </option>
                    ))}
                  </select>
                  {selectedShift && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {/* <span className="text-xs text-[var(--color-text-muted)]">Normalization factor: 1.02</span> */}
                      <span className="text-xs text-[var(--color-text-muted)]">Max marks: 300</span>
                      <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg ml-auto ${difficultyBadgeClass(selectedShift.difficulty)}`}>
                        {selectedShift.difficulty}
                      </span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="marks-input" className="block text-sm font-medium text-[var(--color-text)]">
                    Your marks (0-300)
                  </label>
                  <input
                    id="marks-input"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={300}
                    step={1}
                    placeholder="100"
                    className="w-full min-h-[48px] px-4 py-3 text-base font-medium border border-[var(--color-border)] rounded-[var(--input-radius)] bg-white text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] placeholder:text-[var(--color-text-muted)]/70 transition-all"
                    value={marksInput}
                    onChange={(e) => {
                      setMarksInput(e.target.value)
                      setResult(null)
                    }}
                  />
                  <p className="text-xs italic text-[var(--color-text-muted)]">Tip: if you&apos;re unsure, enter your expected score to explore ranges.</p>
                  {!isMarksValid && marksInput !== "" && (
                    <p className="text-sm text-red-600 font-medium" role="alert">
                      Enter a number between 0 and 300.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handlePredict}
                  disabled={!selectedShift || !isMarksValid || isCalculating}
                  className="acadxl-btn-primary w-full min-h-[52px] py-3 text-base disabled:bg-gray-300 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:ring-offset-2"
                  aria-busy={isCalculating}
                >
                  {isCalculating ? (
                    <span className="inline-flex items-center justify-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" aria-hidden />
                      Calculating…
                    </span>
                  ) : (
                    "Predict my rank →"
                  )}
                </button>
              </div>
            </section>

            {/* Rank & Percentile — right column only, full width of right on desktop */}
            {result && (
              <div ref={resultRef} className="result-fade-in w-full min-w-0" aria-live="polite">
                <section className="acadxl-card bg-white border-[var(--color-primary)]/10 overflow-hidden w-full" aria-labelledby="result-heading">
                  <div className="p-6 sm:p-8">
                    <h2 id="result-heading" className="text-title text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wider mb-4">Rank and percentile</h2>
                    <div className="text-center pb-6 border-b border-[var(--color-border-light)]">
                      <p className="text-xs sm:text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-widest">
                        Predicted Percentile
                      </p>
                      <p className="text-display text-4xl sm:text-5xl font-bold text-[var(--color-primary)] mt-2">
                        {result.percentile.toFixed(4)}%
                      </p>
                    </div>
                    <div className="py-6 border-b border-[var(--color-border-light)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-[var(--color-text-muted)]">Expected Rank</p>
                        <p className="text-title text-2xl sm:text-3xl font-semibold text-[var(--color-text)] mt-0.5">{formatNumber(result.rank)}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--color-text-muted)]">
                        <span>Among ~13.5L candidates</span>
                        {selectedShift && (
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-md ${difficultyBadgeClass(selectedShift.difficulty)}`}>
                            {selectedShift.difficulty}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="py-6 border-b border-[var(--color-border-light)] flex items-center gap-4">
                      <span
                        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${result.qualifiesAdvanced ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}
                        aria-hidden
                      >
                        {result.qualifiesAdvanced ? "✓" : "—"}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[var(--color-text-muted)]">JEE Advanced Qualification</p>
                        <p className={`text-base font-semibold mt-0.5 ${result.qualifiesAdvanced ? "text-emerald-700" : "text-rose-700"}`}>
                          {result.qualifiesAdvanced ? "Likely Eligible" : "Not Eligible"}
                        </p>
                      </div>
                    </div>
                    <div className="pt-6">
                      <p className="text-sm font-medium text-[var(--color-text-muted)]">Outlook</p>
                      <p className="text-[var(--color-text)] text-[15px] leading-relaxed mt-1.5 font-normal">
                        {result.outlook}
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Disclaimer */}
            <footer className="pt-2">
              <details className="group border border-[var(--color-border-light)] rounded-[var(--card-radius)] bg-white/80 overflow-hidden">
                <summary className="list-none cursor-pointer select-none px-4 py-3 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--color-primary)]/15">
                  <span className="inline-flex items-center gap-2">
                    <span className="text-[var(--color-border)] group-open:rotate-90 transition-transform inline-block">▸</span>
                    Disclaimer
                  </span>
                </summary>
                <div className="px-4 pb-3 pt-0 text-sm text-[var(--color-text-muted)] leading-relaxed">
                  This is an expert estimate based on shift analysis. Actual percentile/rank by NTA may vary slightly due to normalization.
                </div>
              </details>
            </footer>
          </div>

          {/* Course Recommendation — mobile order 3 (after form+rank), desktop col 1 row 2 (below branding) */}
          {result && recommendedCourse && (
            <div className="w-full space-y-3 result-fade-in order-3 lg:col-start-1 lg:row-start-2 lg:sticky lg:top-24" aria-live="polite">
              <h3 className="text-title text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wider">Course recommendation</h3>
              <CourseCard course={recommendedCourse} />
              <div className="mt-4">
                <MicroCourseUpsell />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer: visible on all viewports, improved layout */}
      <footer className="flex-shrink-0 border-t border-[var(--color-border)] bg-white/95 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-8">
            <div>
              <a href="https://acadxl.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center w-fit">
                <img src={LOGO_URL} alt="AcadXL" className="h-6 w-auto object-contain" width={80} height={24} />
              </a>
            </div>
            <div className="text-sm text-[var(--color-text-muted)] max-w-xs sm:text-right">
              JEE Main Rank Predictor 2026 · Trusted by JEE aspirants
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-[var(--color-border)]/80 text-center sm:text-left text-xs text-[var(--color-text-muted)]">
            © 2026 AcadXL.
          </div>
        </div>
      </footer>
    </div>
  )
}
