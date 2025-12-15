import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, CheckCircle, XCircle, Clock, TrendingUp, Download } from "lucide-react"

export default function AttendancePage() {
  const attendanceStats = [
    { label: "የዛሬ መገኘት", value: "92%", icon: CheckCircle, color: "ethiopian-green" },
    { label: "ሳምንታዊ አማካይ", value: "87%", icon: TrendingUp, color: "primary" },
    { label: "ጠቅላላ ተማሪዎች", value: "485", icon: Users, color: "accent" },
    { label: "የዛሬ ክፍሎች", value: "12", icon: Clock, color: "primary" },
  ]

  const todayAttendance = [
    { class: "እለታዊ ክፍል - ክፍል ሀ", time: "9:00 ጠዋት", present: 28, absent: 2, total: 30, rate: 93 },
    { class: "የቅዳሴ ክፍል - ክፍል ለ", time: "10:30 ጠዋት", present: 22, absent: 3, total: 25, rate: 88 },
    { class: "የተልዕኮ ክፍል - ክፍል ሐ", time: "2:00 ከሰዓት", present: 18, absent: 2, total: 20, rate: 90 },
  ]

  const studentAttendance = [
    { name: "ተስፋዬ አበበ", class: "እለታዊ ክፍል", thisMonth: 15, total: 18, rate: 83 },
    { name: "ምስጋና ገብረ", class: "የቅዳሴ ክፍል", thisMonth: 17, total: 18, rate: 94 },
    { name: "ሳሙኤል ተስፋዬ", class: "የተልዕኮ ክፍል", thisMonth: 16, total: 18, rate: 89 },
    { name: "ሄኖክ መለሰ", class: "እለታዊ ክፍል", thisMonth: 14, total: 18, rate: 78 },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-secondary via-secondary/95 to-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/30">የመገኘት ክትትል</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">መገኘት እና ክትትል</h1>
              <p className="text-lg text-primary/80 max-w-2xl mx-auto leading-relaxed">
                የተማሪዎች እና የመምህራን የመገኘት ታሪክ፣ ሪፖርቶች እና ስታቲስቲክስ
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 bg-background border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {attendanceStats.map((stat, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-all hover:shadow-lg group">
                  <CardContent className="p-6 text-center">
                    <div
                      className={`inline-flex p-3 bg-${stat.color}/10 rounded-full mb-3 group-hover:scale-110 transition-transform`}
                    >
                      <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                    </div>
                    <div className="text-3xl font-bold text-secondary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="space-y-8">
              {/* Today's Attendance */}
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      የዛሬ መገኘት
                    </CardTitle>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      ወደ Excel
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {todayAttendance.map((item, index) => (
                      <div key={index} className="p-6 border rounded-lg hover:border-primary transition-all">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="font-semibold text-lg text-secondary">{item.class}</h4>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {item.time}
                            </p>
                          </div>
                          <Badge
                            className={
                              item.rate >= 90
                                ? "bg-ethiopian-green/10 text-ethiopian-green"
                                : item.rate >= 80
                                  ? "bg-primary/10 text-primary"
                                  : "bg-accent/10 text-accent"
                            }
                          >
                            {item.rate}%
                          </Badge>
                        </div>
                        <div className="flex items-center gap-8 text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-ethiopian-green" />
                            <span className="text-muted-foreground">ተገኝተዋል:</span>
                            <span className="font-medium text-secondary">{item.present}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <XCircle className="w-4 h-4 text-accent" />
                            <span className="text-muted-foreground">አልተገኙም:</span>
                            <span className="font-medium text-secondary">{item.absent}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-primary" />
                            <span className="text-muted-foreground">ጠቅላላ:</span>
                            <span className="font-medium text-secondary">{item.total}</span>
                          </div>
                        </div>
                        <div className="mt-4">
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-ethiopian-green h-2 rounded-full transition-all"
                              style={{ width: `${item.rate}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Student Attendance Records */}
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-primary" />
                      የተማሪዎች መገኘት ሪኮርድ
                    </CardTitle>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      ሁሉንም ይመልከቱ
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-semibold text-sm text-secondary">የተማሪ ስም</th>
                          <th className="text-left py-3 px-4 font-semibold text-sm text-secondary">ክፍል</th>
                          <th className="text-center py-3 px-4 font-semibold text-sm text-secondary">የወሩ መገኘት</th>
                          <th className="text-center py-3 px-4 font-semibold text-sm text-secondary">ከጠቅላላ</th>
                          <th className="text-center py-3 px-4 font-semibold text-sm text-secondary">መጠን</th>
                          <th className="text-right py-3 px-4 font-semibold text-sm text-secondary">ሁኔታ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {studentAttendance.map((student, index) => (
                          <tr key={index} className="border-b hover:bg-muted/30 transition-colors">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                  <span className="text-sm font-medium text-primary">{student.name.charAt(0)}</span>
                                </div>
                                <span className="font-medium text-secondary">{student.name}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-sm text-muted-foreground">{student.class}</td>
                            <td className="py-4 px-4 text-center font-medium text-secondary">{student.thisMonth}</td>
                            <td className="py-4 px-4 text-center text-sm text-muted-foreground">{student.total}</td>
                            <td className="py-4 px-4 text-center">
                              <div className="flex flex-col items-center gap-1">
                                <span className="font-medium text-secondary">{student.rate}%</span>
                                <div className="w-full max-w-[60px] bg-muted rounded-full h-1.5">
                                  <div
                                    className={`h-1.5 rounded-full ${
                                      student.rate >= 90
                                        ? "bg-ethiopian-green"
                                        : student.rate >= 80
                                          ? "bg-primary"
                                          : "bg-accent"
                                    }`}
                                    style={{ width: `${student.rate}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-right">
                              <Badge
                                className={
                                  student.rate >= 90
                                    ? "bg-ethiopian-green/10 text-ethiopian-green"
                                    : student.rate >= 80
                                      ? "bg-primary/10 text-primary"
                                      : "bg-accent/10 text-accent"
                                }
                              >
                                {student.rate >= 90 ? "በጣም ጥሩ" : student.rate >= 80 ? "ጥሩ" : "መካከለኛ"}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
