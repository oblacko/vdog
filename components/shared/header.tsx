import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Grok Video Generator
          </span>
        </Link>
        <nav className="flex items-center space-x-4">
          <Button variant="ghost" asChild>
            <Link href="/">Галерея</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/create">Создать</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/settings">Настройки</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
