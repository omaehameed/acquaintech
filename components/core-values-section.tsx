"use client"

import { Lightbulb, Users, Award } from "lucide-react"

const values = [
  {
    icon: Lightbulb,
    title: "الابتكار",
    description: "تبني أحدث التقنيات",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Users,
    title: "التركيز على العميل",
    description: "احتياجات العملاء أولاً",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Award,
    title: "التميز",
    description: "جودة استثنائية في كل مشروع",
    color: "bg-primary/10 text-primary",
  },
]

export function CoreValuesSection() {
  return (
    <section className="py-20 px-4 bg-background" id="values">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">قيمنا الأساسية</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl p-8 border border-border overflow-hidden transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1"
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 text-center">
                <div
                  className={`h-16 w-16 rounded-2xl ${value.color} flex items-center justify-center mb-6 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}
                >
                  <value.icon className="h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
