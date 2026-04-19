import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Texas Roadhouse Strategic Analysis',
  description:
    'A source-backed strategic analysis of Texas Roadhouse built from the 2025 10-K, customer survey, interview notes, and review analysis workbook.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
