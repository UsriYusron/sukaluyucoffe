"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { Reveal } from "./reveal"

const collections = [
  {
    id: "all-time-brunch",
    name: "ALL TIME BRUNCH",
    image: "/modern-armchair-pillows.png",
    count: "8 pieces",
  },
  {
    id: "nusantara-cuisines",
    name: "NUSANTARA CUISINES",
    image: "/modular-cushion-bench.png",
    count: "6 pieces",
  },
  {
    id: "oriental-cuisines",
    name: "ORIENTAL CUISINES",
    image: "/cloud-white-sofa.png",
    count: "4 pieces",
  },
  {
    id: "western-cuisines",
    name: "WESTERN CUISINES",
    image: "/distressed-artistic-chair.png",
    count: "5 pieces",
  },
  {
    id: "soup-salad",
    name: "SOUP & SALAD",
    image: "/green-modular-loveseat.png",
    count: "7 pieces",
  },
  {
    id: "pasta-pizza",
    name: "PASTA & PIZZA",
    image: "/braided-rope-loveseat.png",
    count: "3 pieces",
  },
  {
    id: "rice-bowl",
    name: "RICE BOWL",
    image: "/colorful-patchwork-sofa.png",
    count: "4 pieces",
  },
  {
    id: "light-bites",
    name: "LIGHT BITES",
    image: "/minimalist-boucle-loveseat.png",
    count: "6 pieces",
  },
  {
    id: "dessert-pastries",
    name: "DESSERT & PASTRIES",
    image: "/abstract-artistic-sofa.png",
    count: "5 pieces",
  },
  {
    id: "signature-beverage",
    name: "SIGNATURE BEVERAGE",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
  {
    id: "classic-coffee",
    name: "CLASSIC COFFEE",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
  {
    id: "classic-mocktail",
    name: "CLASSIC MOCTAIL",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
  {
    id: "milk-based",
    name: "MILK BASED",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
  {
    id: "matcha-series",
    name: "MATCHA SERIES",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
  {
    id: "juice-smoothie",
    name: "JUICE & SMOOTHIE",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
  {
    id: "tea-series",
    name: "TEA SERIES",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
  {
    id: "artisan-tea",
    name: "ARTISAN TEA",
    image: "/textured-cream-loveseat.png",
    count: "8 pieces",
  },
]

export function CollectionStrip() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x = useTransform(scrollYProgress, [0, 1], [0, -100])

  const itemWidth = 320 // 320px (w-80) + 32px gap = 352px per item
  const totalWidth = collections.length * (itemWidth + 32) - 32 // subtract last gap
  const containerWidth = typeof window !== "undefined" ? window.innerWidth : 1200
  const maxDrag = Math.max(0, totalWidth - containerWidth + 48) // add padding

  return (
    <section ref={containerRef} className="py-20 lg:py-32 overflow-hidden">
      <div className="mb-12">
        <Reveal>
          <div className="container-custom text-center">
            <h2 className="text-neutral-900 mb-4 text-6xl font-normal">Menu List</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Explore our collection of menu options, each of which speaks uniquely in every bite about taste and philosophy.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="relative">
        <motion.div
          className="flex gap-8 px-6"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.1}
        >
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              className="flex-shrink-0 w-80 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                <motion.div
                  className="relative w-full h-full"
                  whileHover={{ filter: "blur(1px)" }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    fill
                    className="object-cover"
                    sizes="320px"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300" />
                </motion.div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-center text-white"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-3xl font-bold tracking-wider mb-2">{collection.name}</h3>
                    <p className="text-sm opacity-90">{collection.count}</p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm text-neutral-500">← Drag to explore collections →</p>
      </div>
    </section>
  )
}
