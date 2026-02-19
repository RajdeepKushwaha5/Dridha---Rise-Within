"use client"

import { useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PoemSliderCard } from "./poem-slider-card"
import { NavigationDots } from "./navigation-dots"
import { poems } from "@/data/poems"
import { useSliderNavigation } from "@/hooks/use-slider-navigation"
import { useSliderDrag } from "@/hooks/use-slider-drag"
import { useSliderWheel } from "@/hooks/use-slider-wheel"

// Each poem gets a unique set of ambient colors
const POEM_COLORS: Record<number, string[]> = {
  1: ["#2d1b69", "#1a1a2e", "#0f3460"],   // वरदान माँगूँगा नहीं
  2: ["#1a3c40", "#0d2137", "#16213e"],    // गीत नया गाता हूँ
  3: ["#4a1a1a", "#2e1a1a", "#3d0c0c"],    // Roll the Dice
  4: ["#1a2e1a", "#162e16", "#0f3420"],    // If—
  5: ["#2e2a1a", "#3d3010", "#1a1a0f"],    // कदम मिलाकर चलना होगा
  6: ["#1a1a3d", "#0f0f2e", "#1e1040"],    // Invictus
  7: ["#3d1a2e", "#2e0f1a", "#400f30"],    // मत रुक, मत झुक, मत थक
  8: ["#1a2e2e", "#0f2020", "#163030"],    // The Road Not Taken
  9: ["#3d2e1a", "#2e2010", "#401a0f"],    // अग्निपथ
  10: ["#2e1a3d", "#200f2e", "#301040"],   // Still I Rise
  11: ["#1a3d2e", "#0f2e20", "#104030"],   // हिम्मत न हारना
  12: ["#2e2e1a", "#1e1e0f", "#303010"],   // Do Not Go Gentle
}

function getCurrentColors(poemId: number): string[] {
  return POEM_COLORS[poemId] || ["#1a1a2e", "#16213e", "#0f3460"]
}

export function PoemGallerySlider() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const { currentIndex, goToNext, goToPrev, goToSlide } = useSliderNavigation({
    totalSlides: poems.length,
    enableKeyboard: true,
  })

  const { isDragging, dragX, handleDragStart, handleDragMove, handleDragEnd } = useSliderDrag({
    onSwipeLeft: goToNext,
    onSwipeRight: goToPrev,
  })

  useSliderWheel({
    sliderRef,
    onScrollLeft: goToNext,
    onScrollRight: goToPrev,
  })

  const currentColors = getCurrentColors(poems[currentIndex]?.id)

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Animated ambient background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 30% 20%, ${currentColors[0]}66 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, ${currentColors[1]}66 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, ${currentColors[2]}44 0%, transparent 70%),
              linear-gradient(180deg, #0a0a0a 0%, #111111 100%)
            `,
          }}
        />
      </AnimatePresence>

      {/* Blur overlay */}
      <div className="absolute inset-0 backdrop-blur-3xl" />

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-white/90">Dridha</h1>
          <p className="text-xs tracking-widest text-white/40 uppercase">Rise Within</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md"
        >
          <span className="text-sm text-white/60">{String(currentIndex + 1).padStart(2, "0")}</span>
          <span className="text-white/30">/</span>
          <span className="text-sm text-white/40">{String(poems.length).padStart(2, "0")}</span>
        </motion.div>
      </header>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="relative flex h-full w-full cursor-grab items-center active:cursor-grabbing"
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <motion.div
          className="flex items-center gap-8 px-[calc(50vw-200px)] md:gap-16 md:px-[calc(50vw-250px)]"
          animate={{
            x: -currentIndex * (typeof window !== "undefined" && window.innerWidth > 768 ? 564 : 432) + dragX,
          }}
          transition={isDragging ? { duration: 0 } : { duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          {poems.map((poem, index) => (
            <PoemSliderCard
              key={poem.id}
              poem={poem}
              isActive={index === currentIndex}
              dragOffset={dragX}
              index={index}
              currentIndex={currentIndex}
            />
          ))}
        </motion.div>
      </div>

      {/* Navigation dots */}
      <NavigationDots total={poems.length} current={currentIndex} onSelect={goToSlide} colors={currentColors} />

      {/* Keyboard hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-8 hidden items-center gap-3 text-white/30 md:flex"
      >
        <kbd className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-xs">←</kbd>
        <kbd className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-xs">→</kbd>
        <span className="text-xs">navigate</span>
      </motion.div>
    </div>
  )
}
