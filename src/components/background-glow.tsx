export function BackgroundGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050510]">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#050510_0%,#080816_42%,#0B1020_100%)]" />
      <div className="noise-texture absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_16%,rgba(139,92,246,0.32),transparent_32%),radial-gradient(circle_at_75%_18%,rgba(244,63,94,0.22),transparent_28%),radial-gradient(circle_at_53%_76%,rgba(34,211,238,0.14),transparent_34%)]" />
      <div className="animate-aurora absolute -left-24 top-20 h-72 w-[34rem] rotate-[-18deg] rounded-[3rem] bg-gradient-to-r from-violet-600/20 via-fuchsia-500/15 to-orange-400/20 blur-3xl" />
      <div className="animate-aurora absolute right-[-12rem] top-52 h-80 w-[38rem] rotate-12 rounded-[4rem] bg-gradient-to-r from-cyan-400/12 via-lime-300/10 to-pink-500/16 blur-3xl [animation-delay:-4s]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(5,5,16,0.15),rgba(5,5,16,0.76)_58%,#050510_100%)]" />
    </div>
  );
}
