import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "../globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Lince Corporate - Consultoria Empresarial Especializada",
  description:
    "Empresa especializada em consultoria empresarial, aeronáutica, imobiliária e equipamentos médicos. Soluções personalizadas para o crescimento do seu negócio.",
  generator: "v0.app",
}

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
      <div className={`font-sans ${dmSans.variable} antialiased`}>
        <div className="min-h-screen bg-background">
          <main>
            {children}
          </main>
        </div>
      </div>
  )
}
