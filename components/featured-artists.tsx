"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { Star, Sparkles } from "lucide-react"

const artists = [
  {
    name: "Мария Иванова",
    specialty: "Керамика",
    image: "/bulgarian-ceramic-artist-working-with-clay-pottery.jpg",
    products: 45,
    featured: true,
    color: "rose",
  },
  {
    name: "Петър Димитров",
    specialty: "Дърворезба",
    image: "/bulgarian-woodcarving-artisan-crafting-traditional.jpg",
    products: 32,
    featured: false,
    color: "ochre",
  },
  {
    name: "Елена Георгиева",
    specialty: "Бижута",
    image: "/bulgarian-jewelry-maker-with-handmade-silver-acces.jpg",
    products: 67,
    featured: true,
    color: "mint",
  },
  {
    name: "Иван Стоянов",
    specialty: "Текстил",
    image: "/bulgarian-textile-artist-weaving-traditional-fabri.jpg",
    products: 28,
    featured: false,
    color: "coral",
  },
]

export function FeaturedArtists() {
  return (
      <section className="py-24 px-6 bg-gradient-to-b from-background via-muted/40 to-background relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-20 w-64 h-64 bg-lavender/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-sage/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto max-w-7xl">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-terracotta" />
              <span className="font-decorative text-sm uppercase tracking-wider text-muted-foreground">
              Запознай се с
            </span>
              <Sparkles className="w-5 h-5 text-terracotta" />
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-medium mb-6 text-gradient-artistic">Нашите творци</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Талантливи български художници, които създават уникални произведения с любов и майсторство
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {artists.map((artist, index) => (
                <motion.div
                    key={artist.name}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="group overflow-hidden border-2 border-transparent hover:border-terracotta/30 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-card to-muted/20">
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                          src={artist.image || "/placeholder.svg"}
                          alt={artist.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      {artist.featured && (
                          <Badge className="absolute top-4 right-4 bg-gradient-to-r from-rose to-coral border-0 shadow-xl font-decorative">
                            <Star className="w-3 h-3 mr-1 fill-current" />
                            Препоръчан
                          </Badge>
                      )}
                    </div>
                    <div className="p-7 bg-gradient-to-br from-background via-card to-muted/10">
                      <h3 className="font-serif text-2xl mb-2 group-hover:text-terracotta transition-colors">
                        {artist.name}
                      </h3>
                      <p className="font-decorative text-sm text-muted-foreground mb-4">{artist.specialty}</p>
                      <p className="text-xs font-medium text-foreground/60">{artist.products} творби</p>
                    </div>
                  </Card>
                </motion.div>
            ))}
          </div>
        </div>
      </section>
  )
}
