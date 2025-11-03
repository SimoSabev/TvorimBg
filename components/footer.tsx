import Link from "next/link"
import { Mail, Phone, Facebook, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-terracotta flex items-center justify-center">
                <span className="text-white font-bold text-lg">Т</span>
              </div>
              <span className="font-serif text-xl font-bold">TvorimBG</span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Платформа за български творци. Споделяй, продавай и развивай своето изкуство с подкрепата на цяла общност.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Бързи връзки</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#artists" className="text-muted-foreground hover:text-terracotta transition-colors">
                  Творци
                </Link>
              </li>
              <li>
                <Link href="#categories" className="text-muted-foreground hover:text-terracotta transition-colors">
                  Категории
                </Link>
              </li>
              <li>
                <Link href="#workshops" className="text-muted-foreground hover:text-terracotta transition-colors">
                  Работилници
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-muted-foreground hover:text-terracotta transition-colors">
                  За нас
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Контакти</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@tvorimbg.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-terracotta transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  info@tvorimbg.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+359888123456"
                  className="flex items-center gap-2 text-muted-foreground hover:text-terracotta transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  +359 888 123 456
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} TvorimBG. Всички права запазени.</p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-terracotta transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-terracotta transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-terracotta transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
