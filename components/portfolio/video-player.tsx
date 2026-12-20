'use client'

import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

type Props = {
  src: string
  poster: string
  title: string
  width: number
  height: number
  className?: string
}

/**
 * Custom player for the two real showcase videos.
 * preload="none" keeps the MP4 off the network until the visitor presses play,
 * and nothing autoplays, so sound never starts on its own.
 */
export function VideoPlayer({ src, poster, title, width, height, className }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      setStarted(true)
      void v.play()
    } else {
      v.pause()
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const fullscreen = () => {
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (!v) return
    if (frameRef.current?.requestFullscreen) void frameRef.current.requestFullscreen()
    else v.webkitEnterFullscreen?.() // iOS Safari only supports fullscreen on the video element
  }

  return (
    <div
      ref={frameRef}
      className={cn('group relative overflow-hidden rounded-2xl border border-border bg-background', className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        className="h-full w-full object-cover"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        aria-label={title}
      />

      {/* Large centre play button until the first play */}
      {!started && (
        <button
          type="button"
          onClick={toggle}
          className="absolute inset-0 flex items-center justify-center bg-background/30 transition-colors hover:bg-background/10"
          aria-label={`Play ${title}`}
        >
          <span className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_60px_-10px] shadow-primary transition-transform duration-500 ease-cine group-hover:scale-110">
            <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
          </span>
        </button>
      )}

      {started && (
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-background/90 to-transparent px-4 pt-10 pb-3 transition-opacity duration-300',
            playing ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100' : 'opacity-100',
          )}
        >
          <button
            type="button"
            onClick={toggle}
            className="flex size-9 items-center justify-center rounded-full hover:bg-secondary"
            aria-label={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
          </button>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.05}
            value={current}
            onChange={(e) => {
              const v = videoRef.current
              if (v) v.currentTime = Number(e.target.value)
            }}
            aria-label="Seek"
            className="h-1 flex-1 cursor-pointer accent-cyan"
          />
          <span className="w-20 text-right font-mono text-xs tabular-nums text-muted-foreground">
            {formatTime(current)} / {formatTime(duration)}
          </span>
          <button
            type="button"
            onClick={toggleMute}
            className="flex size-9 items-center justify-center rounded-full hover:bg-secondary"
            aria-label={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
          <button
            type="button"
            onClick={fullscreen}
            className="flex size-9 items-center justify-center rounded-full hover:bg-secondary"
            aria-label="Fullscreen"
          >
            <Maximize className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}
