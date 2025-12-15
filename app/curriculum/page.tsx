import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Video, Calendar, Users, Clock, Award, ChevronRight, Star } from "lucide-react"
import Link from "next/link"

export default function CurriculumPage() {
  const courses = [
    {
      id: 1,
      title: "የእለታዊ የሰንበት ትምህርት",
      titleEn: "Daily Sunday School",
      description: "መሰረታዊ የኦርቶዶክስ እምነት ትምህርት እና የመጽሐፍ ቅዱስ ጥናት",
      level: "ጀማሪ",
      students: 150,
      lessons: 24,
      duration: "6 ወራት",
      instructor: "ቀሲስ ገብረ ማርያም",
      progress: 0,
      category: "daily",
      href: "/curriculum/daily",
    },
    {
      id: 2,
      title: "የተልዕኮ የሰንበት ትምህርት",
      titleEn: "Long Distance Class",
      description: "በርቀት ለሚማሩ ተማሪዎች የሚሰጥ የቪዲዮ እና የቀጥታ ትምህርት",
      level: "መካከለኛ",
      students: 85,
      lessons: 18,
      duration: "4 ወራት",
      instructor: "መምህር አባተ ገብረ",
      progress: 0,
      category: "distance",
      href: "/curriculum/distance",
    },
    {
      id: 3,
      title: "የቅዳሴ ተሰጥኦ ትምህርት",
      titleEn: "Mass Service Class",
      description: "ልዩ የቅዳሴ አገልግሎት ማሰልጠኛ እና የሊቃውንት ትምህርት",
      level: "የላቀ",
      students: 45,
      lessons: 32,
      duration: "8 ወራት",
      instructor: "ቀሲስ ዮሐንስ መንግስቱ",
      progress: 0,
      category: "mass",
      href: "/curriculum/mass",
    },
  ]

  const upcomingClasses = [
    {
      title: "የመጽሐፍ ቅዱስ መግቢያ",
      date: "ህዳር 15, 2017",
      time: "2:00 ከሰዓት",
      type: "ቀጥታ ትምህርት",
    },
    {
      title: "የኦርቶዶክስ እምነት መሰረቶች",
      date: "ህዳር 16, 2017",
      time: "3:00 ከሰዓት",
      type: "የቪዲዮ ትምህርት",
    },
    {
      title: "የቅዳሴ ሥርዓት ክፍል 1",
      date: "ህዳር 17, 2017",
      time: "1:00 ከሰዓት",
      type: "ቀጥታ ትምህርት",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 bg-gradient-to-br from-secondary via-secondary/95 to-secondary overflow-hidden">
          <div className="absolute inset-0 bg-[url('/ethiopian-orthodox-church-cross-pattern.jpg')] opacity-5 bg-cover bg-center" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/30 hover:bg-primary/20">
                የስርዓተ ትምህርት ማእከል
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight animate-fade-up">
                የት/ት ሰሌዳ እና ኮርሶች
              </h1>
              <p className="text-lg md:text-xl text-primary/80 max-w-2xl mx-auto leading-relaxed">
                በእምነት፣ በእውቀት እና በመንፈስ ለማደግ የሚያስችሉ አጠቃላይ የሰንበት ትምህርት ኮርሶች
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-12 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: BookOpen, label: "ኮርሶች", value: "30+", color: "primary" },
                { icon: Users, label: "ተማሪዎች", value: "500+", color: "accent" },
                { icon: Award, label: "የተጠናቀቀ", value: "1,200+", color: "ethiopian-green" },
                { icon: Video, label: "ትምህርቶች", value: "150+", color: "primary" },
              ].map((stat, index) => (
                <Card key={index} className="text-center border-2 hover:border-primary transition-all hover:shadow-lg">
                  <CardContent className="p-6">
                    <div className={`inline-flex p-3 bg-${stat.color}/10 rounded-full mb-3`}>
                      <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                    </div>
                    <div className="text-3xl font-bold text-secondary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Courses */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">ዋና ኮርሶች</h2>
              <p className="text-lg text-muted-foreground">የስርዓተ ትምህርት ድርጅት እና የትምህርት መርሃ ግብሮች</p>
            </div>

            <div className="grid gap-8">
              {courses.map((course, index) => (
                <Card
                  key={course.id}
                  className="border-2 hover:border-primary transition-all hover:shadow-xl group animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-[2fr,1fr] gap-0">
                      <div className="p-8 space-y-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-3 flex-wrap">
                              <Badge
                                className={`${
                                  course.category === "daily"
                                    ? "bg-primary/10 text-primary"
                                    : course.category === "distance"
                                      ? "bg-accent/10 text-accent"
                                      : "bg-ethiopian-green/10 text-ethiopian-green"
                                }`}
                              >
                                {course.level}
                              </Badge>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Star className="w-4 h-4 text-primary mr-1 fill-primary" />
                                <span>4.9</span>
                              </div>
                            </div>
                            <h3 className="text-2xl font-bold text-secondary group-hover:text-accent transition-colors">
                              {course.title}
                            </h3>
                            <p className="text-sm text-muted-foreground italic">{course.titleEn}</p>
                          </div>
                        </div>

                        <p className="text-muted-foreground leading-relaxed">{course.description}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">{course.students}</div>
                              <div className="text-xs text-muted-foreground">ተማሪዎች</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">{course.lessons}</div>
                              <div className="text-xs text-muted-foreground">ትምህርቶች</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">{course.duration}</div>
                              <div className="text-xs text-muted-foreground">ጊዜ</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="text-xs text-muted-foreground">መምህር</div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 border-t">
                          <p className="text-sm text-muted-foreground">
                            <span className="font-medium">መምህር:</span> {course.instructor}
                          </p>
                        </div>
                      </div>

                      <div className="bg-muted/30 p-8 flex flex-col justify-between border-l">
                        <div className="space-y-4">
                          <div className="aspect-video bg-secondary/10 rounded-lg overflow-hidden">
                            <img
                              src={`/curriculum-${course.category}.jpg`}
                              alt={course.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-muted-foreground">እድገት</span>
                              <span className="font-medium">{course.progress}%</span>
                            </div>
                            <div className="w-full bg-secondary/10 rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full transition-all"
                                style={{ width: `${course.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3 mt-6">
                          <Link href={course.href} className="block">
                            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                              ኮርሱን ይጀምሩ
                              <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
                          >
                            ዝርዝር ይመልከቱ
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Classes */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">ቀጣይ ክፍሎች</h2>
                <p className="text-lg text-muted-foreground">የዚህ ሳምንት ክፍሎች እና የቀጥታ ትምህርቶች</p>
              </div>

              <div className="space-y-4">
                {upcomingClasses.map((classItem, index) => (
                  <Card
                    key={index}
                    className="border-2 hover:border-primary transition-all hover:shadow-lg group cursor-pointer"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg group-hover:bg-primary transition-colors">
                            <Calendar className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg text-secondary group-hover:text-accent transition-colors mb-1">
                              {classItem.title}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {classItem.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {classItem.time}
                              </span>
                              <Badge variant="secondary" className="text-xs">
                                {classItem.type}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground flex-shrink-0">
                          ይቀላቀሉ
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
