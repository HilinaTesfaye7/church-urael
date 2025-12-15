import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Calendar, User, Clock, TrendingUp, Star, Heart, Bookmark } from "lucide-react"

export default function MagazinePage() {
  const featuredArticle = {
    title: "የመራሔ ብርሀናት የሰንበት ትምህርት ቤት - አዲስ የትምህርት ዓመት",
    excerpt:
      "አዲስ የትምህርት ዓመት የሚጀምር ሲሆን የመራሔ ብርሀናት የሰንበት ትምህርት ቤት በልዩ ዝግጅት እና በመርሃ ግብር ማሻሻያ ዝግጁ ሆኗል። የኦርቶዶክስ እምነት መሰረቶችን በማስተማር እና ትውልድን በማንቃት ላይ ያተኮረ...",
    image: "/magazine-featured.jpg",
    author: "መምህር ገብረ ማርያም",
    date: "ህዳር 15, 2017",
    readTime: "8 ደቂቃ",
    category: "ዜና",
  }

  const articles = [
    {
      id: 1,
      title: "የኦርቶዶክስ እምነት መሰረቶች",
      excerpt: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን እምነት መሰረቶች እና መርሆዎች...",
      image: "/magazine-article-1.jpg",
      author: "ቀሲስ ዮሐንስ",
      date: "ህዳር 12, 2017",
      readTime: "5 ደቂቃ",
      category: "እምነት",
    },
    {
      id: 2,
      title: "የቅዳሴ ትምህርት - መሰረታዊ መመሪያ",
      excerpt: "የቅዳሴ አገልግሎት እና የእምነት ሥርዓት ለማሰልጠን የሚያስፈልጉ መሰረታዊ መመሪያዎች...",
      image: "/magazine-article-2.jpg",
      author: "ቀሲስ አባተ",
      date: "ህዳር 10, 2017",
      readTime: "7 ደቂቃ",
      category: "ትምህርት",
    },
    {
      id: 3,
      title: "የባህል እና የእምነት ውህደት",
      excerpt: "የኢትዮጵያ ባህል እና የኦርቶዶክስ እምነት መተሳሰብ እና ውህደት...",
      image: "/magazine-article-3.jpg",
      author: "መምህር አስናቀ",
      date: "ህዳር 8, 2017",
      readTime: "6 ደቂቃ",
      category: "ባህል",
    },
    {
      id: 4,
      title: "የመጽሐፍ ቅዱስ ጥናት ዘዴዎች",
      excerpt: "ውጤታማ የመጽሐፍ ቅዱስ ጥናት ለማድረግ የሚያስፈልጉ ዘዴዎች እና መመሪያዎች...",
      image: "/magazine-article-4.jpg",
      author: "መምህር ተስፋዬ",
      date: "ህዳር 5, 2017",
      readTime: "10 ደቂቃ",
      category: "ጥናት",
    },
    {
      id: 5,
      title: "የሰንበት ትምህርት ቤት ታሪክ",
      excerpt: "የመራሔ ብርሀናት የሰንበት ትምህርት ቤት መጀመሪያ እና ታሪካዊ አስተዳደግ...",
      image: "/magazine-article-5.jpg",
      author: "መምህር ገብረ",
      date: "ህዳር 3, 2017",
      readTime: "9 ደቂቃ",
      category: "ታሪክ",
    },
    {
      id: 6,
      title: "ለወጣቶች የእምነት መመሪያ",
      excerpt: "ወጣቶች የእምነት ህይወታቸውን እንዴት እንደሚገነቡ እና እንደሚያጠናክሩ...",
      image: "/magazine-article-6.jpg",
      author: "መምህር ሳሙኤል",
      date: "ህዳር 1, 2017",
      readTime: "8 ደቂቃ",
      category: "ወጣቶች",
    },
  ]

  const categories = ["ሁሉም", "ዜና", "እምነት", "ትምህርት", "ባህል", "ታሪክ", "ወጣቶች", "ጥናት"]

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
                የመራሔ ብርሀናት መጽሄት
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight animate-fade-up">ዲጂታል መጽሔት</h1>
              <p className="text-lg md:text-xl text-primary/80 max-w-2xl mx-auto leading-relaxed">
                መጣጥፎች፣ ትምህርቶች እና የማህበረሰብ ታሪኮች - በእምነት፣ በባህል እና በትምህርት ላይ የሚያተኩር
              </p>
              <div className="flex items-center justify-center gap-4 pt-4">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-6">
                  <BookOpen className="w-4 h-4 mr-2" />
                  ለጽሑፎች ይመዝገቡ
                </Button>
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-secondary bg-transparent px-6"
                >
                  ታዋቂዎች
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-secondary flex items-center gap-2">
                <Star className="w-6 h-6 text-primary fill-primary" />
                ዋና መጣጥፍ
              </h2>
            </div>

            <Card className="overflow-hidden border-2 hover:border-primary transition-all hover:shadow-2xl group">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-muted">
                  <img
                    src={featuredArticle.image || "/placeholder.svg"}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-accent text-accent-foreground">የቀን ጽሁፍ</Badge>
                  </div>
                </div>
                <CardContent className="p-8 md:p-12 flex flex-col justify-center space-y-6">
                  <Badge variant="secondary" className="w-fit bg-primary/10 text-primary hover:bg-primary/20">
                    {featuredArticle.category}
                  </Badge>
                  <h2 className="text-3xl md:text-4xl font-bold text-secondary leading-tight group-hover:text-accent transition-colors text-balance">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">{featuredArticle.excerpt}</p>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground pt-4">
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {featuredArticle.author}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {featuredArticle.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {featuredArticle.readTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 pt-4">
                    <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      ሙሉውን ያንብቡ
                      <TrendingUp className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                    >
                      <Bookmark className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 bg-muted/30 border-y">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  className={`flex-shrink-0 ${
                    category === "ሁሉም"
                      ? "bg-primary text-secondary border-primary hover:bg-primary/90"
                      : "border-primary/30 text-secondary hover:bg-primary/10 bg-transparent"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl md:text-3xl font-bold text-secondary">የቅርብ ጊዜ መጣጥፎች</h2>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                ሁሉንም ይመልከቱ
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <Card
                  key={article.id}
                  className="group border-2 hover:border-primary transition-all hover:shadow-xl cursor-pointer overflow-hidden animate-fade-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-secondary/90 text-primary border-primary/30">{article.category}</Badge>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-secondary line-clamp-2 group-hover:text-accent transition-colors leading-tight">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{article.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">{article.author}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {article.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {article.readTime}
                          </span>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="text-accent hover:text-accent/90 hover:bg-accent/10">
                        ያንብቡ
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-gradient-to-br from-secondary via-secondary/95 to-secondary">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto border-primary/20">
              <CardContent className="p-12 text-center space-y-6">
                <div className="inline-flex p-4 bg-primary/10 rounded-full">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary">ለሳምንታዊ ጽሑፎች ይመዝገቡ</h2>
                <p className="text-lg text-primary/80 max-w-xl mx-auto leading-relaxed">
                  አዲስ መጣጥፎች፣ ትምህርቶች እና የማህበረሰብ ዜና ወደ ኢሜልዎ በቀጥታ ይድረሰዎት
                </p>
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
                  <input
                    type="email"
                    placeholder="የኢሜል አድራሻዎ"
                    className="flex-1 px-4 py-3 rounded-lg border-2 border-primary/30 bg-background text-foreground focus:outline-none focus:border-primary"
                  />
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-6">ይመዝገቡ</Button>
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
