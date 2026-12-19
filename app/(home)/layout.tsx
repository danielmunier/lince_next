import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Lince Corporate - Consultoria Empresarial Especializada",
  description:
    "Empresa especializada em consultoria empresarial, aeronáutica, imobiliária e equipamentos médicos. Soluções personalizadas para o crescimento do seu negócio.",
}

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return children
}
