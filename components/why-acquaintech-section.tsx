import { Users, Puzzle, ShieldCheck, Clock, MapPin } from "lucide-react"

const highlights = [
  {
    icon: Users,
    title: "فريق محترف",
    description: "+15 مطور ومصمم ذو خبرة في مجالات التقنية المختلفة",
  },
  {
    icon: Puzzle,
    title: "حلول مخصصة",
    description: "تصميم حلول تناسب احتياجات كل عميل مع تأثير قابل للقياس",
  },
  {
    icon: ShieldCheck,
    title: "جودة عالية",
    description: "التزام بأعلى معايير الجودة والأمان في كل مشروع",
  },
  {
    icon: Clock,
    title: "دعم مستمر",
    description: "فريق دعم متخصص متاح على مدار الساعة لضمان نجاحك",
  },
  {
    icon: MapPin,
    title: "فهم عميق للسوق",
    description: "خبرة في السوق العراقي والمنطقة وتحدياتها الخاصة",
  },
]

export function WhyAcquaintechSection() {
  return (
    <section className="py-20 px-4 bg-background" id="why-us">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">لماذا اكوينتك؟</h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            نقدم قيمة استثنائية من خلال خبرتنا، نهجنا المركز على العميل، وسجلنا الحافل بالنجاح
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className={`group bg-card rounded-xl p-6 border border-border transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1 ${
                index === 3 || index === 4 ? "lg:col-span-1" : ""
              }`}
            >
              <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30">
                <item.icon className="h-6 w-6 text-primary-foreground transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
