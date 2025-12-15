import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  BookOpen,
  Users,
  Video,
  Calendar,
  Award,
  Heart,
  BookMarked,
  MessageCircle,
  TrendingUp,
  Clock,
  Star,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-secondary/90 opacity-95" />
          <div className="absolute inset-0 bg-[url('/ethiopian-orthodox-church-cross-pattern.jpg')] opacity-5 bg-cover bg-center" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="inline-block animate-fade-up">
                <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
                  <Star className="w-4 h-4 text-primary mr-2" />
                  <span className="text-sm font-medium text-primary">እንኳን ደህና መጡ - Welcome</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight animate-fade-up animation-delay-100 text-balance">
                መራሔ ብርሀናት
                <span className="block text-accent mt-2">ሰንበት ትምህርት ቤት</span>
              </h1>

              <p className="text-lg md:text-xl text-primary/80 max-w-2xl mx-auto leading-relaxed animate-fade-up animation-delay-200">
                የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን የሰንበት ትምህርት ቤት - ለተማሪዎች፣ ለመምህራን እና ለማህበረሰብ የሚያገለግል ዲጂታል መድረክ
              </p>

              <p className="text-md text-primary/70 max-w-2xl mx-auto italic animate-fade-up animation-delay-300">
                Ethiopian Orthodox Tewahedo Church Sunday School - A digital platform serving students, teachers, and
                community
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up animation-delay-400">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  <Users className="w-5 h-5 mr-2" />
                  ይመዝገቡ - Register
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-secondary px-8 py-6 text-lg font-semibold rounded-lg bg-transparent"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  ክፍል ይጀምሩ - Start Learning
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 animate-fade-up animation-delay-400">
                {[
                  { number: "500+", label: "ተማሪዎች", icon: Users },
                  { number: "50+", label: "መምህራን", icon: Award },
                  { number: "30+", label: "ኮርሶች", icon: BookOpen },
                  { number: "1000+", label: "ትምህርቶች", icon: Video },
                ].map((stat, index) => (
                  <div key={index} className="text-center group cursor-pointer">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-3 group-hover:bg-primary transition-colors">
                      <stat.icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                    <div className="text-sm text-primary/70">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold text-secondary">የምናቀርባቸው አገልግሎቶች</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our comprehensive platform for Sunday School education and community engagement
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: BookOpen,
                  title: "እለታዊ የት/ት ሰሌዳ",
                  titleEn: "School Curriculum",
                  description: "አጠቃላይ የሰንበት ትምህርት ቤት ስርዓተ ትምህርት እና የመማር ቁሳቁሶች",
                  color: "primary",
                  href: "/curriculum",
                },
                {
                  icon: Video,
                  title: "የተልዕኮ ክፍል",
                  titleEn: "Long Distance Class",
                  description: "በርቀት የሚሰጥ የሰንበት ትምህርት ክፍል እና የቪዲዮ ትምህርቶች",
                  color: "accent",
                  href: "/curriculum/distance",
                },
                {
                  icon: BookMarked,
                  title: "የቅዳሴ ክፍል",
                  titleEn: "Mass Class",
                  description: "ልዩ የቅዳሴ ማሰልጠኛ እና የሊቃውንት ትምህርት ክፍል",
                  color: "ethiopian-green",
                  href: "/curriculum/mass",
                },
                {
                  icon: MessageCircle,
                  title: "ማህበረሰብ መድረክ",
                  titleEn: "Community Feed",
                  description: "ሳምንታዊ ጥያቄዎች፣ መልሶች እና የማህበረሰብ ውይይቶች",
                  color: "primary",
                  href: "/community",
                },
                {
                  icon: Calendar,
                  title: "መገኘት ክትትል",
                  titleEn: "Attendance Tracking",
                  description: "የተማሪዎች እና የመምህራን የመገኘት ታሪክ እና ሪፖርቶች",
                  color: "accent",
                  href: "/attendance",
                },
                {
                  icon: Heart,
                  title: "መዋጮ",
                  titleEn: "Donations",
                  description: "ለቤተ ክርስቲያን እና ለትምህርት ቤት የማይቀርጥ እርዳታ",
                  color: "ethiopian-green",
                  href: "/donate",
                },
              ].map((feature, index) => (
                <Link key={index} href={feature.href}>
                  <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-primary h-full">
                    <CardContent className="p-6 space-y-4">
                      <div
                        className={`inline-flex p-4 bg-${feature.color}/10 rounded-xl group-hover:scale-110 transition-transform`}
                      >
                        <feature.icon className={`w-8 h-8 text-${feature.color}`} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-secondary mb-1 group-hover:text-accent transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2">{feature.titleEn}</p>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                      <div className="flex items-center text-primary group-hover:text-accent transition-colors">
                        <span className="text-sm font-medium">ይመልከቱ</span>
                        <TrendingUp className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Magazine Section */}
        <section className="py-20 bg-gradient-to-br from-secondary to-secondary/90 text-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
                    <BookMarked className="w-4 h-4 text-primary mr-2" />
                    <span className="text-sm font-medium">መጽሄት</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold leading-tight">መራሔ ዲጂታል መጽሄት</h2>
                  <p className="text-lg text-primary/80 leading-relaxed">
                    ሳምንታዊ መጣጥፎች፣ ትምህርቶች፣ እና የማህበረሰብ ታሪኮች። በእምነት፣ በባህል እና በትምህርት ላይ የሚያተኩር የዲጂታል መጽሄት።
                  </p>
                  <div className="flex items-center space-x-4">
                    <Button className="bg-primary hover:bg-primary/90 text-secondary">
                      <BookOpen className="w-4 h-4 mr-2" />
                      አሁን ያንብቡ
                    </Button>
                    <Button
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-secondary bg-transparent"
                    >
                      ይመዝገቡ
                    </Button>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-[3/4] bg-primary/10 rounded-2xl border-4 border-primary/30 overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                    <img src="/ethiopian-orthodox-magazine-cover.jpg" alt="Magazine Cover" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-xl">
                    <div className="text-3xl font-bold">50+</div>
                    <div className="text-sm">መጣጥፎች</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <Card className="bg-gradient-to-r from-secondary via-secondary/95 to-secondary border-primary/20 overflow-hidden">
              <CardContent className="p-12">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                  <h2 className="text-3xl md:text-5xl font-bold text-primary leading-tight">ዛሬ ወዲያውኑ ይመዝገቡ</h2>
                  <p className="text-lg text-primary/80 leading-relaxed">
                    የመራሔ ብርሀናት የሰንበት ትምህርት ቤት አባል ይሁኑ እና በእምነት፣ በትምህርት እና በማህበረሰብ ማደግ ይጀምሩ።
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                    <Button
                      size="lg"
                      className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-semibold"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      አሁን ይመዝገቡ
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-primary text-primary hover:bg-primary hover:text-secondary px-8 py-6 text-lg font-semibold bg-transparent"
                    >
                      <Clock className="w-5 h-5 mr-2" />
                      የበለጠ ይወቁ
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
