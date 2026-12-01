"use client";

import oldLogoUrl from "@assets/SkillSamurai_Logo_Full_(1)_(1)_(1)_1796140973844.png";
import newLogoUrl from "@assets/SPRK_Coding_Academy_Logo_(12)_1796140924062.png";
import { RotateCw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const REVEAL_DURATION = 3500;
const AUTO_PLAY_KEY = "sprk-transition-logo-animation-played";
const COLORS = {
  purple: [105, 93, 239],
  cyan: [37, 175, 244],
} as const;

type Pixel = { x: number; y: number; color: [number, number, number, number] };

function readPixels(image: HTMLImageElement, width: number, height: number): Pixel[] {
  const buffer = document.createElement("canvas");
  buffer.width = width;
  buffer.height = height;
  const context = buffer.getContext("2d", { willReadFrequently: true });
  if (!context) return [];

  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * scale;
  const drawHeight = image.naturalHeight * scale;
  context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);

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

export default function BrandLogoReveal({
  onComplete,
  onReplayStart,
}: {
  onComplete: () => void;
  onReplayStart: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const completeRef = useRef(onComplete);
  const shouldAutoplay = useRef<boolean | null>(null);
  const [runId, setRunId] = useState(0);
  const [finished, setFinished] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const replay = useCallback(() => {
    onReplayStart();
    setFinished(false);
    setRunId((value) => value + 1);
  }, [onReplayStart]);

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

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
      completeRef.current();
      return;
    }

    let animationFrame = 0;
    let cancelled = false;
    const finish = () => {
      if (cancelled) return;
      setFinished(true);
      completeRef.current();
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
      (runId === 0 && !shouldAutoplay.current)) {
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
        const width = 480;
        const height = 190;
        const sourcePixels = readPixels(oldImage, width, height);
        const targetPixels = readPixels(newImage, width, height);
        if (!sourcePixels.length || !targetPixels.length) {
          finish();
          return;
        }
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        context.scale(dpr, dpr);
        const fit = Math.min(rect.width * 0.88 / width, rect.height / height);
        const left = (rect.width - width * fit) / 2;
        const top = (rect.height - height * fit) / 2;
        let revealNotified = false;
        const start = performance.now();
        const drawImage = (image: HTMLImageElement, alpha = 1) => {
          const scale = Math.min(rect.width * 0.88 / image.naturalWidth, rect.height / image.naturalHeight);
          const imageWidth = image.naturalWidth * scale;
          const imageHeight = image.naturalHeight * scale;
          context.globalAlpha = alpha;
          context.drawImage(image, (rect.width - imageWidth) / 2, (rect.height - imageHeight) / 2, imageWidth, imageHeight);
          context.globalAlpha = 1;
        };

        const draw = (now: number) => {
          if (cancelled) return;
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / REVEAL_DURATION);
          const w = rect.width;
          const h = rect.height;
          context.clearRect(0, 0, w, h);

          if (elapsed < 800) {
            drawImage(oldImage);
          } else if (elapsed < 2800) {
            const dissolve = Math.min(1, Math.max(0, (elapsed - 800) / 700));
            if (dissolve < 1) drawImage(oldImage, 1 - dissolve);
            const sampleCount = Math.min(sourcePixels.length, 6200);
            for (let index = 0; index < sampleCount; index += 1) {
              const source = sourcePixels[Math.floor((index / sampleCount) * sourcePixels.length)];
              const target = targetPixels[Math.floor((index / sampleCount) * targetPixels.length)] ?? source;
              const seed = (index * 16807) % 2147483647;
              const angle = ((seed % 6283) / 1000);
              const radius = 12 + ((seed * 13) % 100);
              const burst = Math.min(1, dissolve * 1.4);
              // Form the symbol first, then resolve the wordmark left to right.
              const delay = target.x < 125 ? 0 : 130 + target.x * 0.35;
              const travel = Math.min(1, Math.max(0, (elapsed - 2200 - delay) / (600 - delay)));
              const easedTravel = travel * travel * (3 - 2 * travel);
              const x0 = source.x + Math.cos(angle) * radius * burst;
              const y0 = source.y + Math.sin(angle) * radius * burst;
              const x = left + (x0 + (target.x - x0) * easedTravel) * fit;
              const y = top + (source.y + Math.sin(angle) * radius * burst + (target.y - source.y - Math.sin(angle) * radius * burst) * easedTravel) * fit;
              const blend = Math.min(1, Math.max(0, (elapsed - 1500) / 700));
              const palette = index % 3 === 0 ? COLORS.cyan : COLORS.purple;
              const r = (source.color[0] * (1 - blend) + palette[0] * blend) * (1 - easedTravel) + target.color[0] * easedTravel;
              const g = (source.color[1] * (1 - blend) + palette[1] * blend) * (1 - easedTravel) + target.color[1] * easedTravel;
              const b = (source.color[2] * (1 - blend) + palette[2] * blend) * (1 - easedTravel) + target.color[2] * easedTravel;
              const alpha = source.color[3] / 255 * dissolve * 0.85;
              context.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${alpha})`;
              context.fillRect(x, y, 2.4 * fit, 2.4 * fit);
            }
            // Resolve the sampled pixels into the unmodified official image.
            if (elapsed > 2700) drawImage(newImage, (elapsed - 2700) / 100);
          } else {
            drawImage(newImage);
            if (elapsed < 3200) {
              const sweep = ((elapsed - 2800) / 400) * (w + 80) - 40;
              const gradient = context.createLinearGradient(sweep - 24, 0, sweep + 24, 0);
              gradient.addColorStop(0, "rgba(255,255,255,0)");
              gradient.addColorStop(0.5, "rgba(255,255,255,0.55)");
              gradient.addColorStop(1, "rgba(255,255,255,0)");
              context.globalCompositeOperation = "source-atop";
              context.fillStyle = gradient;
              context.fillRect(0, 0, w, h);
              context.globalCompositeOperation = "source-over";
            }
          }

          if (progress >= 1) {
            setFinished(true);
            if (!revealNotified) completeRef.current();
            return;
          }
          if (elapsed >= 3200 && !revealNotified) {
            revealNotified = true;
            completeRef.current();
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
  }, [finished, reducedMotion, runId]);

  return (
    <div className="relative mx-auto flex h-44 w-full max-w-[34rem] items-center justify-center sm:h-48">
      <img
        src={newLogoUrl.src}
        alt="SPRK Coding Academy"
        className={`absolute max-h-full w-[88%] object-contain ${finished ? "opacity-100" : "opacity-0"}`}
        fetchPriority="high"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${finished ? "opacity-0" : "opacity-100"}`}
      />
      <button
        type="button"
        onClick={replay}
        aria-label="Replay logo transformation"
        title="Replay animation"
        className="absolute bottom-0 right-0 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#695DEF]/15 bg-white/80 text-[#252070] shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#695DEF]"
      >
        <RotateCw className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

