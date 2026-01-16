import { Search, PenTool, Rocket, HeartHandshake, Users, Zap, Eye, TrendingUp } from "lucide-react"

const principles = [
  {
    icon: Users,
    title: "التركيز على العميل",
    description: "أهدافك تقود حلولنا",
  },
  {
    icon: Zap,
    title: "منهجية رشيقة",
    description: "مرونة وتكرار سريع",
  },
  {
    icon: Eye,
    title: "شفافية",
    description: "تواصل مفتوح طوال المشروع",
  },
  {
    icon: TrendingUp,
    title: "نتائج محسوسة",
    description: "تأثير تجاري قابل للقياس",
  },
]

const steps = [
  {
    icon: Search,
    step: "1",
    title: "تحليل المتطلبات",
    description: "فهم عميق لاحتياجات العميل وتحدياته",
    details: ["دراسة متطلبات العمل", "تقييم التقنيات الحالية"],
  },
  {
    icon: PenTool,
    step: "2",
    title: "التخطيط والحلول",
    description: "تصميم حلول مخصصة ووضع خطة تنفيذ واضحة",
    details: ["تصميم الحلول المقترحة", "تخطيط موارد المشروع"],
  },
  {
    icon: Rocket,
    step: "3",
    title: "التنفيذ والتطوير",
    description: "بناء الحلول باستخدام أحدث التقنيات والمنهجيات الرشيقة",
    details: ["دورات تطوير متكررة", "ضمان الجودة والاختبار"],
  },
  {
    icon: HeartHandshake,
    step: "4",
    title: "المتابعة والدعم",
    description: "ضمان استمرارية الحلول وتحسينها المستمر",
    details: ["مراقبة الأداء", "تحسين مستمر"],
  },
]

export function MethodologySection() {
  return (
    <section className="py-20 px-4 bg-secondary" id="methodology">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">منهجية العمل</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            نتبع منهجية عمل احترافية تضمن تقديم حلول فعالة تلبي احتياجات عملائنا وتتجاوز توقعاتهم
          </p>
        </div>

        {/* Principles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {principles.map((item, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-5 border border-border text-center transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1"
            >
              <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3 mx-auto transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                <item.icon className="h-5 w-5 text-accent transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className="text-sm font-bold text-card-foreground mb-1">{item.title}</h3>
              <p className="text-muted-foreground text-xs">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-border" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, index) => (
              <div key={index} className="relative">
                <div className="group bg-card rounded-xl p-6 border border-border transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1">
                  {/* Step Number */}
                  <div className="absolute -top-3 right-6 bg-primary text-primary-foreground text-sm font-bold h-8 w-8 rounded-full flex items-center justify-center shadow-lg">
                    {item.step}
                  </div>

                  {/* Timeline Dot - Desktop */}
                  <div className="hidden lg:block absolute top-[-2.5rem] left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-secondary" />

                  <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 mt-2 transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                    <item.icon className="h-6 w-6 text-accent transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="text-lg font-bold text-card-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{item.description}</p>
                  <ul className="space-y-1">
                    {item.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="text-xs text-muted-foreground/80 flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-accent"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
