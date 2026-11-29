// Pictures: real images when they exist, drawn placeholders when not.
import { useState } from "react";
import { CHARACTERS } from "../content/world";
import { bgUrl, playerPortraitUrl, portraitUrl } from "./assets";

/** Shows an image, or the fallback if the file is missing. */
export function Img({ src, alt, fallback, className }: { src: string | null; alt: string; fallback: React.ReactNode; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <>{fallback}</>;
  return <img className={className} src={src} alt={alt} onError={() => setFailed(true)} draggable={false} />;
}

function Skyline({ hue }: { hue: number }) {
  // A simple painted-looking London skyline: terraces, a dome inside a tower.
  return (
    <svg className="skyline" viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={`sky${hue}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={`hsl(${hue} 40% 8%)`} />
          <stop offset="1" stopColor={`hsl(${hue} 45% 18%)`} />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="hsl(215 40% 10%)" />
          <stop offset="1" stopColor="hsl(215 40% 4%)" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill={`url(#sky${hue})`} />
      <rect x="104" y="0" width="14" height="66" fill="hsl(205 30% 7%)" />
      <rect x="105" y="0" width="0.6" height="66" fill="hsl(185 90% 60% / .7)" />
      <rect x="117" y="0" width="0.6" height="66" fill="hsl(185 90% 60% / .7)" />
      <path d="M106 66 q5 -9 10 0 z" fill="hsl(200 20% 20%)" />
      <circle cx="111" cy="6" r="0.8" fill="hsl(0 90% 55%)" />
      <path
        d="M0 70 h8 v-6 h5 v4 h6 v-9 h4 v9 h7 v-5 h8 v7 h6 v-12 h3 v12 h9 v-4 h7 v-3 h5 v8 h10 v-6 h6 v6 h20 v-10 h5 v10 h8 v-7 h6 v7 h9 v-5 h6 v6 h8 v4 v20 h-160 z"
        fill="hsl(220 25% 6%)"
      />
      <g fill="hsl(38 95% 60% / .8)">
        <rect x="14" y="66" width="1" height="1" />
        <rect x="27" y="63" width="1" height="1" />
        <rect x="55" y="64" width="1" height="1" />
        <rect x="70" y="65" width="1" height="1" />
        <rect x="132" y="66" width="1" height="1" />
      </g>
      <rect y="74" width="160" height="16" fill="url(#water)" />
      <rect x="20" y="76" width="30" height="0.4" fill="hsl(38 90% 60% / .35)" />
      <rect x="100" y="78" width="25" height="0.4" fill="hsl(185 90% 60% / .35)" />
      <rect x="60" y="82" width="40" height="0.3" fill="hsl(320 80% 60% / .25)" />
    </svg>
  );
}

export function SceneArt({ loc, hue, title }: { loc: string; hue: number; title: string }) {
  return (
    <div className="scene-art">
      <Img src={bgUrl(loc)} alt={title} className="scene-img" fallback={<Skyline hue={hue} />} />
      <div className="rain" aria-hidden="true" />
      <div className="scene-vignette" aria-hidden="true" />
    </div>
  );
}

function Silhouette({ initials, hue }: { initials: string; hue: number }) {
  return (
    <svg viewBox="0 0 60 60" className="silhouette" aria-hidden="true">
      <rect width="60" height="60" fill={`hsl(${hue} 30% 12%)`} />
      <circle cx="30" cy="24" r="11" fill={`hsl(${hue} 25% 22%)`} />
      <path d="M8 60 q4 -22 22 -22 q18 0 22 22 z" fill={`hsl(${hue} 25% 22%)`} />
      <text x="30" y="56" textAnchor="middle" fontSize="9" fill={`hsl(${hue} 70% 70%)`} fontFamily="IBM Plex Mono, monospace">
        {initials}
      </text>
    </svg>
  );
}

export function Portrait({ id, playerPortrait, size = 64 }: { id: string; playerPortrait?: number; size?: number }) {
  const c = CHARACTERS[id];
  const style = { width: size, height: size };
  if (id === "you") {
    const n = playerPortrait ?? 0;
    return (
      <div className="portrait" style={style}>
        <Img src={playerPortraitUrl(n)} alt="You" fallback={<Silhouette initials="YOU" hue={40 + n * 25} />} />
      </div>
    );
  }
  return (
    <div className="portrait" style={style}>
      <Img src={portraitUrl(id)} alt={c?.name ?? id} fallback={<Silhouette initials={c?.initials ?? "?"} hue={c?.hue ?? 200} />} />
    </div>
  );
}
