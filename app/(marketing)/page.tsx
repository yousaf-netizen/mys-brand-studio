"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "mys-gradient-maker-palette-v1";
const STARTER = "#9643FF, #450A8F, #C0A27E";

function cleanColours(value: string) {
  return value
    .split(/[\s,;]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => item.startsWith("#") ? item.toUpperCase() : `#${item.toUpperCase()}`)
    .filter((item) => /^#[0-9A-F]{6}$/.test(item))
    .slice(0, 6);
}

function makeGradients(colours: string[], seed: number) {
  const angles = [35, 70, 110, 145, 190, 225, 260, 315];
  return Array.from({ length: 8 }, (_, index) => {
    const offset = (index + seed) % colours.length;
    const ordered = colours.map((_, i) => colours[(i + offset) % colours.length]);
    const angle = angles[index] + ((seed * 17) % 23);
    const stops = ordered.map((colour, i) => `${colour} ${Math.round((i / Math.max(1, ordered.length - 1)) * 100)}%`);
    return {
      id: index,
      name: ["Blend 01", "Blend 02", "Blend 03", "Blend 04", "Blend 05", "Blend 06", "Blend 07", "Blend 08"][index],
      css: `linear-gradient(${angle}deg, ${stops.join(", ")})`,
    };
  });
}

export default function HomePage() {
  const [paletteInput, setPaletteInput] = useState(STARTER);
  const [seed, setSeed] = useState(0);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setPaletteInput(stored);
    } catch {}
    setHydrated(true);
  }, []);

  const colours = useMemo(() => cleanColours(paletteInput), [paletteInput]);
  const gradients = useMemo(() => makeGradients(colours, seed), [colours, seed]);

  function savePalette() {
    try {
      window.localStorage.setItem(STORAGE_KEY, paletteInput);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 1800);
    } catch {}
  }

  async function copyCss(css: string, name: string) {
    await navigator.clipboard.writeText(`background: ${css};`);
    setCopied(name);
    window.setTimeout(() => setCopied(null), 1500);
  }

  function downloadPng(css: string, name: string) {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 1000;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const angle = Number(css.match(/linear-gradient\((\d+)deg/)?.[1] ?? 135) * Math.PI / 180;
    const dx = Math.cos(angle) * canvas.width / 2;
    const dy = Math.sin(angle) * canvas.height / 2;
    const gradient = ctx.createLinearGradient(canvas.width / 2 - dx, canvas.height / 2 - dy, canvas.width / 2 + dx, canvas.height / 2 + dy);
    const stops = [...css.matchAll(/(#[0-9A-F]{6})\s+(\d+)%/g)];
    stops.forEach((match) => gradient.addColorStop(Math.min(1, Math.max(0, Number(match[2]) / 100)), match[1]));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const link = document.createElement("a");
    link.download = `mys-gradient-${name.toLowerCase().replaceAll(" ", "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <main className="gm-shell">
      <header className="gm-topbar">
        <a className="gm-brand" href="https://mysdesigns.co.uk" aria-label="MYS Designs home">
          <img src="https://mysdesigns.co.uk/assets/brand/wordmark.svg" alt="MYS Designs" />
        </a>
        <div className="gm-top-divider" />
        <span className="gm-product">Gradient Maker</span>
        <a className="gm-brand-link" href="https://mysdesigns.co.uk/brand" target="_blank" rel="noreferrer">MYS brand system <span>↗</span></a>
      </header>

      <section className="gm-intro">
        <div className="gm-eyebrow"><span /> A simple creative tool by MYS Designs</div>
        <h1>Your colours.<br /><em>Fresh gradients.</em></h1>
        <p>Drop in your brand palette once. Explore a collection of gradient directions made from your colours, ready to use in your next design.</p>
      </section>

      <section className="gm-workspace">
        <div className="gm-controls">
          <div className="gm-section-label">01 <span>Your brand colours</span></div>
          <label className="gm-input-label" htmlFor="palette">Paste your HEX colours</label>
          <textarea
            id="palette"
            value={paletteInput}
            onChange={(event) => { setPaletteInput(event.target.value); setSaved(false); }}
            placeholder="#9643FF, #450A8F, #C0A27E"
            rows={3}
            spellCheck={false}
          />
          <div className="gm-hint">Separate each colour with a comma or space. Use 2–6 colours.</div>
          <div className="gm-swatches" aria-label="Your palette preview">
            {colours.map((colour) => <div className="gm-swatch" key={colour} title={colour} style={{ background: colour }}><span>{colour}</span></div>)}
            {colours.length === 0 && <span className="gm-empty">Your colour swatches will appear here.</span>}
          </div>
          <div className="gm-control-actions">
            <button className="gm-button gm-button-primary" onClick={savePalette} disabled={colours.length < 2 || !hydrated}>{saved ? "Palette saved ✓" : "Save my palette"}</button>
            <button className="gm-text-button" onClick={() => { setPaletteInput(""); setSaved(false); }}>Clear</button>
          </div>
          <div className="gm-saved-note"><span className="gm-save-dot" /> Your palette is saved in this browser, ready next time.</div>
          <div className="gm-rule" />
          <div className="gm-section-label">02 <span>Make it yours</span></div>
          <p className="gm-small-copy">Every blend uses only the colours you entered. Shuffle to explore a new set of directions.</p>
          <button className="gm-button gm-button-dark" onClick={() => setSeed((value) => value + 1)} disabled={colours.length < 2}>↻ <span>Shuffle gradients</span></button>
        </div>

        <div className="gm-results">
          <div className="gm-results-head">
            <div><div className="gm-section-label">03 <span>Your gradient collection</span></div><p>{colours.length >= 2 ? "Eight directions, built from your palette." : "Add at least two HEX colours to get started."}</p></div>
            <span className="gm-count">{colours.length >= 2 ? "08 OPTIONS" : "WAITING FOR COLOURS"}</span>
          </div>
          {colours.length >= 2 ? (
            <div className="gm-grid">
              {gradients.map((gradient) => (
                <article className="gm-card" key={gradient.id}>
                  <div className="gm-preview" style={{ background: gradient.css }}>
                    <span className="gm-preview-mark">MYS / GRADIENT STUDY</span>
                  </div>
                  <div className="gm-card-foot">
                    <div><strong>{gradient.name}</strong><span>{colours.length} brand colours</span></div>
                    <div className="gm-card-actions">
                      <button onClick={() => copyCss(gradient.css, gradient.name)} aria-label={`Copy CSS for ${gradient.name}`} title="Copy CSS">{copied === gradient.name ? "Copied" : "CSS ↗"}</button>
                      <button onClick={() => downloadPng(gradient.css, gradient.name)} aria-label={`Download ${gradient.name} as PNG`} title="Download PNG">↓ PNG</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="gm-empty-state">
              <div className="gm-empty-icon">✳</div>
              <strong>Your next gradient starts here.</strong>
              <span>Enter two or more brand colours to see your collection.</span>
            </div>
          )}
        </div>
      </section>

      <footer className="gm-footer"><span>© {new Date().getFullYear()} MYS Designs</span><span>Made for brands with a point of view.</span><a href="https://mysdesigns.co.uk">mysdesigns.co.uk ↗</a></footer>
    </main>
  );
}
