"use client";

import oldLogoUrl from "@assets/SkillSamurai_Logo_Full_(1)_(1)_(1)_1796140973844.png";
import newLogoUrl from "@assets/SPRK_LOGO_(2)_1796143245949.png";
import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

const OLD_LOGO_FADE_IN = 200;
// Give visitors three full seconds to recognize Skill Samurai after the fade-in.
const OLD_LOGO_HOLD_END = OLD_LOGO_FADE_IN + 3000;
const SPRK_REVEAL_START = OLD_LOGO_HOLD_END + 800;
const REVEAL_DURATION = SPRK_REVEAL_START + 1000;
const AUTO_PLAY_KEY = "sprk-transition-logo-animation-played";
const COLORS = {
  purple: [105, 93, 239],
  cyan: [37, 175, 244],
} as const;

type Pixel = { x: number; y: number; color: [number, number, number, number] };
type Bounds = { x: number; y: number; width: number; height: number };
// Frame only the transparent padding; the official PNG pixels are unchanged.
const NEW_LOGO_BOUNDS: Bounds = { x: 9, y: 657, width: 1971, height: 507 };

function readPixels(image: HTMLImageElement, width: number, height: number, bounds?: Bounds): Pixel[] {
  const buffer = document.createElement("canvas");
  buffer.width = width;
  buffer.height = height;
  const context = buffer.getContext("2d", { willReadFrequently: true });
  if (!context) return [];

  const source = bounds ?? { x: 0, y: 0, width: image.naturalWidth, height: image.naturalHeight };
  const scale = Math.min(width / source.width, height / source.height);
  const drawWidth = source.width * scale;
  const drawHeight = source.height * scale;
  context.drawImage(image, source.x, source.y, source.width, source.height, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);

  const { data } = context.getImageData(0, 0, width, height);
  const pixels: Pixel[] = [];
  for (let y = 0; y < height; y += 4) {
    for (let x = 0; x < width; x += 4) {
      const index = (y * width + x) * 4;
      if (data[index + 3] > 64) {
        pixels.push({
          x,
          y,
          color: [data[index], data[index + 1], data[index + 2], data[index + 3]],
        });
      }
    }
  }
  return pixels;
}

