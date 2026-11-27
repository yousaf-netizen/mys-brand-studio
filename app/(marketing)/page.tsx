import Link from "next/link";
import { ArrowRight, Download, Layers3, Palette, Shuffle, Sparkles } from "lucide-react";

const examples = [
  { name: "Aurora", style: "bg-[radial-gradient(ellipse_at_20%_20%,#9b8cff_0%,transparent_48%),radial-gradient(ellipse_at_80%_25%,#ff8eae_0%,transparent_42%),radial-gradient(ellipse_at_55%_85%,#79d7c8_0%,transparent_48%),#17151f]" },
  { name: "Soft mesh", style: "bg-[radial-gradient(ellipse_at_15%_80%,#e9a7c7_0%,transparent_48%),radial-gradient(ellipse_at_85%_15%,#a8b8f5_0%,transparent_48%),radial-gradient(ellipse_at_50%_50%,#f2d7aa_0%,transparent_55%),#24212b]" },
  { name: "Electric", style: "bg-[radial-gradient(ellipse_at_15%_15%,#f4a340_0%,transparent_40%),radial-gradient(ellipse_at_85%_20%,#e94f9b_0%,transparent_45%),radial-gradient(ellipse_at_55%_90%,#6857d9_0%,transparent_48%),#171522]" },
];

export default function HomePage() {
  return (
    <main className="min-h-dvh overflow-hidden bg-[#09090b] text-white">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="MYS Designs">
          <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/[0.06] text-sm font-semibold tracking-tight">MYS</span>
          <span className="text-sm font-semibold tracking-[0.18em]">MYS DESIGNS</span>
        </Link>
        <div className="flex items-center gap-5">
          <a href="https://mysdesigns.co.uk" className="hidden text-sm text-white/60 transition hover:text-white sm:inline">MYS Designs</a>
          <Link href="/backgrounds" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-white/85">
            Open studio <ArrowRight className="size-4" />
          </Link>
        </div>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 md:grid-cols-[1.02fr_.98fr] md:px-10 md:pb-32 md:pt-24">
        <div aria-hidden className="pointer-events-none absolute -left-40 top-0 size-[34rem] rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="relative">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/65">
            <span className="size-1.5 rounded-full bg-emerald-400" /> A free creative tool by MYS Designs
          </div>
          <h1 className="max-w-3xl text-5xl font-medium leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Give your brand a <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-orange-200 bg-clip-text text-transparent">fresh perspective.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
            Create expressive gradients, layered colour blends and visual backgrounds. Start with your own brand colours, explore new directions and export designs ready to use.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/backgrounds" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white/90">
              Use the tool <ArrowRight className="size-4" />
            </Link>
            <a href="#explore" className="rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white/75 transition hover:border-white/35 hover:text-white">Explore styles</a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs text-white/40">
            <span className="inline-flex items-center gap-2"><Palette className="size-4" /> Your colours</span>
            <span className="inline-flex items-center gap-2"><Shuffle className="size-4" /> Endless variations</span>
            <span className="inline-flex items-center gap-2"><Download className="size-4" /> Ready to export</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-500/15 via-fuchsia-500/10 to-orange-300/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#121216] p-3 shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-white/8 px-3 pb-3 pt-1">
              <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /></div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">Gradient preview</span>
              <span className="text-[10px] text-white/35">MYS / 01</span>
            </div>
            <div className="grid gap-3 p-1 pt-4">
              <div className="relative h-64 overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_20%_20%,#a99bff_0%,transparent_45%),radial-gradient(ellipse_at_82%_22%,#f7a6bf_0%,transparent_42%),radial-gradient(ellipse_at_58%_90%,#83d7c6_0%,transparent_46%),#22202b] sm:h-72">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20" />
                <div className="absolute bottom-5 left-5"><p className="text-[10px] uppercase tracking-[0.22em] text-white/65">Colour in motion</p><p className="mt-1 text-2xl font-medium tracking-tight">Find your blend.</p></div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {examples.map((item) => <div key={item.name} className="space-y-2"><div className={`h-20 rounded-lg border border-white/10 ${item.style}`} /><p className="text-[11px] text-white/45">{item.name}</p></div>)}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/8 px-3 pt-3 text-[10px] text-white/35"><span>Live visual exploration</span><span>01 — 04</span></div>
          </div>
        </div>
      </section>

      <section id="explore" className="border-t border-white/8 bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
          <div className="max-w-2xl"><p className="text-xs font-medium uppercase tracking-[0.22em] text-violet-300">Made for creative exploration</p><h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">A little more range for your visual identity.</h2><p className="mt-4 leading-7 text-white/50">Build a gradient that feels considered, not random. Experiment freely, then take the finished asset into your next design.</p></div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-[#101014] p-6"><Palette className="size-5 text-violet-300" /><h3 className="mt-5 font-medium">Start with your palette</h3><p className="mt-2 text-sm leading-6 text-white/45">Bring your brand colours into the process and explore combinations that still feel like you.</p></article>
            <article className="rounded-2xl border border-white/10 bg-[#101014] p-6"><Sparkles className="size-5 text-fuchsia-300" /><h3 className="mt-5 font-medium">Explore different styles</h3><p className="mt-2 text-sm leading-6 text-white/45">Move between soft blends, mesh effects and expressive colour treatments.</p></article>
            <article className="rounded-2xl border border-white/10 bg-[#101014] p-6"><Layers3 className="size-5 text-orange-200" /><h3 className="mt-5 font-medium">Make it yours</h3><p className="mt-2 text-sm leading-6 text-white/45">Refine the result, save a direction and export it for your creative work.</p></article>
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/10 via-fuchsia-500/5 to-transparent p-7 sm:flex-row sm:items-center sm:p-9">
            <div><h3 className="text-xl font-medium">Ready to make something?</h3><p className="mt-2 text-sm text-white/50">Open the studio and start creating. No account needed to explore.</p></div>
            <Link href="/backgrounds" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/85">Use the tool <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between md:px-10"><span>© {new Date().getFullYear()} MYS Designs. A creative tool for curious minds.</span><a href="https://mysdesigns.co.uk" className="transition hover:text-white/70">mysdesigns.co.uk</a></footer>
    </main>
  );
}
