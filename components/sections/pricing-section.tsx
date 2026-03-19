"use client"

import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight } from "lucide-react"
import { OrnamentDivider } from "@/components/islamic-decorations"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Starter",
    description: "Untuk lembaga yang baru memulai digitalisasi",
    price: "Gratis",
    period: "",
    features: [
      "Maksimal 50 santri",
      "1 pengajar",
      "Bank soal dasar",
      "Laporan sederhana",
      "Support email",
    ],
    cta: "Mulai Gratis",
    popular: false,
  },
  {
    name: "Professional",
    description: "Untuk madrasah dan pondok menengah",
    price: "Rp 299K",
    period: "/bulan",
    features: [
      "Maksimal 500 santri",
      "10 pengajar",
      "Bank soal lengkap",
      "Analisis mendalam",
      "Sertifikat digital",
      "Support prioritas",
      "Kustomisasi dasar",
    ],
    cta: "Pilih Professional",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "Untuk pondok besar dan jaringan madrasah",
    price: "Custom",
    period: "",
    features: [
      "Santri unlimited",
      "Pengajar unlimited",
      "Semua fitur Pro",
      "White-label solution",
      "API access",
      "Dedicated support",
      "Training onsite",
      "SLA 99.9%",
    ],
    cta: "Hubungi Kami",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-gold uppercase tracking-wider">
            Harga Transparan
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6 text-balance">
            Investasi Terbaik untuk Pendidikan
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Pilih paket yang sesuai dengan kebutuhan lembaga Anda. 
            Tanpa biaya tersembunyi, batalkan kapan saja.
          </p>
          <OrnamentDivider className="mt-8" />
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                "relative card-premium flex flex-col",
                plan.popular
                  ? "border-gold bg-gradient-to-b from-gold/5 to-transparent"
                  : "border-border bg-card"
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-foreground hover:bg-gold/90">
                  Paling Populer
                </Badge>
              )}

              <CardHeader className="text-center pb-4">
                <h3 className="font-semibold text-foreground text-xl">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="flex-1 space-y-6">
                <div className="text-center py-4 border-y border-border">
                  <span className="font-serif text-4xl font-semibold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-4">
                <Link href="/login" className="w-full">
                  <Button
                    className={cn(
                      "w-full h-12",
                      plan.popular
                        ? "bg-primary hover:bg-primary/90"
                        : "bg-muted hover:bg-muted/80 text-foreground"
                    )}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Semua paket termasuk SSL gratis, backup harian, dan update berkala.
          </p>
        </div>
      </div>
    </section>
  )
}
