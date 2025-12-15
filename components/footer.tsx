import Link from "next/link"
import { Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-primary border-t border-primary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-secondary font-bold text-xl">መ</span>
              </div>
              <div>
                <h3 className="text-primary font-bold text-lg">መራሔ ብርሀናት</h3>
                <p className="text-primary/70 text-xs">ሰ/ት/ቤት ት/ት ክፍል</p>
              </div>
            </div>
            <p className="text-sm text-primary/80 leading-relaxed">የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የሰንበት ትምህርት ቤት</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary font-semibold mb-4">ፈጣን አገናኞች</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/curriculum" className="text-sm text-primary/80 hover:text-accent transition-colors">
                  የት/ት ሰሌዳ
                </Link>
              </li>
              <li>
                <Link href="/magazine" className="text-sm text-primary/80 hover:text-accent transition-colors">
                  ዲጂታል መጽሄት
                </Link>
              </li>
              <li>
                <Link href="/media" className="text-sm text-primary/80 hover:text-accent transition-colors">
                  የግብአት ማእከል
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-sm text-primary/80 hover:text-accent transition-colors">
                  ማህበረሰብ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-primary font-semibold mb-4">አገልግሎቶች</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/curriculum/daily" className="text-sm text-primary/80 hover:text-accent transition-colors">
                  እለታዊ ክፍል
                </Link>
              </li>
              <li>
                <Link
                  href="/curriculum/distance"
                  className="text-sm text-primary/80 hover:text-accent transition-colors"
                >
                  የተልዕኮ ክፍል
                </Link>
              </li>
              <li>
                <Link href="/attendance" className="text-sm text-primary/80 hover:text-accent transition-colors">
                  መገኘት
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-sm text-primary/80 hover:text-accent transition-colors">
                  መዋጮ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-primary font-semibold mb-4">ያግኙን</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-primary/60 mt-1 flex-shrink-0" />
                <span className="text-sm text-primary/80">አዲስ አበባ፣ ኢትዮጵያ</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary/60 flex-shrink-0" />
                <span className="text-sm text-primary/80">+251-11-XXX-XXXX</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary/60 flex-shrink-0" />
                <span className="text-sm text-primary/80">info@merahebirhanat.org</span>
              </li>
            </ul>
            <div className="flex space-x-3 mt-4">
              <a
                href="#"
                className="p-2 bg-primary/10 rounded-full hover:bg-primary hover:text-secondary transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/10 rounded-full hover:bg-primary hover:text-secondary transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/10 rounded-full hover:bg-primary hover:text-secondary transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-primary/60">© {currentYear} መራሔ ብርሀናት ሰንበት ትምህርት ቤት። ሁሉም መብቶች የተጠበቁ ናቸው።</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="text-sm text-primary/60 hover:text-accent transition-colors">
              የግላዊነት መመሪያ
            </Link>
            <Link href="/terms" className="text-sm text-primary/60 hover:text-accent transition-colors">
              የአገልግሎት ውል
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
