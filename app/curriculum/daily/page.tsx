import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Video, FileText, CheckCircle, Lock, PlayCircle, Download, Clock } from "lucide-react"

export default function DailyCurriculumPage() {
  const modules = [
    {
      id: 1,
      title: "መግቢያ - የኦርቶዶክስ እምነት መሰረቶች",
      lessons: [
        { id: 1, title: "የትምህርቱ መግቢያ", duration: "15 ደቂቃ", type: "video", completed: true, locked: false },
        { id: 2, title: "የእምነት መሰረቶች", duration: "25 ደቂቃ", type: "video", completed: true, locked: false },
        { id: 3, title: "የመጽሐፍ ቅዱስ አጠቃላይ እይታ", duration: "30 ደቂቃ", type: "video", completed: false, locked: false },
        { id: 4, title: "ክፍል 1 ፈተና", duration: "20 ደቂቃ", type: "quiz", completed: false, locked: false },
      ],
    },
    {
      id: 2,
      title: "የድሮ ኪዳን መጽሐፍ",
      lessons: [
        { id: 5, title: "ኦሪት ዘፍጥረት", duration: "35 ደቂቃ", type: "video", completed: false, locked: true },
        { id: 6, title: "ኦሪት ዘጸአት", duration: "35 ደቂቃ", type: "video", completed: false, locked: true },
        { id: 7, title: "የነቢያት መጽሐፍ", duration: "40 ደቂቃ", type: "reading", completed: false, locked: true },
        { id: 8, title: "ክፍል 2 ፈተና", duration: "25 ደቂቃ", type: "quiz", completed: false, locked: true },
      ],
    },
    {
      id: 3,
      title: "የአዲስ ኪዳን መጽሐፍ",
      lessons: [
        { id: 9, title: "የወንጌል መግቢያ", duration: "30 ደቂቃ", type: "video", completed: false, locked: true },
        { id: 10, title: "የእየሱስ ክርስቶስ ታሪክ", duration: "45 ደቂቃ", type: "video", completed: false, locked: true },
        { id: 11, title: "የሐዋርያት ስራ", duration: "35 ደቂቃ", type: "reading", completed: false, locked: true },
        { id: 12, title: "ክፍል 3 ፈተና", duration: "25 ደቂቃ", type: "quiz", completed: false, locked: true },
      ],
    },
  ]

  const resources = [
    { title: "የትምህርት መመሪያ", type: "PDF", size: "2.5 MB" },
    { title: "የመጽሐፍ ቅዱስ ጥናት ማስታወሻ", type: "PDF", size: "1.8 MB" },
    { title: "የአማርኛ መዝሙር", type: "Audio", size: "5.2 MB" },
    { title: "የትምህርት ስላይድ", type: "PowerPoint", size: "3.1 MB" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Course Header */}
        <section className="py-12 bg-gradient-to-br from-secondary via-secondary/95 to-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-[2fr,1fr] gap-8 items-start">
                <div className="space-y-4">
                  <Badge className="bg-primary/10 text-primary border-primary/30">እለታዊ ክፍል</Badge>
                  <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">የእለታዊ የሰንበት ትምህርት</h1>
                  <p className="text-lg text-primary/80 leading-relaxed">
                    መሰረታዊ የኦርቶዶክስ እምነት ትምህርት እና የመጽሐፍ ቅዱስ ጥናት - Daily Sunday School Curriculum
                  </p>
                  <div className="flex items-center gap-6 pt-4">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      <span className="text-primary/80">24 ትምህርቶች</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      <span className="text-primary/80">6 ወራት</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      <span className="text-primary/80">2/24 የተጠናቀቀ</span>
                    </div>
                  </div>
                </div>

                <Card className="bg-card/80 backdrop-blur border-primary/20">
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">የእርስዎ እድገት</span>
                        <span className="font-medium">8%</span>
                      </div>
                      <div className="w-full bg-secondary/20 rounded-full h-3">
                        <div className="bg-primary h-3 rounded-full transition-all" style={{ width: "8%" }} />
                      </div>
                    </div>
                    <div className="pt-4 space-y-3">
                      <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                        <PlayCircle className="w-4 h-4 mr-2" />
                        ትምህርት ይቀጥሉ
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
                      >
                        የኮርሱ መግቢያ
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Course Content */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <Tabs defaultValue="curriculum" className="space-y-8">
                <TabsList className="grid w-full grid-cols-3 bg-muted">
                  <TabsTrigger value="curriculum">የት/ት ሰሌዳ</TabsTrigger>
                  <TabsTrigger value="resources">ግብዓቶች</TabsTrigger>
                  <TabsTrigger value="discussions">ውይይቶች</TabsTrigger>
                </TabsList>

                <TabsContent value="curriculum" className="space-y-6">
                  {modules.map((module, moduleIndex) => (
                    <Card key={module.id} className="border-2 hover:shadow-lg transition-all">
                      <CardHeader className="bg-muted/30">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl">
                            <span className="text-primary mr-2">ክፍል {moduleIndex + 1}:</span>
                            {module.title}
                          </CardTitle>
                          <Badge variant="secondary">{module.lessons.length} ትምህርቶች</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="divide-y">
                          {module.lessons.map((lesson, lessonIndex) => (
                            <div
                              key={lesson.id}
                              className={`p-4 hover:bg-muted/30 transition-colors ${
                                lesson.locked ? "opacity-60" : "cursor-pointer"
                              }`}
                            >
                              <div className="flex items-center gap-4">
                                <div
                                  className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                                    lesson.completed
                                      ? "bg-ethiopian-green/10"
                                      : lesson.locked
                                        ? "bg-muted"
                                        : "bg-primary/10"
                                  }`}
                                >
                                  {lesson.completed ? (
                                    <CheckCircle className="w-5 h-5 text-ethiopian-green" />
                                  ) : lesson.locked ? (
                                    <Lock className="w-5 h-5 text-muted-foreground" />
                                  ) : lesson.type === "video" ? (
                                    <Video className="w-5 h-5 text-primary" />
                                  ) : lesson.type === "reading" ? (
                                    <FileText className="w-5 h-5 text-primary" />
                                  ) : (
                                    <BookOpen className="w-5 h-5 text-primary" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-medium text-secondary">
                                    {moduleIndex + 1}.{lessonIndex + 1} {lesson.title}
                                  </h4>
                                  <div className="flex items-center gap-3 mt-1">
                                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                                      <Clock className="w-3 h-3" />
                                      {lesson.duration}
                                    </span>
                                    <Badge
                                      variant="outline"
                                      className={`text-xs ${
                                        lesson.type === "video"
                                          ? "border-primary text-primary"
                                          : lesson.type === "quiz"
                                            ? "border-accent text-accent"
                                            : "border-ethiopian-green text-ethiopian-green"
                                      }`}
                                    >
                                      {lesson.type === "video" ? "ቪዲዮ" : lesson.type === "quiz" ? "ፈተና" : "ንባብ"}
                                    </Badge>
                                  </div>
                                </div>
                                {!lesson.locked && (
                                  <Button size="sm" variant={lesson.completed ? "outline" : "default"}>
                                    {lesson.completed ? "እንደገና ይመልከቱ" : "ይጀምሩ"}
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="resources" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>የትምህርት ግብዓቶች</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {resources.map((resource, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 rounded-lg border hover:border-primary transition-all hover:shadow-md"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-primary/10 rounded-lg">
                                <FileText className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <h4 className="font-medium text-secondary">{resource.title}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {resource.type} • {resource.size}
                                </p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline" className="flex items-center gap-2 bg-transparent">
                              <Download className="w-4 h-4" />
                              አውርድ
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="discussions" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>የክፍል ውይይቶች</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12 space-y-4">
                        <div className="inline-flex p-4 bg-muted rounded-full">
                          <BookOpen className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground">ገና ምንም ውይይት የለም። የመጀመሪያው ይሁኑ!</p>
                        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">ውይይት ይጀምሩ</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
