import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypingForge — Generate Typing Practice from Any Text',
  description: 'Convert books, articles, and code into structured typing practice sessions with WPM tracking and difficulty progression.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d60d8b6f-6d1e-4e93-a764-a7b9ec6cc413"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
