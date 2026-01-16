import { Button } from "@/components/ui/button"
import { Globe, Mail, Phone, MapPin, ArrowLeft } from "lucide-react"

const contactInfo = [
  {
    icon: Globe,
    label: "الموقع",
    value: "acquaintech-iq.com",
    href: "https://acquaintech-iq.com",
  },
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "info@acquaintech-iq.com",
    href: "mailto:info@acquaintech-iq.com",
  },
  {
    icon: Phone,
    label: "الهاتف",
    value: "07710141510",
    href: "tel:07710141510",
  },
  {
    icon: MapPin,
    label: "الموقع",
    value: "بغداد، العراق",
    href: "#",
  },
]

export function ContactSection() {
  return (
    <section className="py-20 px-4 bg-primary" id="contact">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">معلومات التواصل</h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            هل لديك فكرة مشروع؟ نحن هنا لمساعدتك في تحويلها إلى واقع
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-primary-foreground mb-6">تواصل معنا</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="group bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/10 transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-black/20 hover:bg-white/15 hover:-translate-y-1"
                >
                  <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/30">
                    <item.icon className="h-5 w-5 text-accent-foreground transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <p className="text-primary-foreground/60 text-sm mb-1">{item.label}</p>
                  <p className="text-primary-foreground font-medium">{item.value}</p>
                </a>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <div>
            <h3 className="text-xl font-bold text-primary-foreground mb-6">موقعنا</h3>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="mb-6">
                <h4 className="text-lg font-bold text-primary-foreground mb-2">مقر اكوينتك الرئيسي</h4>
                <p className="text-primary-foreground/70">بغداد، العراق</p>
              </div>
              <p className="text-primary-foreground/70 mb-6 leading-relaxed">لنناقش كيف يمكننا تحويل أعمالك</p>
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/25 group w-full"
              >
                جدولة استشارة
                <ArrowLeft className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
