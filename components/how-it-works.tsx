"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { UserPlus, Upload, Store, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Регистрирай се",
    description: "Създай своя профил безплатно и започни да споделяш своите творби с хиляди любители на изкуството",
  },
  {
    icon: Upload,
    title: "Качи творбите си",
    description:
      "Добави снимки и описания на твоите произведения. Ние ти помагаме да ги представиш по най-добрия начин",
  },
  {
    icon: Store,
    title: "Продавай онлайн",
    description: "Твоят магазин е винаги отворен. Клиентите могат да разглеждат и купуват 24/7",
  },
  {
    icon: TrendingUp,
    title: "Развивай бизнеса",
    description: "Получавай статистики, отзиви и подкрепа за развитието на твоя творчески бизнес",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4">Как работи?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Четири лесни стъпки до успешния онлайн бизнес за твоите творби
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-terracotta/50 to-transparent" />
                )}
                <Card className="p-8 border-0 shadow-sm hover:shadow-lg transition-shadow duration-300 h-full">
                  <div className="w-16 h-16 rounded-2xl bg-terracotta/10 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-terracotta" />
                  </div>
                  <div className="text-sm font-medium text-terracotta mb-2">Стъпка {index + 1}</div>
                  <h3 className="font-serif text-xl mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
