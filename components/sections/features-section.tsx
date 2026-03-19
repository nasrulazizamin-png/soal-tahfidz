"use client"

import { Card, CardContent } from "@/components/ui/card"
import { OrnamentDivider } from "@/components/islamic-decorations"
import {
  BookOpen,
  BarChart3,
  Users,
  Shield,
  Clock,
  Smartphone,
  Settings,
  Award,
} from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Bank Soal Lengkap",
    description:
      "Ribuan soal hafalan dari Juz 30, Juz 1-29, dan pilihan surah populer dengan tingkat kesulitan bervariasi.",
  },
  {
    icon: BarChart3,
    title: "Analisis Mendalam",
    description:
      "Laporan detail pencapaian hafalan santri dengan grafik perkembangan dan rekomendasi peningkatan.",
  },
  {
    icon: Users,
    title: "Manajemen Kelas",
    description:
      "Kelola kelas, santri, dan pengajar dengan mudah. Atur jadwal ujian dan pantau progress real-time.",
  },
  {
    icon: Shield,
    title: "Keamanan Terjamin",
    description:
      "Enkripsi data end-to-end dan backup otomatis. Data santri aman dan terlindungi sepenuhnya.",
  },
  {
    icon: Clock,
    title: "Ujian Terjadwal",
    description:
      "Atur jadwal ujian otomatis dengan pengingat. Sistem anti-kecurangan untuk hasil yang akurat.",
  },
  {
    icon: Smartphone,
    title: "Multi Platform",
    description:
      "Akses dari perangkat apapun. Responsif di desktop, tablet, dan smartphone tanpa instalasi.",
  },
  {
    icon: Settings,
    title: "Kustomisasi Penuh",
    description:
      "Sesuaikan tampilan, logo, dan branding lembaga Anda. White-label solution tersedia.",
  },
  {
    icon: Award,
    title: "Sertifikat Digital",
    description:
      "Generate sertifikat pencapaian hafalan secara otomatis dengan desain profesional.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-gold uppercase tracking-wider">
            Fitur Unggulan
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6 text-balance">
            Semua yang Anda Butuhkan untuk Ujian Tahfidz
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Platform lengkap dengan fitur-fitur canggih yang dirancang khusus 
            untuk memudahkan proses evaluasi hafalan Al-Quran
          </p>
          <OrnamentDivider className="mt-8" />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="card-premium bg-background border-border hover:border-gold/30 group"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
