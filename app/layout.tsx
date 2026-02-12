import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '성과상여금심의위원회',
  description: '성과상여금 안건 제출 및 관리 시스템',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
