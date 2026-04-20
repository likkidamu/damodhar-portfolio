import './globals.css'

export const metadata = {
  title: 'Damodhar Likki — AI Engineer',
  description: 'Building autonomous agents that think, learn, and act. AI Engineer specializing in LLMs, Agentic Workflows, and intelligent systems.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
