"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CornerOrnament } from "@/components/islamic-decorations"

export function CTASection() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="relative max-w-4xl mx-auto bg-primary rounded-2xl p-12 md:p-16 overflow-hidden">
          {/* Corner Ornaments */}
          <CornerOrnament
            position="top-left"
            className="absolute top-4 left-4 text-primary-foreground/20"
          />
          <CornerOrnament
            position="top-right"
            className="absolute top-4 right-4 text-primary-foreground/20"
          />
          <CornerOrnament
            position="bottom-left"
            className="absolute bottom-4 left-4 text-primary-foreground/20"
          />
          <CornerOrnament
            position="bottom-right"
            className="absolute bottom-4 right-4 text-primary-foreground/20"
          />

          {/* Background Pattern */}
          <div className="absolute inset-0 islamic-pattern opacity-10" />

          {/* Content */}
          <div className="relative z-10 text-center">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-foreground mb-6 text-balance">
              Siap Meningkatkan Kualitas Pendidikan Tahfidz?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Bergabunglah dengan ratusan lembaga pendidikan Islam yang telah 
              mempercayakan evaluasi hafalan santri mereka kepada kami.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/login">
                <Button
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90 px-8 h-12 text-base"
                >
                  Daftar Sekarang
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 h-12 text-base px-8"
              >
                Jadwalkan Demo
              </Button>
            </div>
            <p className="text-primary-foreground/60 text-sm mt-8">
              Tidak perlu kartu kredit. Gratis untuk selamanya dengan paket Starter.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
