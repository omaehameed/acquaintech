import { Eye, Target } from "lucide-react"

export function VisionMissionSection() {
  return (
    <section className="py-20 px-4 bg-secondary" id="vision">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">رؤيتنا ورسالتنا</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card - Updated text to match PDF */}
          <div className="group bg-card rounded-2xl p-8 border border-border transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1">
            <div className="h-14 w-14 rounded-xl bg-primary flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30">
              <Eye className="h-7 w-7 text-primary-foreground transition-transform duration-300 group-hover:scale-110" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">رؤيتنا</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              أن نكون الشريك الرائد في التحول الرقمي للشركات العراقية والمنطقة، مساهمين في بناء اقتصاد رقمي قوي ومستدام
            </p>
          </div>

          {/* Mission Card */}
          <div className="group bg-card rounded-2xl p-8 border border-border transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/10 hover:border-accent/40 hover:-translate-y-1">
            <div className="h-14 w-14 rounded-xl bg-accent flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-accent/30">
              <Target className="h-7 w-7 text-accent-foreground transition-transform duration-300 group-hover:scale-110" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">رسالتنا</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              تقديم حلول تقنية مبتكرة وموثوقة تساهم في نمو أعمال عملائنا وتحسين كفاءتها التشغيلية من خلال الاستثمار في
              أحدث التقنيات
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
