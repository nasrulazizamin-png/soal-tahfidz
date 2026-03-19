"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Star } from "lucide-react"
import { CornerOrnament, ArabicCalligraphyDecor } from "@/components/islamic-decorations"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden islamic-pattern">
      {/* Corner Ornaments */}
      <CornerOrnament position="top-left" className="absolute top-8 left-8 hidden md:block" />
      <CornerOrnament position="top-right" className="absolute top-8 right-8 hidden md:block" />
      <CornerOrnament position="bottom-left" className="absolute bottom-8 left-8 hidden md:block" />
      <CornerOrnament position="bottom-right" className="absolute bottom-8 right-8 hidden md:block" />

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Decorative Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-border/30 opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-border/20 opacity-20" />

      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Arabic Calligraphy */}
          <ArabicCalligraphyDecor className="mb-8 opacity-60" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border mb-8">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-sm font-medium text-foreground">
              Dipercaya 500+ Lembaga Pendidikan Islam
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-tight mb-6 text-balance">
            Platform Ujian{" "}
            <span className="text-gold">Hafalan Al-Quran</span>{" "}
            Premium
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Solusi digital modern untuk evaluasi hafalan Al-Quran. 
            Dirancang khusus untuk pondok pesantren, madrasah, dan lembaga tahfidz.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base">
                Mulai Gratis
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-12 text-base px-8">
              <Play className="mr-2 w-4 h-4" />
              Lihat Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-12 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-6">
              Telah digunakan oleh lembaga terkemuka
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
              {["Pondok Modern", "Madrasah Aliyah", "Rumah Tahfidz", "Masjid Raya"].map((name, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-muted-foreground/60"
                >
                  <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center">
                    <span className="font-serif text-sm font-semibold text-foreground/50">
                      {name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm font-medium">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
