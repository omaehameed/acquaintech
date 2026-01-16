export function Footer() {
  return (
    <footer className="py-8 px-4 bg-foreground">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-background">Acquaintech</span>
            <span className="text-background/60">|</span>
            <span className="text-lg text-background/80">اكـوينتك</span>
          </div>
          <p className="text-background/60 text-sm">© {new Date().getFullYear()} اكوينتك. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
