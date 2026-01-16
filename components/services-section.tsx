import { Workflow, MessageSquare, Code2, Layers, Cloud, Lock, BarChart3 } from "lucide-react"

const services = [
  {
    icon: Workflow,
    title: "التحول الرقمي",
    description: "تطوير استراتيجيات التحول الرقمي وتنفيذها",
    tags: ["التخطيط الاستراتيجي", "إدارة التغيير"],
  },
  {
    icon: MessageSquare,
    title: "الاستشارات التقنية",
    description: "تقييم وتخطيط البنية التحتية التقنية",
    tags: ["تحسين العمليات", "الهندسة"],
  },
  {
    icon: Code2,
    title: "تطوير الأنظمة",
    description: "تطبيقات ويب وموبايل مخصصة بأعلى المعايير",
    tags: ["تطبيقات الويب", "تطبيقات الموبايل"],
  },
  {
    icon: Layers,
    title: "تكامل الأنظمة",
    description: "ربط الأنظمة المختلفة لعمل متكامل",
    tags: ["واجهات برمجية", "اتصال آمن"],
  },
  {
    icon: Cloud,
    title: "الحوسبة السحابية",
    description: "الهجرة والتحسين السحابي للبنية التحتية",
    tags: ["الهجرة السحابية", "DevOps"],
  },
  {
    icon: Lock,
    title: "أمن المعلومات",
    description: "حماية الأصول الرقمية والبيانات الحساسة",
    tags: ["تقييم المخاطر", "حماية البيانات"],
  },
  {
    icon: BarChart3,
    title: "تحليل البيانات",
    description: "استخلاص رؤى قيمة من البيانات",
    tags: ["ذكاء الأعمال", "التحليل التنبؤي"],
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 px-4 bg-background" id="services">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">خدماتنا</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            نقدم حلولاً تقنية متكاملة مصممة خصيصاً لتلبية احتياجات عملائنا وتحقيق أهدافهم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 border border-border transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                <service.icon className="h-6 w-6 text-accent transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
