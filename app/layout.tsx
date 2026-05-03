import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceTrack — See When Clients Open Your Invoices',
  description: 'Track which invoices clients actually opened. Get notified the moment a client views your invoice and send automated follow-up reminders.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="aa6da166-ad69-47dc-94cd-8646ce1c1c2f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
