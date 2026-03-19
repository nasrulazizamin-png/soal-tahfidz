"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Users,
  ClipboardCheck,
  TrendingUp,
  Calendar,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Moon,
  Sun,
  ChevronRight,
  Play,
} from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { OrnamentDivider } from "@/components/islamic-decorations"

const stats = [
  {
    title: "Total Santri",
    value: "248",
    change: "+12%",
    icon: Users,
    color: "text-primary",
  },
  {
    title: "Ujian Aktif",
    value: "5",
    change: "+2",
    icon: ClipboardCheck,
    color: "text-gold",
  },
  {
    title: "Rata-rata Nilai",
    value: "87.5",
    change: "+5.2%",
    icon: TrendingUp,
    color: "text-primary",
  },
  {
    title: "Juz Selesai",
    value: "156",
    change: "+18",
    icon: BookOpen,
    color: "text-gold",
  },
]

const recentExams = [
  {
    id: 1,
    title: "Ujian Juz 30 - Kelas A",
    date: "Hari ini, 09:00",
    participants: 32,
    status: "active",
  },
  {
    id: 2,
    title: "Ujian Surah Al-Mulk",
    date: "Kemarin, 14:00",
    participants: 45,
    status: "completed",
  },
  {
    id: 3,
    title: "Evaluasi Hafalan Mingguan",
    date: "2 hari lalu",
    participants: 120,
    status: "completed",
  },
]

const topStudents = [
  { name: "Ahmad Fauzan", juz: "Juz 1-5", progress: 95, initials: "AF" },
  { name: "Fatimah Azzahra", juz: "Juz 30", progress: 92, initials: "FA" },
  { name: "Muhammad Rizki", juz: "Juz 1-3", progress: 88, initials: "MR" },
  { name: "Aisyah Putri", juz: "Juz 28-30", progress: 85, initials: "AP" },
]

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen bg-card border-r border-border transition-transform duration-300",
          "w-64",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold text-foreground">
                  Soal Tahfidz
                </span>
                <span className="text-[10px] text-muted-foreground tracking-wider uppercase">
                  Dashboard
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {[
              { icon: TrendingUp, label: "Overview", active: true },
              { icon: Users, label: "Santri", active: false },
              { icon: ClipboardCheck, label: "Ujian", active: false },
              { icon: BookOpen, label: "Bank Soal", active: false },
              { icon: Calendar, label: "Jadwal", active: false },
              { icon: Settings, label: "Pengaturan", active: false },
            ].map((item, index) => (
              <button
                key={index}
                className={cn(
                  "flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  item.active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="font-semibold text-primary text-sm">UA</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  Ustadz Admin
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  admin@lembaga.com
                </p>
              </div>
              <button className="text-muted-foreground hover:text-foreground">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="flex items-center justify-between px-4 md:px-6 h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden text-foreground"
              >
                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                  Selamat datang, Ustadz Admin
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full"
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>
              <Button variant="ghost" size="icon" className="relative rounded-full">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-gold rounded-full" />
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 md:p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <Card key={index} className="card-premium">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <p className="text-3xl font-serif font-semibold text-foreground mt-1">
                        {stat.value}
                      </p>
                      <p className="text-xs text-primary mt-1">{stat.change}</p>
                    </div>
                    <div className={cn("p-3 rounded-lg bg-muted", stat.color)}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Exams */}
            <Card className="lg:col-span-2 card-premium">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="font-serif text-lg">Ujian Terbaru</CardTitle>
                <Link href="/dashboard/exam">
                  <Button variant="ghost" size="sm" className="text-primary">
                    Lihat Semua
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentExams.map((exam) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <ClipboardCheck className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{exam.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {exam.date} • {exam.participants} peserta
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={exam.status === "active" ? "default" : "secondary"}
                        className={
                          exam.status === "active"
                            ? "bg-primary text-primary-foreground"
                            : ""
                        }
                      >
                        {exam.status === "active" ? "Aktif" : "Selesai"}
                      </Badge>
                      {exam.status === "active" && (
                        <Link href="/dashboard/exam">
                          <Button size="sm" variant="outline">
                            <Play className="w-4 h-4 mr-1" />
                            Mulai
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Top Students */}
            <Card className="card-premium">
              <CardHeader className="pb-4">
                <CardTitle className="font-serif text-lg">Santri Terbaik</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topStudents.map((student, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-semibold text-primary text-sm">
                          {student.initials}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {student.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{student.juz}</p>
                      </div>
                      <span className="text-sm font-semibold text-gold">
                        {student.progress}%
                      </span>
                    </div>
                    <Progress value={student.progress} className="h-1.5" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="card-premium">
            <CardHeader className="pb-4">
              <CardTitle className="font-serif text-lg">Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: ClipboardCheck, label: "Buat Ujian Baru", href: "/dashboard/exam" },
                  { icon: Users, label: "Tambah Santri", href: "#" },
                  { icon: BookOpen, label: "Kelola Bank Soal", href: "#" },
                  { icon: Calendar, label: "Atur Jadwal", href: "#" },
                ].map((action, index) => (
                  <Link key={index} href={action.href}>
                    <Button
                      variant="outline"
                      className="w-full h-auto py-6 flex-col gap-3 hover:bg-primary/5 hover:border-primary/30"
                    >
                      <action.icon className="w-6 h-6 text-primary" />
                      <span className="text-sm">{action.label}</span>
                    </Button>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
