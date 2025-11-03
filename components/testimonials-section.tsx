"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    image: "/bulgarian-ceramic-artist-portrait.jpg",
    quote:
      "Платформата промени бизнеса ми напълно. Сега мога да достигна до клиенти от цяла България и продажбите ми се увеличиха с 200%. Екипът винаги е готов да помогне.",
    name: "Мария Иванова",
    role: "Майстор керамист",
    rating: 5,
  },
  {
    image: "/bulgarian-woodcarver-portrait.jpg",
    quote:
      "Най-добрата платформа за български творци. Лесна за използване, красиво представяне на творбите и отлична подкрепа. Препоръчвам я на всички колеги художници.",
    name: "Петър Димитров",
    role: "Дърворезбар",
    rating: 5,
  },
  {
    image: "/bulgarian-jewelry-maker-portrait.jpg",
    quote:
      "Благодарение на платформата успях да превърна хобито си в успешен бизнес. Работилниците ми винаги са пълни и продавам творбите си на справедлива цена.",
    name: "Елена Георгиева",
    role: "Бижутер",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-32 px-4 bg-gradient-to-b from-background via-accent/5 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-normal mb-4 text-balance">Какво казват творците</h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            Истории на успех от български художници, които развиват бизнеса си с нас
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 bg-card/50 backdrop-blur-sm border-2 hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <blockquote className="text-foreground/90 mb-8 leading-relaxed">"{testimonial.quote}"</blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                <Avatar className="w-12 h-12 ring-2 ring-primary/10">
                  <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
