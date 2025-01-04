import Link from "next/link"
import { Cog, Home, Info, Users, Calendar, Mail } from "lucide-react"

export default function Navbar() {
  return (
    <header className="w-full border-b shadow-md">
      <div className="container flex h-24 items-center justify-between pl-6 pr-0 md:pl-8 lg:pl-12">
        <Link href="/" className="flex items-center gap-5">
          <div className="relative size-14 overflow-hidden rounded-full bg-gray-100 p-1">
            <Cog className="size-full text-gray-600" />
          </div>
          <span className="text-lg font-semibold">RC SPIT</span>
        </Link>
        <nav className="flex">
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors hover:text-[#2281c5] relative after:absolute after:left-0 after:bottom-[-28px] after:h-[2px] after:w-full after:bg-[#2281c5]"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link
            href="/aim"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            <Info className="h-4 w-4" />
            About Us
          </Link>
          <Link
            href="/team"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            <Users className="h-4 w-4" />
            The Team
          </Link>
          <Link
            href="/events"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            <Calendar className="h-4 w-4" />
            Our Events
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#2281c5]"
          >
            <Mail className="h-4 w-4" />
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  )
}