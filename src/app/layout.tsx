import type { Metadata } from 'next'
import MuiProvider from '@/lib/MuiProvider'

export const metadata: Metadata = {
  title: 'Help Study Abroad - Admin',
  description: 'Admin panel for Help Study Abroad',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MuiProvider>{children}</MuiProvider>
      </body>
    </html>
  )
}
