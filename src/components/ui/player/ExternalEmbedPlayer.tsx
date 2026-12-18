"use client";

import { cn } from "@/utils/helpers";
import { fetchIntroDbSegments } from "@/utils/introDb";
import type { IntroDbSegment } from "@/utils/introDb";
import { parseVidSrcPlayerMessage } from "@/utils/embedPlayerMessages";
import { useEffect, useMemo, useRef, useState } from "react";

interface ExternalEmbedPlayerProps {
  title: "VidSrc" | "Vumeto";
  source: string;
  mediaId: number;
  mediaType: "movie" | "tv";
  season?: number;
  episode?: number;
  className?: string;
}

const ExternalEmbedPlayer: React.FC<ExternalEmbedPlayerProps> = ({
  title,
  source,
  mediaId,
  mediaType,
  season,
  episode,
  className,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [frameSource, setFrameSource] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [segments, setSegments] = useState<IntroDbSegment[]>([]);
  const expectedOrigin = useMemo(() => {
    try {
      return new URL(source).origin;
    } catch {
      return "";
    }
  }, [source]);

  useEffect(() => {
    setCurrentTime(0);
    setDuration(0);
    setSegments([]);

    try {
      const url = new URL(source);
      if (title === "Vumeto") {
        url.searchParams.set("parentOrigin", window.location.origin);
        url.searchParams.set("autonext", "0");
      }
      setFrameSource(url.toString());
    } catch {
      setFrameSource(null);
    }
  }, [source, title]);

  useEffect(() => {
    if (title !== "VidSrc") return;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== expectedOrigin || event.source !== iframeRef.current?.contentWindow) {
        return;
      }

      const progress = parseVidSrcPlayerMessage(event.data);
      if (!progress) return;
      setCurrentTime(progress.currentTime);
      setDuration(progress.duration);
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [expectedOrigin, title]);

  useEffect(() => {
    if (title !== "VidSrc" || duration <= 0) return;

    const controller = new AbortController();
    void fetchIntroDbSegments({
      mediaId,
      mediaType,
      season,
      episode,
      durationSeconds: duration,
      signal: controller.signal,
    })
      .then((results) => {
        if (!controller.signal.aborted) setSegments(results);
      })
      .catch(() => {});

    return () => controller.abort();
  }, [duration, episode, mediaId, mediaType, season, title]);

  const activeSegment = segments.find(
    (segment) => currentTime >= segment.start && currentTime < (segment.end ?? duration),
  );

  const skipSegment = () => {
    const target = activeSegment?.end ?? duration;
    if (!activeSegment || !Number.isFinite(target) || target <= currentTime) return;

    iframeRef.current?.contentWindow?.postMessage(
      { player: true, action: `seek${Math.round(target)}` },
      expectedOrigin,
    );
  };

  return (
    <div className={cn("relative h-full w-full bg-black", className)}>
      {frameSource && (
        <iframe
          ref={iframeRef}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy={title === "Vumeto" ? "strict-origin-when-cross-origin" : undefined}
          src={frameSource}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
      {title === "VidSrc" && activeSegment && (
        <button
          type="button"
          onClick={skipSegment}
          className="absolute right-4 bottom-24 z-20 rounded border-2 border-white/70 bg-black/70 px-5 py-2 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
        >
          {activeSegment.label}
        </button>
      )}
    </div>
  );
};

export default ExternalEmbedPlayer;
