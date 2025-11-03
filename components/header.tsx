import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Palette } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="relative flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
            <div className="w-8 h-8 bg-terracotta rounded-lg flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <span className="font-serif">TvorimBG</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            <Link href="#artists" className="text-sm text-foreground hover:text-terracotta transition-colors">
              Творци
            </Link>
            <Link href="#categories" className="text-sm text-foreground hover:text-terracotta transition-colors">
              Категории
            </Link>
            <Link href="#workshops" className="text-sm text-foreground hover:text-terracotta transition-colors">
              Работилници
            </Link>
            <Link href="#about" className="text-sm text-foreground hover:text-terracotta transition-colors">
              За нас
            </Link>
          </nav>

          <Button className="rounded-full px-6 bg-terracotta hover:bg-terracotta/90">Стани творец</Button>
        </div>
      </div>
    </header>
  )
}
