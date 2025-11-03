import type React from "react"
import type { Metadata } from "next"
import { Cormorant_Garamond, Philosopher, Comfortaa } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const cormorantGaramond = Cormorant_Garamond({
    subsets: ["latin", "cyrillic"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-serif",
    display: "swap",
})

const philosopher = Philosopher({
    subsets: ["latin", "cyrillic"],
    weight: ["400", "700"],
    variable: "--font-sans",
    display: "swap",
})

const comfortaa = Comfortaa({
    subsets: ["latin", "cyrillic"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-decorative",
    display: "swap",
})

export const metadata: Metadata = {
    title: "TvorimBG - Платформа за Български Творци",
    description: "Открий уникални ръчно изработени произведения от талантливи български художници.",
    generator: "v0.app",
}

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="bg">
        <body
            className={`${philosopher.variable} ${cormorantGaramond.variable} ${comfortaa.variable} font-sans antialiased`}
        >
        {children}
        <Analytics />
        </body>
        </html>
    )
}
