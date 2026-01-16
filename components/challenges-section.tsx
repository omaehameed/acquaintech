import { RefreshCcw, Database, Shield, Cog } from "lucide-react"

const challenges = [
  {
    icon: RefreshCcw,
    title: "ضعف التحول الرقمي",
    description: "صعوبة تكييف العمليات مع المتطلبات الرقمية المتغيرة بسرعة",
  },
  {
    icon: Database,
    title: "الأنظمة التقليدية",
    description: "قابلية محدودة للتوسع والتكامل مع الحلول الحديثة",
  },
  {
    icon: Shield,
    title: "تحديات الأمن السيبراني",
    description: "تهديدات متزايدة للأصول الرقمية والبيانات الحساسة",
  },
  {
    icon: Cog,
    title: "الحاجة للأتمتة",
    description: "عمليات يدوية تستهلك الوقت والموارد وتقلل من الكفاءة",
  },
]

export function ChallengesSection() {
  return (
    <section className="py-20 px-4 bg-primary" id="challenges">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">التحديات التي نحلها</h2>
          <p className="text-primary-foreground/70 text-lg max-w-3xl mx-auto">
            نحن نساعد الشركات على التغلب على أبرز التحديات الرقمية التي تواجهها في بيئة الأعمال الحديثة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((challenge, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20 hover:bg-white/15 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-xl bg-accent flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/30">
                <challenge.icon className="h-6 w-6 text-accent-foreground transition-transform duration-300 group-hover:scale-110" />
              </div>
              <h3 className="text-lg font-bold text-primary-foreground mb-2">{challenge.title}</h3>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">{challenge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
