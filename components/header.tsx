"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [language, setLanguage] = useState<"am" | "en">("am")

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "am" ? "en" : "am"))
  }

  const navigation = [
    {
      name: language === "am" ? "ዋና ገጽ" : "Home",
      href: "/",
    },
    {
      name: language === "am" ? "የት/ት ሰሌዳ" : "Curriculum",
      href: "/curriculum",
      submenu: [
        { name: language === "am" ? "እለታዊ ክፍል" : "Daily Class", href: "/curriculum/daily" },
        { name: language === "am" ? "የተልዕኮ ክፍል" : "Long Distance", href: "/curriculum/distance" },
        { name: language === "am" ? "የቅዳሴ ክፍል" : "Mass Class", href: "/curriculum/mass" },
      ],
    },
    {
      name: language === "am" ? "መጽሄት" : "Magazine",
      href: "/magazine",
    },
    {
      name: language === "am" ? "የግብአት ማእከል" : "Media",
      href: "/media",
    },
    {
      name: language === "am" ? "ማህበረሰብ" : "Community",
      href: "/community",
    },
    {
      name: language === "am" ? "መዋጮ" : "Donate",
      href: "/donate",
    },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-secondary/95 backdrop-blur supports-[backdrop-filter]:bg-secondary/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
              <span className="text-secondary font-bold text-xl">መ</span>
            </div>
            <div className="flex flex-col">
              <span className="text-primary font-bold text-lg leading-tight">
                {language === "am" ? "መራሔ ብርሀናት" : "Merahe Birhanat"}
              </span>
              <span className="text-primary/70 text-xs">{language === "am" ? "ሰ/ት/ቤት ት/ት ክፍል" : "Sunday School"}</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium text-primary hover:text-accent transition-colors rounded-md hover:bg-secondary-foreground/10",
                    "flex items-center gap-1",
                  )}
                >
                  {item.name}
                  {item.submenu && <ChevronDown className="w-4 h-4" />}
                </Link>

                {item.submenu && (
                  <div className="absolute left-0 mt-1 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 bg-card border border-primary/20 rounded-md shadow-lg overflow-hidden">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm text-card-foreground hover:bg-primary/10 hover:text-accent transition-colors"
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-primary hover:text-accent hover:bg-primary/10"
            >
              {language === "am" ? "EN" : "አማ"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-secondary bg-transparent"
            >
              {language === "am" ? "መግባት" : "Login"}
            </Button>
            <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              {language === "am" ? "ይመዝገቡ" : "Register"}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-primary hover:text-accent transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-fade-in">
            {navigation.map((item) => (
              <div key={item.name} className="space-y-1">
                <Link
                  href={item.href}
                  className="block px-4 py-2 text-sm font-medium text-primary hover:text-accent hover:bg-primary/10 rounded-md transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
                {item.submenu && (
                  <div className="pl-6 space-y-1">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm text-primary/80 hover:text-accent hover:bg-primary/10 rounded-md transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex items-center space-x-2 px-4 pt-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLanguage}
                className="text-primary hover:text-accent hover:bg-primary/10 flex-1"
              >
                {language === "am" ? "English" : "አማርኛ"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-secondary flex-1 bg-transparent"
              >
                {language === "am" ? "መግባት" : "Login"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
