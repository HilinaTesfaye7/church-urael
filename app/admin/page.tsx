import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  BookOpen,
  Video,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  Award,
  Eye,
  FileText,
  Settings,
} from "lucide-react"

export default function AdminDashboardPage() {
  const stats = [
    { label: "ጠቅላላ ተማሪዎች", value: "485", change: "+12%", icon: Users, color: "primary" },
    { label: "ንቁ ኮርሶች", value: "32", change: "+3", icon: BookOpen, color: "accent" },
    { label: "አማካይ መገኘት", value: "87%", change: "+5%", icon: Calendar, color: "ethiopian-green" },
    { label: "ይዘት እይታዎች", value: "12.5K", change: "+18%", icon: Eye, color: "primary" },
  ]

  const recentStudents = [
    { name: "ተስፋዬ አበበ", email: "tesfaye@email.com", status: "active", enrolledDate: "ህዳር 15" },
    { name: "ምስጋና ገብረ", email: "misgana@email.com", status: "active", enrolledDate: "ህዳር 14" },
    { name: "ሳሙኤል ተስፋዬ", email: "samuel@email.com", status: "pending", enrolledDate: "ህዳር 13" },
    { name: "ሄኖክ መለሰ", email: "henok@email.com", status: "active", enrolledDate: "ህዳር 12" },
  ]

  const pendingApprovals = [
    { type: "Course", item: "የአዲስ ኪዳን ጥናት", submittedBy: "መምህር ገብረ", date: "ዛሬ" },
    { type: "Content", item: "የቅዳሴ ቪዲዮ ትምህርት", submittedBy: "ቀሲስ ዮሐንስ", date: "ትላንት" },
    { type: "Article", item: "የእምነት መሰረቶች", submittedBy: "መምህር አስናቀ", date: "2 ቀናት" },
  ]

  const courseProgress = [
    { course: "እለታዊ ክፍል", enrolled: 150, completed: 45, progress: 30 },
    { course: "የተልዕኮ ክፍል", enrolled: 85, completed: 22, progress: 26 },
    { course: "የቅዳሴ ክፍል", enrolled: 45, completed: 12, progress: 27 },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-br from-secondary via-secondary/95 to-secondary border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">የአስተዳደር ዳሽቦርድ</h1>
                <p className="text-lg text-primary/80">ሁሉንም ተግባራት በአንድ ቦታ ያስተዳድሩ እና ይከታተሉ</p>
              </div>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Settings className="w-4 h-4 mr-2" />
                ቅንብሮች
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="py-8 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className="border-2 hover:border-primary transition-all hover:shadow-lg group cursor-pointer"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 bg-${stat.color}/10 rounded-lg group-hover:scale-110 transition-transform`}>
                        <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                      </div>
                      <Badge className="bg-ethiopian-green/10 text-ethiopian-green border-ethiopian-green/30">
                        {stat.change}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold text-secondary">{stat.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8 bg-background">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="overview" className="space-y-8">
              <TabsList className="bg-muted">
                <TabsTrigger value="overview">አጠቃላይ እይታ</TabsTrigger>
                <TabsTrigger value="students">ተማሪዎች</TabsTrigger>
                <TabsTrigger value="courses">ኮርሶች</TabsTrigger>
                <TabsTrigger value="approvals">ማጽደቂያዎች</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8">
                <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
                  {/* Course Progress */}
                  <div className="space-y-6">
                    <Card className="border-2">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-primary" />
                          የኮርስ እድገት
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {courseProgress.map((course, index) => (
                          <div key={index} className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-semibold text-secondary">{course.course}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {course.enrolled} ተመዝግበዋል • {course.completed} አጠናቀዋል
                                </p>
                              </div>
                              <Badge variant="secondary">{course.progress}%</Badge>
                            </div>
                            <div className="w-full bg-muted rounded-full h-3">
                              <div
                                className="bg-primary h-3 rounded-full transition-all"
                                style={{ width: `${course.progress}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card className="border-2">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-primary" />
                          የቅርብ ጊዜ እንቅስቃሴ
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {[
                            {
                              action: "አዲስ ተማሪ ተመዝግቧል",
                              user: "ተስፋዬ አበበ",
                              time: "5 ደቂቃ በፊት",
                              icon: Users,
                            },
                            {
                              action: "ኮርስ ተጠናቋል",
                              user: "ምስጋና ገብረ",
                              time: "1 ሰዓት በፊት",
                              icon: CheckCircle,
                            },
                            {
                              action: "አዲስ ይዘት ተጨምሯል",
                              user: "መምህር ገብረ",
                              time: "3 ሰዓት በፊት",
                              icon: Video,
                            },
                            {
                              action: "ውይይት ተጀምሯል",
                              user: "ሳሙኤል ተስፋዬ",
                              time: "5 ሰዓት በፊት",
                              icon: FileText,
                            },
                          ].map((activity, index) => (
                            <div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0">
                              <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                                <activity.icon className="w-4 h-4 text-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-secondary">{activity.action}</p>
                                <p className="text-xs text-muted-foreground">
                                  {activity.user} • {activity.time}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Pending Approvals */}
                    <Card className="border-2 border-accent/30">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-accent">
                          <AlertCircle className="w-5 h-5" />
                          በመጠባበቅ ላይ
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {pendingApprovals.map((approval, index) => (
                            <div key={index} className="p-3 bg-muted/50 rounded-lg space-y-2">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {approval.type}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{approval.date}</span>
                              </div>
                              <h4 className="font-medium text-sm text-secondary">{approval.item}</h4>
                              <p className="text-xs text-muted-foreground">{approval.submittedBy}</p>
                              <div className="flex gap-2 pt-2">
                                <Button size="sm" className="flex-1 bg-ethiopian-green hover:bg-ethiopian-green/90">
                                  ያጽድቁ
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                  ይገምግሙ
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="border-2">
                      <CardHeader>
                        <CardTitle>ፈጣን እርምጃዎች</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <Button className="w-full justify-start bg-primary hover:bg-primary/90 text-secondary">
                          <Users className="w-4 h-4 mr-2" />
                          አዲስ ተማሪ ያስገቡ
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start border-primary text-primary hover:bg-primary/10 bg-transparent"
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          ኯርስ ይፍጠሩ
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start border-primary text-primary hover:bg-primary/10 bg-transparent"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          ይዘት ይጨምሩ
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full justify-start border-primary text-primary hover:bg-primary/10 bg-transparent"
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          ሪፖርት ይፍጠሩ
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="students" className="space-y-6">
                <Card className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>የተማሪዎች ዝርዝር</CardTitle>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="bg-transparent">
                          አጣራ
                        </Button>
                        <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                          <Users className="w-4 h-4 mr-2" />
                          አዲስ ተማሪ
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-semibold text-sm text-secondary">ስም</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm text-secondary">ኢሜል</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm text-secondary">ሁኔታ</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm text-secondary">የተመዘገበበት</th>
                            <th className="text-right py-3 px-4 font-semibold text-sm text-secondary">እርምጃዎች</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentStudents.map((student, index) => (
                            <tr key={index} className="border-b hover:bg-muted/30 transition-colors">
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-medium text-primary">{student.name.charAt(0)}</span>
                                  </div>
                                  <span className="font-medium text-secondary">{student.name}</span>
                                </div>
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">{student.email}</td>
                              <td className="py-4 px-4">
                                <Badge
                                  className={
                                    student.status === "active"
                                      ? "bg-ethiopian-green/10 text-ethiopian-green border-ethiopian-green/30"
                                      : "bg-accent/10 text-accent border-accent/30"
                                  }
                                >
                                  {student.status === "active" ? "ንቁ" : "በመጠባበቅ"}
                                </Badge>
                              </td>
                              <td className="py-4 px-4 text-sm text-muted-foreground">{student.enrolledDate}</td>
                              <td className="py-4 px-4 text-right">
                                <Button size="sm" variant="ghost" className="text-primary hover:text-accent">
                                  ይመልከቱ
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses" className="space-y-6">
                <Card className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>የኮርስ አስተዳደር</CardTitle>
                      <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        <BookOpen className="w-4 h-4 mr-2" />
                        አዲስ ኮርስ
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {courseProgress.map((course, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 border rounded-lg hover:border-primary transition-all"
                        >
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-3">
                              <h4 className="font-semibold text-secondary">{course.course}</h4>
                              <Badge className="bg-primary/10 text-primary">{course.enrolled} ተማሪዎች</Badge>
                            </div>
                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" />
                                {course.completed} አጠናቀዋል
                              </span>
                              <span className="flex items-center gap-1">
                                <Award className="w-4 h-4" />
                                {course.progress}% አማካይ እድገት
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="bg-transparent">
                              ያርትዑ
                            </Button>
                            <Button size="sm" variant="outline" className="bg-transparent">
                              ይመልከቱ
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="approvals" className="space-y-6">
                <Card className="border-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-accent" />
                      በመጠባበቅ ያሉ ማጽደቂያዎች
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingApprovals.map((approval, index) => (
                        <div key={index} className="p-6 border rounded-lg hover:border-primary transition-all">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 space-y-3">
                              <div className="flex items-center gap-3">
                                <Badge variant="secondary">{approval.type}</Badge>
                                <span className="text-sm text-muted-foreground">{approval.date}</span>
                              </div>
                              <h4 className="text-lg font-semibold text-secondary">{approval.item}</h4>
                              <p className="text-sm text-muted-foreground">
                                የተልኳል በ: <span className="font-medium">{approval.submittedBy}</span>
                              </p>
                            </div>
                            <div className="flex flex-col gap-2">
                              <Button size="sm" className="bg-ethiopian-green hover:bg-ethiopian-green/90">
                                <CheckCircle className="w-4 h-4 mr-2" />
                                ያጽድቁ
                              </Button>
                              <Button size="sm" variant="outline" className="bg-transparent">
                                ይገምግሙ
                              </Button>
                              <Button size="sm" variant="outline" className="text-accent border-accent bg-transparent">
                                ይከልክሉ
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
