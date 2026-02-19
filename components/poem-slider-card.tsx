"use client"

import { motion } from "framer-motion"
import { useState, useRef, useCallback } from "react"
import type { Poem } from "@/types/poem"

interface PoemSliderCardProps {
  poem: Poem
  isActive: boolean
  dragOffset: number
  index: number
  currentIndex: number
}

export function PoemSliderCard({ poem, isActive, dragOffset, index, currentIndex }: PoemSliderCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [showTopFade, setShowTopFade] = useState(false)
  const [showBottomFade, setShowBottomFade] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)
  const distance = index - currentIndex
  const parallaxOffset = dragOffset * (0.1 * (distance + 1))

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setShowTopFade(el.scrollTop > 8)
    setShowBottomFade(el.scrollTop + el.clientHeight < el.scrollHeight - 8)
  }, [])

  // Stop wheel events from bubbling to the slider when the card is scrollable
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (!isActive) return
      const el = scrollRef.current
      if (!el) return
      const atTop = el.scrollTop <= 0
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1
      const scrollingDown = e.deltaY > 0
      const scrollingUp = e.deltaY < 0
      // Only stop propagation if the card can scroll in that direction
      if ((scrollingDown && !atBottom) || (scrollingUp && !atTop)) {
        e.stopPropagation()
      }
    },
    [isActive],
  )

  return (
    <motion.div
      className="relative flex-shrink-0"
      animate={{
        scale: isActive ? 1 : 0.85,
        opacity: isActive ? 1 : 0.5,
        rotateY: distance * 5,
      }}
      transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
      style={{
        x: parallaxOffset,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="group relative overflow-hidden rounded-2xl"
        animate={{
          y: isHovered && isActive ? -10 : 0,
          boxShadow: isHovered && isActive
            ? "0 40px 80px -20px rgba(0,0,0,0.8)"
            : "0 20px 40px -10px rgba(0,0,0,0.5)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* Glassmorphism frame */}
        <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm" />

        {/* Poem content card */}
        <div className="relative h-[400px] w-[400px] overflow-hidden rounded-2xl p-3 md:h-[500px] md:w-[500px]">
          {/* Inner card with poem text */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            onWheel={handleWheel}
            className={`relative flex h-full w-full flex-col rounded-xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 md:p-8 poem-scroll ${
              isActive
                ? "overflow-y-auto scroll-smooth"
                : "overflow-hidden"
            }`}
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "rgba(255,255,255,0.15) transparent",
            }}
          >
            {/* Language badge */}
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white/40">
                {poem.language === "hi" ? "हिन्दी" : "English"}
              </span>
              <div className="flex gap-1">
                {poem.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/5 px-2 py-0.5 text-[9px] text-white/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Title */}
            <h2 className="font-serif text-xl font-bold text-white/90 md:text-2xl leading-tight">
              {poem.title}
            </h2>

            {/* Poet name */}
            <p className="mt-1 text-xs tracking-wide text-white/40">
              — {poem.poet}
            </p>

            {/* Divider */}
            <div className="my-4 h-px w-12 bg-gradient-to-r from-white/20 to-transparent" />

            {/* Poem lines */}
            <div className="flex-1 space-y-0.5 pr-1">
              {poem.lines.map((line, i) =>
                line.trim() === "" ? (
                  <div key={i} className="h-3" />
                ) : (
                  <p
                    key={i}
                    className={`text-white/75 leading-relaxed whitespace-pre-wrap ${
                      poem.language === "hi"
                        ? "text-[13px] md:text-[15px] leading-[1.9]"
                        : "text-[12px] md:text-[14px] leading-[1.8]"
                    }`}
                  >
                    {line}
                  </p>
                ),
              )}
              {/* Bottom spacer so last lines aren't hidden by fade */}
              <div className="h-6" />
            </div>
          </div>

          {/* Top fade – appears when scrolled down */}
          <motion.div
            className="pointer-events-none absolute inset-x-3 top-3 h-10 rounded-t-xl bg-gradient-to-b from-black/50 to-transparent"
            animate={{ opacity: showTopFade && isActive ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Bottom fade – scroll hint */}
          <motion.div
            className="pointer-events-none absolute inset-x-3 bottom-3 h-14 rounded-b-xl bg-gradient-to-t from-black/60 to-transparent"
            animate={{ opacity: showBottomFade && isActive ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Scroll indicator arrow */}
          {isActive && showBottomFade && (
            <motion.div
              className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 0.4, y: 0 }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 1 }}
            >
              <svg width="20" height="10" viewBox="0 0 20 10" fill="none" className="text-white/50">
                <path d="M2 2L10 8L18 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Reflection effect */}
      <motion.div
        className="absolute -bottom-20 left-3 right-3 h-20 overflow-hidden rounded-2xl opacity-20 blur-sm"
        style={{
          background: `linear-gradient(to bottom, rgba(255,255,255,0.1), transparent)`,
          transform: "scaleY(-1)",
        }}
        animate={{ opacity: isActive ? 0.15 : 0.05 }}
      />
    </motion.div>
  )
}
