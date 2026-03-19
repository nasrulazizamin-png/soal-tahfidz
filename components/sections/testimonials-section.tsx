"use client"

import { Card, CardContent } from "@/components/ui/card"
import { OrnamentDivider, StarPattern } from "@/components/islamic-decorations"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Soal Tahfidz sangat membantu kami dalam mengevaluasi hafalan santri. Sistemnya mudah digunakan dan laporan yang dihasilkan sangat detail.",
    name: "Ustadz Ahmad Fauzi",
    role: "Mudir Pondok Pesantren Al-Hikmah",
    initials: "AF",
  },
  {
    quote:
      "Sejak menggunakan platform ini, proses ujian tahfidz menjadi lebih efisien. Kami bisa fokus pada pembinaan santri, bukan administrasi.",
    name: "Ustadzah Fatimah Zahra",
    role: "Kepala Madrasah Tahfidz Putri",
    initials: "FZ",
  },
  {
    quote:
      "Fitur analisis dan tracking progress sangat membantu kami mengidentifikasi santri yang perlu perhatian khusus. Highly recommended!",
    name: "Dr. Muhammad Ridwan",
    role: "Direktur Rumah Tahfidz Nasional",
    initials: "MR",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-10 left-10 opacity-10">
        <StarPattern className="w-20 h-20 text-gold" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-10">
        <StarPattern className="w-20 h-20 text-gold" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-gold uppercase tracking-wider">
            Testimoni
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6 text-balance">
            Dipercaya oleh Para Pendidik
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Dengarkan langsung dari para ustadz dan ustadzah yang telah menggunakan platform kami
          </p>
          <OrnamentDivider className="mt-8" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="card-premium bg-background border-border hover:border-gold/30"
            >
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-gold/30 mb-4" />
                <blockquote className="text-foreground leading-relaxed mb-6">
                  {`"${testimonial.quote}"`}
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-primary">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: "500+", label: "Lembaga" },
            { value: "50K+", label: "Santri" },
            { value: "1M+", label: "Ujian Selesai" },
            { value: "98%", label: "Kepuasan" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-semibold text-gold">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
