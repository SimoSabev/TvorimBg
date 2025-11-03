"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { Calendar, Clock, Users } from "lucide-react"

const workshops = [
  {
    title: "Керамика за начинаещи",
    instructor: "Мария Иванова",
    image: "/bulgarian-pottery-workshop-ceramic-class-hands-wor.jpg",
    date: "15 Март 2025",
    duration: "3 часа",
    participants: "8-12",
    price: "85 лв",
    popular: true,
  },
  {
    title: "Изработка на сребърни бижута",
    instructor: "Елена Георгиева",
    image: "/jewelry-making-workshop-silver-crafting-bulgarian-.jpg",
    date: "22 Март 2025",
    duration: "4 часа",
    participants: "6-10",
    price: "120 лв",
    popular: false,
  },
  {
    title: "Традиционно тъкане",
    instructor: "Иван Стоянов",
    image: "/traditional-bulgarian-weaving-workshop-textile-loo.jpg",
    date: "29 Март 2025",
    duration: "2.5 часа",
    participants: "10-15",
    price: "70 лв",
    popular: true,
  },
]

export function WorkshopsSection() {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4">Арт работилници</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Научи нови умения от майстори на занаята. Запиши се за предстоящите работилници
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workshops.map((workshop, index) => (
            <motion.div
              key={workshop.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={workshop.image || "/placeholder.svg"}
                    alt={workshop.title}
                    fill
                    className="object-cover"
                  />
                  {workshop.popular && <Badge className="absolute top-4 right-4 bg-terracotta">Популярна</Badge>}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl mb-2">{workshop.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">с {workshop.instructor}</p>

                  <div className="space-y-2 mb-6 flex-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{workshop.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{workshop.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{workshop.participants} участници</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <div className="text-2xl font-semibold text-terracotta">{workshop.price}</div>
                      <div className="text-xs text-muted-foreground">на участник</div>
                    </div>
                    <Button className="bg-terracotta hover:bg-terracotta/90">Запиши се</Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
