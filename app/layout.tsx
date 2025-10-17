import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JEE Rank Predictor 2025',
  description: 'Predict your JEE Main 2025 rank based on your marks',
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
