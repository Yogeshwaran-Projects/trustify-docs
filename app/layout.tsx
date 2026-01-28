import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Trustify - Team Documentation",
  description: "Internal documentation and project overview for the Trustify team",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
