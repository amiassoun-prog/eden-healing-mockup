import { EdenWordmark } from '@/components/EdenWordmark';

export function Footer() {
  return (
    <footer className="relative border-t border-ink/10 pt-14 pb-10">
      <div className="container-x">
        <div className="flex flex-col items-center md:flex-row md:justify-between md:items-center gap-10 text-center md:text-right">
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-3">
              <EdenWordmark size={26} />
            </div>
            <p className="text-ink/40 text-xs tracking-[0.25em] uppercase font-light">
              Sound Healing · Tel Aviv
            </p>
          </div>

          <ul className="flex flex-wrap justify-center md:justify-start gap-7 md:gap-9 text-sm text-ink/50 font-light">
            <li><a href="#about" className="hover:text-amber transition-colors">הסיפור</a></li>
            <li><a href="#offerings" className="hover:text-amber transition-colors">חוויות</a></li>
            <li><a href="#story" className="hover:text-amber transition-colors">עלי</a></li>
            <li><a href="#book" className="hover:text-amber transition-colors">צור קשר</a></li>
          </ul>

          <div className="flex justify-center gap-6 text-sm text-ink/40 font-light">
            <a href="#" className="hover:text-amber transition-colors">Instagram</a>
            <a href="#" className="hover:text-amber transition-colors">YouTube</a>
            <a href="#" className="hover:text-amber transition-colors">Spotify</a>
          </div>
        </div>

        {/* Fictional disclaimer */}
        <div className="mt-12 px-5 py-4 rounded-2xl border border-amber/20 bg-bg-card/40 text-center">
          <p className="text-ink/50 text-xs font-light tracking-tight leading-relaxed">
            <span className="text-amber/80">✦</span>
            {' '}עדן הוא מותג פיקטיבי. כל הטקסטים, התעודות, המספרים, פרטי
            הקשר והעדויות בעמוד זה מומצאים. האתר נבנה כדמו אמנותי בלבד.
          </p>
        </div>

        <div className="mt-10 pt-6 border-t border-ink/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ink/35 font-light">
          <p>© 2026 Eden Sound Healing (fiction). All sounds reserved.</p>
          <a
            href="#"
            className="latin tracking-[0.2em] uppercase text-[10px] hover:text-amber transition-colors flex items-center gap-2 group"
          >
            <span className="text-ink/30">Designed by</span>
            <span className="text-amber/90 group-hover:text-amber font-medium">DESIGN 770</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
