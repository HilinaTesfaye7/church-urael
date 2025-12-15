import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Video, ImageIcon, Music, Play, Eye, Heart, Share2, Clock, Calendar } from "lucide-react"

export default function MediaPage() {
  const videos = [
    {
      id: 1,
      title: "የእየሱስ ክርስቶስ ትምህርት - ክፍል 1",
      thumbnail: "/media-video-1.jpg",
      duration: "45:23",
      views: "1,234",
      date: "ህዳር 10, 2017",
      category: "ትምህርት",
    },
    {
      id: 2,
      title: "የቅዳሴ ትምህርት - መሰረታዊ ትምህርቶች",
      thumbnail: "/media-video-2.jpg",
      duration: "32:15",
      views: "892",
      date: "ህዳር 8, 2017",
      category: "የቅዳሴ ትምህርት",
    },
    {
      id: 3,
      title: "የመጽሐፍ ቅዱስ ጥናት - ኦሪት ዘፍጥረት",
      thumbnail: "/media-video-3.jpg",
      duration: "38:47",
      views: "1,567",
      date: "ህዳር 5, 2017",
      category: "መጽሐፍ ቅዱስ",
    },
    {
      id: 4,
      title: "የአማርኛ መዝሙር - ዝማሬያት ስብስብ",
      thumbnail: "/media-video-4.jpg",
      duration: "28:30",
      views: "2,103",
      date: "ህዳር 3, 2017",
      category: "መዝሙር",
    },
  ]

  const posts = [
    {
      id: 1,
      title: "የሰንበት ትምህርት ቤት አዲስ መርሃ ግብር",
      excerpt: "አዲስ የትምህርት ዓመት የሚጀምር ሲሆን ልዩ የመርሃ ግብር ማስተካከያ ተደርጓል...",
      image: "/media-post-1.jpg",
      author: "መምህር ገብረ",
      date: "ህዳር 12, 2017",
      likes: 45,
      category: "ዜና",
    },
    {
      id: 2,
      title: "የኦርቶዶክስ እምነት መሰረቶች",
      excerpt: "የኦርቶዶክስ ተዋሕዶ እምነት መሰረታዊ መርሆዎች እና ታሪካዊ አስተዳደግ...",
      image: "/media-post-2.jpg",
      author: "ቀሲስ ዮሐንስ",
      date: "ህዳር 10, 2017",
      likes: 67,
      category: "ትምህርት",
    },
    {
      id: 3,
      title: "የቤተ ክርስቲያን ታሪክ እና ባህል",
      excerpt: "የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ታሪክ እና የባህል ውርስ...",
      image: "/media-post-3.jpg",
      author: "መምህር አስናቀ",
      date: "ህዳር 8, 2017",
      likes: 89,
      category: "ባህል",
    },
  ]

  const audio = [
    { id: 1, title: "የሰንበት መዝሙር - ክፍል 1", duration: "15:30", plays: "543" },
    { id: 2, title: "የቅዳሴ ዝማሬ ስብስብ", duration: "22:45", plays: "721" },
    { id: 3, title: "የመጽሐፍ ቅዱስ ንባብ", duration: "18:20", plays: "432" },
    { id: 4, title: "የእምነት መዝሙር", duration: "12:15", plays: "678" },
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
              <Badge className="bg-primary/10 text-primary border-primary/30 hover:bg-primary/20">የግብአት ማእከል</Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight animate-fade-up">
                ሚዲያ እና ይዘት ማእከል
              </h1>
              <p className="text-lg md:text-xl text-primary/80 max-w-2xl mx-auto leading-relaxed">
                ቪዲዮዎች፣ ምስሎች፣ ድምጾች እና መጣጥፎች - ለትምህርት እና ለመዝናኛ የሚያገለግሉ ይዘቶች
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Video, label: "ቪዲዮዎች", value: "150+", color: "accent" },
                { icon: ImageIcon, label: "ምስሎች", value: "500+", color: "primary" },
                { icon: Music, label: "ድምጾች", value: "200+", color: "ethiopian-green" },
                { icon: Eye, label: "ጠቅላላ እይታ", value: "50K+", color: "accent" },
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
            <Tabs defaultValue="videos" className="space-y-8">
              <TabsList className="grid w-full grid-cols-4 bg-muted max-w-2xl mx-auto">
                <TabsTrigger value="videos">ቪዲዮዎች</TabsTrigger>
                <TabsTrigger value="posts">መጣጥፎች</TabsTrigger>
                <TabsTrigger value="audio">ድምጾች</TabsTrigger>
                <TabsTrigger value="gallery">ምስሎች</TabsTrigger>
              </TabsList>

              {/* Videos Tab */}
              <TabsContent value="videos" className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-secondary">ቪዲዮ ትምህርቶች</h2>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                    ሁሉንም ይመልከቱ
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {videos.map((video) => (
                    <Card
                      key={video.id}
                      className="group border-2 hover:border-primary transition-all hover:shadow-xl cursor-pointer overflow-hidden"
                    >
                      <div className="relative aspect-video overflow-hidden bg-muted">
                        <img
                          src={video.thumbnail || "/placeholder.svg"}
                          alt={video.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-lg">
                            <Play className="w-8 h-8 text-accent-foreground ml-1" />
                          </div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-secondary/90 text-primary px-2 py-1 rounded text-xs font-medium">
                          {video.duration}
                        </div>
                      </div>
                      <CardContent className="p-4 space-y-3">
                        <Badge variant="secondary" className="text-xs bg-primary/10 text-primary hover:bg-primary/20">
                          {video.category}
                        </Badge>
                        <h3 className="font-semibold text-secondary line-clamp-2 group-hover:text-accent transition-colors">
                          {video.title}
                        </h3>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {video.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {video.date}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Posts Tab */}
              <TabsContent value="posts" className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-secondary">መጣጥፎች እና ዜናዎች</h2>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                    ሁሉንም ይመልከቱ
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {posts.map((post) => (
                    <Card
                      key={post.id}
                      className="group border-2 hover:border-primary transition-all hover:shadow-xl cursor-pointer overflow-hidden"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs bg-accent/10 text-accent">
                            {post.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {post.date}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-secondary line-clamp-2 group-hover:text-accent transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{post.excerpt}</p>
                        <div className="flex items-center justify-between pt-4 border-t">
                          <span className="text-sm text-muted-foreground">{post.author}</span>
                          <div className="flex items-center gap-4">
                            <button className="flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors">
                              <Heart className="w-4 h-4" />
                              <span className="text-sm">{post.likes}</span>
                            </button>
                            <button className="text-muted-foreground hover:text-accent transition-colors">
                              <Share2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Audio Tab */}
              <TabsContent value="audio" className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-secondary">የድምጽ ስብስቦች</h2>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                    ሁሉንም ይመልከቱ
                  </Button>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                  {audio.map((track, index) => (
                    <Card
                      key={track.id}
                      className="border-2 hover:border-primary transition-all hover:shadow-lg group cursor-pointer"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center gap-6">
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 bg-ethiopian-green/10 rounded-lg flex items-center justify-center group-hover:bg-ethiopian-green transition-colors">
                              <Music className="w-8 h-8 text-ethiopian-green group-hover:text-white transition-colors" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg text-secondary group-hover:text-accent transition-colors">
                                  {track.title}
                                </h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {track.duration}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Play className="w-3 h-3" />
                                    {track.plays} ተጫውቷል
                                  </span>
                                </div>
                              </div>
                              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                                <Play className="w-4 h-4 mr-1" />
                                አጫውት
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Gallery Tab */}
              <TabsContent value="gallery" className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-secondary">የምስል መድብር</h2>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                    ሁሉንም ይመልከቱ
                  </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                    <Card
                      key={item}
                      className="group border-2 hover:border-primary transition-all hover:shadow-xl cursor-pointer overflow-hidden"
                    >
                      <div className="relative aspect-square overflow-hidden bg-muted">
                        <img
                          src={`/media-gallery-${item}.jpg`}
                          alt={`Gallery ${item}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-secondary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
