import { Header } from "@/components/shared/header"
import { Navigation } from "@/components/shared/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-dark">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <Navigation />
        <main className="mt-8">{children}</main>
      </div>
    </div>
  )
}