function imageFrom(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

export function preloadTransitionLogos() {
  if (typeof window === "undefined") return;
  [oldLogoUrl.src, newLogoUrl.src].forEach((src) => {
    const image = new Image();
    image.src = src;
  });
}

export default function BrandLogoReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldAutoplay = useRef<boolean | null>(null);
  const [finished, setFinished] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionPreference.matches);
    const onChange = () => setReducedMotion(motionPreference.matches);
    motionPreference.addEventListener("change", onChange);
    return () => motionPreference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (finished) return;
    if (!canvas || !context) {
      setFinished(true);
      return;
    }

    let animationFrame = 0;
    let cancelled = false;
    const finish = () => {
      if (cancelled) return;
      setFinished(true);
    };
    if (shouldAutoplay.current === null) {
      try {
        shouldAutoplay.current = sessionStorage.getItem(AUTO_PLAY_KEY) !== "true";
        sessionStorage.setItem(AUTO_PLAY_KEY, "true");
      } catch {
        shouldAutoplay.current = true;
      }
    }
    if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !shouldAutoplay.current) {
      finish();
      return;
    }

    const setup = async () => {
      try {
        const [oldImage, newImage] = await Promise.all([
          imageFrom(oldLogoUrl.src),
          imageFrom(newLogoUrl.src),
        ]);
        if (cancelled) return;
        const rect = canvas.getBoundingClientRect();
        const width = Math.round(rect.width * 0.88);
        const height = Math.round(rect.height);
        const sourcePixels = readPixels(oldImage, width, height);
        if (!sourcePixels.length) {
          finish();
          return;
        }
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        context.scale(dpr, dpr);
        const fit = 1;
        const left = (rect.width - width * fit) / 2;
        const top = (rect.height - height * fit) / 2;
        const start = performance.now();
        const drawImage = (image: HTMLImageElement, alpha = 1, revealScale = 1) => {
          const source = image === newImage ? NEW_LOGO_BOUNDS :
            { x: 0, y: 0, width: image.naturalWidth, height: image.naturalHeight };
          const scale = Math.min(rect.width * 0.88 / source.width, rect.height / source.height) * revealScale;
          const imageWidth = source.width * scale;
          const imageHeight = source.height * scale;
          context.globalAlpha = alpha;
          context.drawImage(image, source.x, source.y, source.width, source.height, (rect.width - imageWidth) / 2, (rect.height - imageHeight) / 2, imageWidth, imageHeight);
          context.globalAlpha = 1;
        };

        const draw = (now: number) => {
          if (cancelled) return;
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / REVEAL_DURATION);
          const w = rect.width;
          const h = rect.height;
          context.clearRect(0, 0, w, h);

          if (elapsed < OLD_LOGO_HOLD_END) {
            drawImage(oldImage, Math.min(1, elapsed / OLD_LOGO_FADE_IN));
          } else if (elapsed < SPRK_REVEAL_START) {
            const dissolve = (elapsed - OLD_LOGO_HOLD_END) / (SPRK_REVEAL_START - OLD_LOGO_HOLD_END);
            drawImage(oldImage, 1 - dissolve);
            const sampleCount = Math.min(sourcePixels.length, 900);
            for (let index = 0; index < sampleCount; index += 1) {
              const source = sourcePixels[Math.floor((index / sampleCount) * sourcePixels.length)];
              const seed = (index * 16807) % 2147483647;
              const angle = ((seed % 6283) / 1000);
              const radius = 8 + ((seed * 13) % 30);
              const x = left + (source.x + Math.cos(angle) * radius * dissolve) * fit;
              const y = top + (source.y + Math.sin(angle) * radius * dissolve) * fit;
              const palette = index % 3 === 0 ? COLORS.cyan : COLORS.purple;
              const alpha = source.color[3] / 255 * Math.sin(dissolve * Math.PI) * 0.45;
              context.fillStyle = `rgba(${palette.join(",")},${alpha})`;
              context.fillRect(x, y, 1.6 * fit, 1.6 * fit);
            }
            const sweep = dissolve * (w + 160) - 80;
            const gradient = context.createLinearGradient(sweep - 80, 0, sweep + 80, 0);
            gradient.addColorStop(0, "rgba(105,93,239,0)");
            gradient.addColorStop(0.4, "rgba(105,93,239,0.12)");
            gradient.addColorStop(0.6, "rgba(37,175,244,0.18)");
            gradient.addColorStop(1, "rgba(37,175,244,0)");
            context.fillStyle = gradient;
            context.fillRect(0, 0, w, h);
          } else {
            const reveal = Math.min(1, (elapsed - SPRK_REVEAL_START) / (REVEAL_DURATION - SPRK_REVEAL_START));
            const eased = 1 - Math.pow(1 - reveal, 3);
            const glow = context.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.4);
            glow.addColorStop(0, `rgba(105,93,239,${Math.sin(reveal * Math.PI) * 0.15})`);
            glow.addColorStop(1, "rgba(37,175,244,0)");
            context.fillStyle = glow;
            context.fillRect(0, 0, w, h);
            // Draw the official asset unchanged; only opacity and uniform scale animate.
            drawImage(newImage, Math.min(1, reveal * 2.5), 0.95 + 0.05 * eased);
          }

          if (progress >= 1) {
            setFinished(true);
            return;
          }
          animationFrame = requestAnimationFrame(draw);
        };
        animationFrame = requestAnimationFrame(draw);
      } catch {
        finish();
      }
    };

    void setup();
    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrame);
    };
  }, [finished, reducedMotion]);

  return (
    <div className="relative mx-auto flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl sm:h-32">
      <svg
        viewBox="9 657 1971 507"
        role="img"
        aria-label="SPRK Coding Academy"
        className={`absolute max-h-full w-[88%] ${finished ? "opacity-100" : "opacity-0"}`}
      >
        <image href={newLogoUrl.src} width={newLogoUrl.width} height={newLogoUrl.height} />
      </svg>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${finished ? "opacity-0" : "opacity-100"}`}
      />
      <button
        type="button"
        aria-label="Replay logo transition"
        title={reducedMotion ? "Animation disabled by your reduced-motion preference" : "Replay logo transition"}
        disabled={!finished || reducedMotion}
        onClick={() => {
          shouldAutoplay.current = true;
          const canvas = canvasRef.current;
          canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
          setFinished(false);
        }}
        className="absolute right-0 top-0 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25AFF4] focus-visible:ring-inset disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

