import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, BookOpen, Building, CheckCircle, Star, TrendingUp } from "lucide-react"

export default function DonatePage() {
  const donationOptions = [
    {
      amount: "100",
      title: "መሰረታዊ ድጋፍ",
      description: "ለአንድ ተማሪ የወር መጽሐፍ ይግዙ",
      icon: BookOpen,
      color: "primary",
    },
    {
      amount: "500",
      title: "ወርሃዊ ድጋፍ",
      description: "ለአምስት ተማሪዎች የትምህርት ዕቃ",
      icon: Users,
      color: "accent",
      popular: true,
    },
    {
      amount: "1000",
      title: "ልዩ ድጋፍ",
      description: "ለክፍል የመማሪያ መሳሪያዎች",
      icon: Building,
      color: "ethiopian-green",
    },
  ]

  const impactStats = [
    { label: "የተደገፉ ተማሪዎች", value: "350+", icon: Users },
    { label: "የተሰበሰበ መዋጮ", value: "85,000 ብር", icon: Heart },
    { label: "ያገለገሉ ቤተሰቦች", value: "200+", icon: Star },
    { label: "የተገዙ መጻሕፍት", value: "500+", icon: BookOpen },
  ]

  const recentDonors = [
    { name: "ተስፋዬ አበበ", amount: "500 ብር", date: "ዛሬ" },
    { name: "ምስጋና ገብረ", amount: "1,000 ብር", date: "ትላንት" },
    { name: "ሳሙኤል ተስፋዬ", amount: "300 ብር", date: "2 ቀናት በፊት" },
    { name: "የሰጪ ስም የተደበቀ", amount: "2,000 ብር", date: "3 ቀናት በፊት" },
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
              <div className="inline-flex p-4 bg-primary/10 rounded-full animate-scale-in">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight animate-fade-up">
                የእርስዎ ድጋፍ ትውልድን ይቀይራል
              </h1>
              <p className="text-lg md:text-xl text-primary/80 max-w-2xl mx-auto leading-relaxed">
                ለመራሔ ብርሀናት የሰንበት ትምህርት ቤት የሚያደርጉት መዋጮ ህጻናትን በእምነት እና በእውቀት ለማደግ ይረዳል
              </p>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">የድጋፍዎ ተጽእኖ</h2>
                <p className="text-lg text-muted-foreground">እርስዎ ያደረጉት ለውጥ - በሁሉም አቅጣጫ የሚታይ የእርዳታ ውጤት</p>
              </div>

              <div className="grid md:grid-cols-4 gap-6 mb-12">
                {impactStats.map((stat, index) => (
                  <Card
                    key={index}
                    className="border-2 hover:border-primary transition-all hover:shadow-lg group text-center"
                  >
                    <CardContent className="p-6 space-y-3">
                      <div className="inline-flex p-3 bg-primary/10 rounded-full group-hover:scale-110 transition-transform">
                        <stat.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-3xl font-bold text-secondary">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Donation Options */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">የመዋጮ አማራጮች</h2>
                <p className="text-lg text-muted-foreground">በእርስዎ አቅም መሠረት የሚመቹ የድጋፍ መንገዶች ይምረጡ</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {donationOptions.map((option, index) => (
                  <Card
                    key={index}
                    className={`border-2 transition-all hover:shadow-2xl group relative ${
                      option.popular ? "border-accent scale-105" : "hover:border-primary"
                    }`}
                  >
                    {option.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <Badge className="bg-accent text-accent-foreground shadow-lg">በጣም ታዋቂ</Badge>
                      </div>
                    )}
                    <CardContent className="p-8 text-center space-y-6">
                      <div
                        className={`inline-flex p-4 bg-${option.color}/10 rounded-xl group-hover:scale-110 transition-transform`}
                      >
                        <option.icon className={`w-10 h-10 text-${option.color}`} />
                      </div>
                      <div>
                        <div className="text-4xl font-bold text-secondary mb-2">{option.amount} ብር</div>
                        <h3 className="text-xl font-bold text-secondary mb-2">{option.title}</h3>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                      <Button
                        className={`w-full ${
                          option.popular
                            ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                            : "bg-primary hover:bg-primary/90 text-secondary"
                        }`}
                      >
                        <Heart className="w-4 h-4 mr-2" />
                        አሁን ይስጡ
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Custom Amount */}
              <Card className="border-2 border-primary/30">
                <CardContent className="p-8">
                  <div className="max-w-2xl mx-auto space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-secondary mb-2">ልዩ መጠን</h3>
                      <p className="text-muted-foreground">የእርስዎን የድጋፍ መጠን ይምረጡ</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1">
                        <input
                          type="number"
                          placeholder="መጠኑን ያስገቡ (ብር)"
                          className="w-full px-4 py-3 rounded-lg border-2 border-primary/30 bg-background text-foreground focus:outline-none focus:border-primary text-lg"
                        />
                      </div>
                      <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 whitespace-nowrap">
                        <Heart className="w-4 h-4 mr-2" />
                        መዋጮ ያድርጉ
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Recent Donors */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-[2fr,1fr] gap-12">
                {/* Donors List */}
                <div>
                  <div className="mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4 flex items-center gap-3">
                      <Star className="w-8 h-8 text-primary fill-primary" />
                      የቅርብ ጊዜ ሰጪዎች
                    </h2>
                    <p className="text-lg text-muted-foreground">አመስጋኝ ነን! እግዚአብሔር ይክፈልልዎ</p>
                  </div>

                  <div className="space-y-4">
                    {recentDonors.map((donor, index) => (
                      <Card key={index} className="border-2 hover:border-primary transition-all hover:shadow-lg">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                <Heart className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-secondary">{donor.name}</h4>
                                <p className="text-sm text-muted-foreground">{donor.date}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xl font-bold text-accent">{donor.amount}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Why Donate */}
                <div className="space-y-6">
                  <Card className="border-2 bg-gradient-to-br from-primary/5 to-accent/5">
                    <CardHeader>
                      <CardTitle className="text-secondary flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-primary" />
                        ለምን ድጋፍ ማድረግ ይገባል?
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {["ህጻናትን በእምነት ማደግ", "የትምህርት አቅም መገንባት", "የማህበረሰብ ተሳትፎ", "የቤተ ክርስቲያን አገልግሎት"].map(
                          (item, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-ethiopian-green flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-muted-foreground">{item}</span>
                            </div>
                          ),
                        )}
                      </div>
                      <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-4">
                        የበለጠ ይወቁ
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-secondary via-secondary/95 to-secondary">
          <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto border-primary/20">
              <CardContent className="p-12 text-center space-y-6">
                <div className="inline-flex p-4 bg-primary/10 rounded-full">
                  <Heart className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-primary leading-tight">ዛሬ ለውጥ ያድርጉ</h2>
                <p className="text-lg text-primary/80 max-w-2xl mx-auto leading-relaxed">
                  እያንዳንዱ መዋጮ ለትውልድ መልካም ወደፊት ይሠራል። አሁን በመስጠት በእምነት እና በእውቀት እንዲያድጉ ያግዙ።
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg">
                    <Heart className="w-5 h-5 mr-2" />
                    አሁን ይስጡ
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-secondary px-8 py-6 text-lg bg-transparent"
                  >
                    ያግኙን
                  </Button>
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
