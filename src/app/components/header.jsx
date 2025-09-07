"use client";
/* eslint-disable react/no-unescaped-entities */

import { useState } from "react";
import Link from "next/link"; 
import { Button } from "@/components/ui/button";
import { Clock, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

const navLinks = [
  { name: "Home", href: "/" },     
  { name: "Projects", href: "/project" }, 
  { name: "Contact Us", href: "/contact" },
];


  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-1">
              <div className="h-8 w-8 rounded bg-blue-500 flex items-center justify-center">
                <div className="h-4 w-4 bg-white rounded-sm transform rotate-45"></div>
              </div>
              <span className="text-xl font-bold text-black">
                agency<span className="text-blue-500 font-bold">.ai</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors duration-200 hover:scale-105 transform"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Side - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-full border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 hover:scale-105 bg-transparent"
            >
              <Clock className="h-4 w-4 text-gray-600" />
            </Button>

            <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-full px-6 py-2 font-medium transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl">
              Connect →
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="h-10 w-10 hover:bg-gray-100 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 text-gray-700" />
              ) : (
                <Menu className="h-5 w-5 text-gray-700" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isMobileMenuOpen
              ? "max-h-96 opacity-100 pb-4"
              : "max-h-0 opacity-0 pb-0"
          )}
        >
          <div className="pt-4 pb-2 space-y-3 border-t border-gray-100">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                className="block px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg font-medium transition-all duration-200 transform hover:translate-x-1"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Right Side Items */}
            <div className="flex items-center justify-center space-x-4 pt-4 border-t border-gray-100">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-full border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 bg-transparent"
              >
                <Clock className="h-4 w-4 text-gray-600" />
              </Button>

              <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-full px-6 py-2 font-medium transition-all duration-200 shadow-lg">
                Connect →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
