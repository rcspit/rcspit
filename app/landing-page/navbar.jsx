import Link from "next/link"
import { Cog } from "lucide-react"

export default function Navbar() {
  return (
    <header className="w-full border-b shadow-md">
      <div className="container flex h-20 items-center px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative size-12 overflow-hidden rounded-full bg-gray-100 p-1">
            <Cog className="size-full text-gray-600" />
          </div>
        </Link>
        <nav className="ml-auto flex gap-6">
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-[#2281c5] relative after:absolute after:left-0 after:bottom-[-24px] after:h-[2px] after:w-full after:bg-[#2281c5]"
          >
            Home
          </Link>
          <Link
            href="/aim"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            Aim
          </Link>
          <Link
            href="/team"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            The Team
          </Link>
          <Link
            href="/events"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            Our Events
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  )
}