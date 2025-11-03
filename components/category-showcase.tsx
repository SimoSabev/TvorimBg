"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { Palette, Gem, Shirt, Home, Utensils, Gift } from "lucide-react"

const categories = [
  {
    name: "Керамика",
    icon: Utensils,
    image: "/bulgarian-traditional-ceramic-pottery-and-dishes.jpg",
    count: 234,
    gradient: "from-rose/90 via-terracotta/90 to-coral/90",
  },
  {
    name: "Бижута",
    icon: Gem,
    image: "/handmade-bulgarian-jewelry-silver-and-gemstones.jpg",
    count: 189,
    gradient: "from-mint/90 via-sage/90 to-accent/90",
  },
  {
    name: "Текстил",
    icon: Shirt,
    image: "/bulgarian-traditional-textile-weaving-colorful-fab.jpg",
    count: 156,
    gradient: "from-ochre/90 via-coral/90 to-rose/90",
  },
  {
    name: "Живопис",
    icon: Palette,
    image: "/bulgarian-art-paintings-canvas-colorful-abstract.jpg",
    count: 298,
    gradient: "from-lavender/90 via-sage/90 to-mint/90",
  },
  {
    name: "Декорация",
    icon: Home,
    image: "/bulgarian-home-decoration-handmade-crafts.jpg",
    count: 167,
    gradient: "from-clay/90 via-terracotta/90 to-ochre/90",
  },
  {
    name: "Подаръци",
    icon: Gift,
    image: "/bulgarian-handmade-gifts-artisan-products.jpg",
    count: 203,
    gradient: "from-coral/90 via-rose/90 to-lavender/90",
  },
]

export function CategoryShowcase() {
  return (
      <section className="py-24 px-6 bg-sunset-gradient relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-soft" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-soft" />
        </div>

        <div className="container mx-auto max-w-7xl">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
          >
            <h2 className="font-serif text-5xl md:text-6xl font-medium mb-6 text-white text-shadow-soft">
              Категории творби
            </h2>
            <p className="text-xl text-white/95 max-w-2xl mx-auto leading-relaxed font-light">
              Разгледай разнообразието от ръчно изработени произведения в различни категории
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => {
              const Icon = category.icon
              return (
                  <motion.div
                      key={category.name}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="group overflow-hidden border-0 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500 cursor-pointer">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                            src={category.image || "/placeholder.svg"}
                            alt={category.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div
                            className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-70 group-hover:opacity-80 transition-opacity duration-500`}
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                          <div className="flex items-center gap-4 mb-3">
                            <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                              <Icon className="w-7 h-7" />
                            </div>
                            <h3 className="font-serif text-3xl font-medium">{category.name}</h3>
                          </div>
                          <p className="font-decorative text-base text-white/95 font-medium">{category.count} творби</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
              )
            })}
          </div>
        </div>
      </section>
  )
}
