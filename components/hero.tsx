"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Palette, Sparkles, ArrowRight, Heart } from "lucide-react"

export function Hero() {
  return (
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-artistic-gradient">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-96 h-96 bg-rose/30 rounded-full blur-3xl animate-pulse-soft" />
          <div
              className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-mint/25 rounded-full blur-3xl animate-pulse-soft"
              style={{ animationDelay: "2s" }}
          />
          <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-ochre/20 rounded-full blur-3xl animate-pulse-soft"
              style={{ animationDelay: "4s" }}
          />
          <div className="absolute top-40 right-1/4 w-80 h-80 bg-lavender/20 rounded-full blur-3xl animate-float" />
          <div
              className="absolute bottom-40 left-1/4 w-72 h-72 bg-coral/25 rounded-full blur-3xl animate-float"
              style={{ animationDelay: "3s" }}
          />
        </div>

        <div className="container mx-auto max-w-6xl">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center gap-3 mb-10"
          >
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 backdrop-blur-md border border-terracotta/20 shadow-lg">
              <Sparkles className="w-4 h-4 text-terracotta animate-pulse" />
              <span className="font-decorative text-sm font-medium text-foreground tracking-wide">
              Над 500+ български творци
            </span>
              <Heart className="w-4 h-4 text-rose fill-rose/30" />
            </div>
          </motion.div>

          <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-6xl md:text-7xl lg:text-8xl font-semibold text-center leading-[1.05] mb-8 text-balance text-shadow-soft"
          >
            Потопи се в{" "}
            <span className="inline-flex items-center gap-4">
            <span className="font-decorative italic text-gradient-artistic">българското</span>
            <span className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-rose/40 via-coral/40 to-ochre/40 backdrop-blur-sm shadow-xl animate-float">
              <Palette className="w-8 h-8 md:w-10 md:h-10 text-terracotta" />
            </span>
          </span>{" "}
            <span className="block mt-2">творчество</span>
          </motion.h1>

          <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center text-xl md:text-2xl text-foreground/75 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
          >
            Открий уникални ръчно изработени произведения от талантливи български художници.{" "}
            <span className="font-decorative text-terracotta">Всяко творение разказва своя история.</span>
          </motion.p>

          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5"
          >
            <Button
                size="lg"
                className="rounded-full px-10 py-7 text-lg font-decorative bg-gradient-to-r from-rose via-terracotta to-coral hover:from-rose/90 hover:via-terracotta/90 hover:to-coral/90 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 group border-0"
            >
              Разгледай творбите
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button
                size="lg"
                variant="outline"
                className="rounded-full px-10 py-7 text-lg font-decorative border-2 border-terracotta/40 hover:bg-white/80 hover:border-terracotta/60 bg-white/60 backdrop-blur-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Стани творец
            </Button>
          </motion.div>
        </div>
      </section>
  )
}
