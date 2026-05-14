import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'X mini',
  description: 'シンプルなつぶやきサイト',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full bg-white text-black">{children}</body>
    </html>
  )
}
