export default function Header() {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-500 rounded-md" />
          <span className="font-bold text-white tracking-tight">
            NewsCore
          </span>
          <span className="text-xs text-zinc-500 ml-1">
            Intelligence
          </span>
        </div>

        {/* Tagline */}
        <div className="text-xs text-zinc-500 hidden md:block">
          War · Geopolitics · India Impact 🇮🇳
        </div>

      </div>
    </header>
  );
}