"use client";

import { useCallback, useEffect, useRef } from "react";
import { type MotionValue, useMotionValueEvent } from "framer-motion";

export interface FrameCanvasProps {
  frames: string[];
  progress: MotionValue<number>;
  onLoadProgress: (pct: number, isReady: boolean) => void;
  reducedMotion?: boolean;
}

interface NetworkInformationLike {
  effectiveType?: string;
  saveData?: boolean;
}

type DecodedFrame = ImageBitmap | HTMLImageElement;

function getAdaptiveStride(): number {
  if (typeof navigator === "undefined") return 2;
  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  const conn = nav.connection;
  if (!conn) return 2;
  if (conn.saveData) return 4;
  if (conn.effectiveType === "slow-2g" || conn.effectiveType === "2g") return 4;
  if (conn.effectiveType === "3g") return 3;
  return 2; // 24fps-equivalent (~107 frames): 2x faster load & half memory, silky smooth
}

function isFrameReady(frame: DecodedFrame | null): frame is DecodedFrame {
  if (!frame) return false;
  if (typeof ImageBitmap !== "undefined" && frame instanceof ImageBitmap) {
    return frame.width > 0 && frame.height > 0;
  }
  const img = frame as HTMLImageElement;
  return img.complete && img.naturalWidth > 0;
}

function getFrameDimensions(frame: DecodedFrame): { w: number; h: number } {
  if (typeof ImageBitmap !== "undefined" && frame instanceof ImageBitmap) {
    return { w: frame.width, h: frame.height };
  }
  const img = frame as HTMLImageElement;
  return { w: img.naturalWidth, h: img.naturalHeight };
}

export default function FrameCanvas({
  frames,
  progress,
  onLoadProgress,
  reducedMotion = false,
}: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const decodedRef = useRef<(DecodedFrame | null)[]>([]);
  const currentFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const sizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (targetW > 0 && targetH > 0) {
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      sizeRef.current = { w: targetW, h: targetH };
    }
    if (!ctxRef.current) {
      ctxRef.current = canvas.getContext("2d", { alpha: false });
    }
  }, []);

  const drawFrame = useCallback(
    (index: number, force = false) => {
      if (frames.length === 0) return;

      if (sizeRef.current.w === 0 || sizeRef.current.h === 0 || !ctxRef.current) {
        syncCanvasSize();
      }

      const ctx = ctxRef.current;
      const { w: targetW, h: targetH } = sizeRef.current;
      if (!ctx || targetW === 0 || targetH === 0) return;

      const safeIdx = Math.max(0, Math.min(frames.length - 1, index));

      let resolvedIdx = -1;
      if (isFrameReady(decodedRef.current[safeIdx])) {
        resolvedIdx = safeIdx;
      } else {
        for (let offset = 1; offset < frames.length; offset++) {
          const back = safeIdx - offset;
          if (back >= 0 && isFrameReady(decodedRef.current[back])) {
            resolvedIdx = back;
            break;
          }
          const fwd = safeIdx + offset;
          if (fwd < frames.length && isFrameReady(decodedRef.current[fwd])) {
            resolvedIdx = fwd;
            break;
          }
        }
      }

      if (resolvedIdx === -1) return;
      if (!force && lastDrawnFrameRef.current === resolvedIdx) return;

      const frame = decodedRef.current[resolvedIdx];
      if (!frame) return;

      const { w: imgW, h: imgH } = getFrameDimensions(frame);
      if (imgW === 0 || imgH === 0) return;

      const imgAspect = imgW / imgH;
      const canvasAspect = targetW / targetH;

      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      if (imgAspect > canvasAspect) {
        drawH = targetH;
        drawW = targetH * imgAspect;
        offsetX = (targetW - drawW) / 2;
      } else {
        drawW = targetW;
        drawH = targetW / imgAspect;
        offsetY = (targetH - drawH) / 2;
      }

      ctx.drawImage(frame, offsetX, offsetY, drawW, drawH);
      lastDrawnFrameRef.current = resolvedIdx;
    },
    [frames.length, syncCanvasSize]
  );

  // Preload & GPU-decode all adaptive-stride frames before unlocking playback
  useEffect(() => {
    syncCanvasSize();

    if (frames.length === 0) {
      onLoadProgress(100, true);
      return;
    }

    let cancelled = false;
    const total = frames.length;
    decodedRef.current = new Array(total).fill(null);

    const stride = getAdaptiveStride();
    const targetIndices: number[] = [];
    for (let i = 0; i < total; i += stride) {
      targetIndices.push(i);
    }
    if (targetIndices[targetIndices.length - 1] !== total - 1) {
      targetIndices.push(total - 1);
    }

    let doneCount = 0;
    const targetTotal = targetIndices.length;

    const loadSingle = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";

        const storeFrame = (decoded: DecodedFrame) => {
          if (cancelled) {
            if (
              typeof ImageBitmap !== "undefined" &&
              decoded instanceof ImageBitmap
            ) {
              decoded.close();
            }
            resolve();
            return;
          }
          decodedRef.current[index] = decoded;
          if (index === 0 || index === currentFrameRef.current) {
            drawFrame(currentFrameRef.current, true);
          }
          resolve();
        };

        img.onload = () => {
          if (typeof createImageBitmap === "function") {
            createImageBitmap(img)
              .then(storeFrame)
              .catch(() => storeFrame(img));
          } else if (typeof img.decode === "function") {
            img
              .decode()
              .then(() => storeFrame(img))
              .catch(() => storeFrame(img));
          } else {
            storeFrame(img);
          }
        };
        img.onerror = () => resolve();
        img.src = frames[index];
      });

    (async () => {
      // Paint frame 0 immediately
      await loadSingle(0);
      doneCount += 1;
      if (!cancelled) {
        onLoadProgress(
          Math.round((doneCount / targetTotal) * 100),
          doneCount >= targetTotal
        );
      }

      const rest = targetIndices.filter((i) => i !== 0);
      let cursor = 0;
      const concurrency = 8;

      const worker = async () => {
        while (!cancelled && cursor < rest.length) {
          const idx = rest[cursor++];
          await loadSingle(idx);
          if (!cancelled) {
            doneCount += 1;
            const pct = Math.round((doneCount / targetTotal) * 100);
            onLoadProgress(pct, doneCount >= targetTotal);
          }
        }
      };

      await Promise.all(
        Array.from({ length: Math.min(concurrency, rest.length) }, worker)
      );

      if (!cancelled) {
        onLoadProgress(100, true);
      }
    })();

    return () => {
      cancelled = true;
      decodedRef.current.forEach((f) => {
        if (typeof ImageBitmap !== "undefined" && f instanceof ImageBitmap) {
          f.close();
        }
      });
      decodedRef.current = [];
    };
  }, [frames, drawFrame, onLoadProgress, syncCanvasSize]);

  // Draw synchronously inside Framer Motion's frameloop tick (zero extra rAF delay)
  useMotionValueEvent(progress, "change", (latest) => {
    if (frames.length === 0) return;
    const clamped = Math.max(0, Math.min(1, latest));
    const idx = reducedMotion
      ? frames.length - 1
      : Math.round(clamped * (frames.length - 1));
    currentFrameRef.current = idx;
    drawFrame(idx);
  });

  // Recalculate canvas size and redraw on viewport resize
  useEffect(() => {
    const onResize = () => {
      syncCanvasSize();
      drawFrame(currentFrameRef.current, true);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [drawFrame, syncCanvasSize]);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      aria-label="Wedding invitation visual sequence"
    />
  );
}
