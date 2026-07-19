'use client'

import Link from "next/link"
import { usePathname } from 'next/navigation'

interface NavLinkProps {
  href: string
  children: React.ReactNode
}

const NavLink = ({ href, children }: NavLinkProps) => {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link 
      href={href} 
      className={`hover:text-gray-300 ${isActive ? 'underline underline-offset-4' : ''}`}
    >
      {children}
    </Link>
  )
}

export default NavLink