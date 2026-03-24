export default function Header() {
  return (
    <header className="bg-navy text-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-1 h-6 bg-orange rounded-full" />
        <span className="text-xl font-bold tracking-wide" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
          ARTOME
        </span>
      </div>
      <span className="text-sm text-white/60 hidden sm:block">AV Cost Comparison Tool</span>
    </header>
  );
}
