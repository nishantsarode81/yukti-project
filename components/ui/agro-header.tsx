"use client"

import { Leaf, Bell, User, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function AgroHeader() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex items-center">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-green-600" />
          <h1 className="text-2xl font-bold text-green-800">Agro</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="ml-12 hidden md:block">
          <ul className="flex items-center gap-8">
            <li>
              <Link
                href="/"
                className={`text-green-800 hover:text-green-600 font-medium ${
                  pathname === "/" ? "border-b-2 border-green-600" : ""
                }`}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/weather-forecast"
                className={`text-green-800 hover:text-green-600 font-medium ${
                  pathname === "/weather-forecast" ? "border-b-2 border-green-600" : ""
                }`}
              >
                Weather
              </Link>
            </li>
            <li>
              <Link
                href="/weather-map"
                className={`text-green-800 hover:text-green-600 font-medium ${
                  pathname === "/weather-map" ? "border-b-2 border-green-600" : ""
                }`}
              >
                Weather Map
              </Link>
            </li>
            <li>
              <Link
                href="/farmers-chatbot"
                className={`text-green-800 hover:text-green-600 font-medium ${
                  pathname === "/farmers-chatbot" ? "border-b-2 border-green-600" : ""
                }`}
              >
                Chatbot
              </Link>
            </li>
            <li>
              <Link href="#" className="text-green-800 hover:text-green-600 font-medium">
                Analytics
              </Link>
            </li>
          </ul>
        </nav>

        {/* User Menu */}
        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Bell className="h-5 w-5 text-green-700" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full hidden md:flex">
                <Avatar>
                  <AvatarImage src="/placeholder-user.jpg" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Help</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6 text-green-800" /> : <Menu className="h-6 w-6 text-green-800" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="container mx-auto px-4 py-4">
            <ul className="flex flex-col gap-4">
              <li>
                <Link
                  href="/"
                  className={`block py-2 text-green-800 hover:text-green-600 font-medium ${
                    pathname === "/" ? "border-l-4 border-green-600 pl-2" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/weather-forecast"
                  className={`block py-2 text-green-800 hover:text-green-600 font-medium ${
                    pathname === "/weather-forecast" ? "border-l-4 border-green-600 pl-2" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Weather
                </Link>
              </li>
              <li>
                <Link
                  href="/weather-map"
                  className={`block py-2 text-green-800 hover:text-green-600 font-medium ${
                    pathname === "/weather-map" ? "border-l-4 border-green-600 pl-2" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Weather Map
                </Link>
              </li>
              <li>
                <Link
                  href="/farmers-chatbot"
                  className={`block py-2 text-green-800 hover:text-green-600 font-medium ${
                    pathname === "/farmers-chatbot" ? "border-l-4 border-green-600 pl-2" : ""
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Chatbot
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="block py-2 text-green-800 hover:text-green-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Analytics
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="block py-2 text-green-800 hover:text-green-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Settings
                </Link>
              </li>
              <li className="border-t pt-2 mt-2">
                <Link
                  href="#"
                  className="flex items-center gap-2 py-2 text-green-800 hover:text-green-600 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <User className="h-5 w-5" />
                  Profile
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
