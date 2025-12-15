import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageCircle, ThumbsUp, Share2, User, Clock, BookOpen, Send, TrendingUp } from "lucide-react"

export default function CommunityPage() {
  const weeklyQuestions = [
    {
      id: 1,
      question: "የእምነት እና የስራ ግንኙነት ምንድን ነው?",
      author: "መምህር ገብረ",
      date: "2 ቀናት በፊት",
      answers: 12,
      likes: 45,
      category: "እምነት",
    },
    {
      id: 2,
      question: "ቅዳሴን በተገቢው መንፈስ እንዴት እንከታተላለን?",
      author: "ቀሲስ ዮሐንስ",
      date: "3 ቀናት በፊት",
      answers: 8,
      likes: 32,
      category: "ቅዳሴ",
    },
    {
      id: 3,
      question: "የመጽሐፍ ቅዱስ ጥናትን ውጤታማ ለማድረግ ምን ማድረግ አለብን?",
      author: "መምህር አስናቀ",
      date: "5 ቀናት በፊት",
      answers: 15,
      likes: 58,
      category: "ጥናት",
    },
  ]

  const discussions = [
    {
      id: 1,
      title: "የኦርቶዶክስ እምነት መሰረቶች ክርክር",
      excerpt: "እምነታችን የተመሰረተበት መሰረታዊ መርሆዎች ምንድን ናቸው? እንወያይ...",
      author: "ተስፋዬ አበበ",
      avatar: "/avatar-1.jpg",
      date: "1 ሰዓት በፊት",
      replies: 23,
      likes: 67,
      isActive: true,
    },
    {
      id: 2,
      title: "የቤተ ክርስቲያን ባህል እና ዘመናዊነት",
      excerpt: "ባህላዊ እሴቶቻችንን እንደጠበቅን በዘመናዊ ዘመን እንዴት መኖር እንችላለን?",
      author: "ሳሙኤል ተስፋዬ",
      avatar: "/avatar-2.jpg",
      date: "4 ሰዓት በፊት",
      replies: 45,
      likes: 92,
      isActive: true,
    },
    {
      id: 3,
      title: "ለወጣቶች የእምነት አቅጣጫ",
      excerpt: "ወጣቶች የእምነት ህይወታቸውን እንዴት ማጠናከር ይችላሉ? ልምድዎን ያካፍሉ...",
      author: "ሄኖክ መለሰ",
      avatar: "/avatar-3.jpg",
      date: "1 ቀን በፊት",
      replies: 31,
      likes: 78,
      isActive: false,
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
              <Badge className="bg-primary/10 text-primary border-primary/30 hover:bg-primary/20">የማህበረሰብ መድረክ</Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight animate-fade-up">
                ማህበረሰብ እና ውይይት
              </h1>
              <p className="text-lg md:text-xl text-primary/80 max-w-2xl mx-auto leading-relaxed">
                ጥያቄዎችን ይጠይቁ፣ ልምድ ያካፍሉ፣ እና በእምነት ጉዞ ላይ አብረው ይመክሩ
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: MessageCircle, label: "ውይይቶች", value: "250+", color: "primary" },
                { icon: User, label: "አባላት", value: "500+", color: "accent" },
                { icon: ThumbsUp, label: "መልሶች", value: "1,200+", color: "ethiopian-green" },
                { icon: TrendingUp, label: "ንቁ", value: "45", color: "primary" },
              ].map((stat, index) => (
                <div key={index} className="text-center group cursor-pointer">
                  <div
                    className={`inline-flex p-3 bg-${stat.color}/10 rounded-full mb-2 group-hover:scale-110 transition-transform`}
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-secondary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
              {/* Main Feed */}
              <div className="space-y-6">
                <Tabs defaultValue="questions" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <TabsList className="bg-muted">
                      <TabsTrigger value="questions">ሳምንታዊ ጥያቄዎች</TabsTrigger>
                      <TabsTrigger value="discussions">ውይይቶች</TabsTrigger>
                    </TabsList>
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      <Send className="w-4 h-4 mr-2" />
                      አዲስ ጥያቄ
                    </Button>
                  </div>

                  <TabsContent value="questions" className="space-y-4">
                    {weeklyQuestions.map((question) => (
                      <Card
                        key={question.id}
                        className="border-2 hover:border-primary transition-all hover:shadow-lg group cursor-pointer"
                      >
                        <CardContent className="p-6 space-y-4">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                                <MessageCircle className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
                              </div>
                            </div>
                            <div className="flex-1 space-y-3">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 space-y-2">
                                  <Badge variant="secondary" className="bg-accent/10 text-accent hover:bg-accent/20">
                                    {question.category}
                                  </Badge>
                                  <h3 className="text-xl font-bold text-secondary group-hover:text-accent transition-colors leading-tight">
                                    {question.question}
                                  </h3>
                                </div>
                              </div>
                              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <User className="w-4 h-4" />
                                  {question.author}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {question.date}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 pt-3 border-t">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-primary hover:text-accent hover:bg-primary/10"
                                >
                                  <MessageCircle className="w-4 h-4 mr-2" />
                                  {question.answers} መልሶች
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-primary hover:text-accent hover:bg-primary/10"
                                >
                                  <ThumbsUp className="w-4 h-4 mr-2" />
                                  {question.likes}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-primary hover:text-accent hover:bg-primary/10"
                                >
                                  <Share2 className="w-4 h-4 mr-2" />
                                  አጋራ
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="discussions" className="space-y-4">
                    {discussions.map((discussion) => (
                      <Card
                        key={discussion.id}
                        className="border-2 hover:border-primary transition-all hover:shadow-lg group cursor-pointer"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 bg-muted rounded-full overflow-hidden">
                                <img
                                  src={discussion.avatar || "/placeholder.svg"}
                                  alt={discussion.author}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </div>
                            <div className="flex-1 space-y-3">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                  {discussion.isActive && (
                                    <Badge className="bg-ethiopian-green/10 text-ethiopian-green mb-2">ንቁ ውይይት</Badge>
                                  )}
                                  <h3 className="text-xl font-bold text-secondary group-hover:text-accent transition-colors">
                                    {discussion.title}
                                  </h3>
                                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                                    {discussion.excerpt}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <span className="font-medium">{discussion.author}</span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {discussion.date}
                                </span>
                              </div>
                              <div className="flex items-center gap-4 pt-3 border-t">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-primary hover:text-accent hover:bg-primary/10"
                                >
                                  <MessageCircle className="w-4 h-4 mr-2" />
                                  {discussion.replies} ምላሾች
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-primary hover:text-accent hover:bg-primary/10"
                                >
                                  <ThumbsUp className="w-4 h-4 mr-2" />
                                  {discussion.likes}
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Popular Topics */}
                <Card className="border-2">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-lg font-bold text-secondary flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      ታዋቂ ርዕሶች
                    </h3>
                    <div className="space-y-2">
                      {["እምነት", "ቅዳሴ", "መጽሐፍ ቅዱስ", "ባህል", "ወጣቶች", "ጥናት"].map((topic) => (
                        <Button
                          key={topic}
                          variant="ghost"
                          className="w-full justify-start text-muted-foreground hover:text-accent hover:bg-primary/10"
                        >
                          #{topic}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Community Guidelines */}
                <Card className="border-2 bg-muted/30">
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-lg font-bold text-secondary flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      የማህበረሰብ መመሪያዎች
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>በአክብሮት እና በእምነት ይወያዩ</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>የተረጋገጠ መረጃ ያካፍሉ</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>ሌሎችን በፍቅር ይርዱ</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>ጥያቄዎችን በጥልቀት ይጠይቁ</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
