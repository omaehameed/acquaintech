import { Building2, MapPin, Calendar, Truck } from "lucide-react"

const aboutItems = [
  {
    icon: Building2,
    title: "نبذة عن الشركة",
    description:
      "شركة عراقية رائدة في الحلول الرقمية والبرمجيات الذكية، متخصصة في تطوير حلول متكاملة من التصميم إلى الإطلاق",
  },
  {
    icon: MapPin,
    title: "مقر الشركة",
    description: "بغداد - العراق",
  },
  {
    icon: Calendar,
    title: "خبرتنا",
    description:
      "تأسست رسمياً عام 2024 مع خبرة عملية تمتد منذ 2015، مما يمنحنا ما يقارب عقداً من الزمن في مجال الحلول الرقمية",
  },
  {
    icon: Truck,
    title: "توجهنا التقني",
    description: "متخصصون في بناء الحلول الرقمية المتقدمة، خصوصاً في القطاع اللوجستي وخدمات التحول الرقمي",
  },
]

export function AboutSection() {
  return (
    <section className="py-20 px-4 bg-background" id="about">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">نبذة عن الشركة</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutItems.map((item, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 border border-border transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                <item.icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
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
