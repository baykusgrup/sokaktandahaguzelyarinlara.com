"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function Slider({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const count = images.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 4000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, count]);

  return (
    <div
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="slider-viewport">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((src, i) => (
            <div className="slider-slide" key={src + i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Projeden kare ${i + 1}`}
                loading={i === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      <button
        className="slider-btn prev"
        aria-label="Önceki fotoğraf"
        onClick={() => go(index - 1)}
      >
        ‹
      </button>
      <button
        className="slider-btn next"
        aria-label="Sonraki fotoğraf"
        onClick={() => go(index + 1)}
      >
        ›
      </button>

      <div className="slider-dots" role="tablist" aria-label="Fotoğraflar">
        {images.map((src, i) => (
          <button
            key={src + i}
            role="tab"
            aria-selected={i === index}
            aria-label={`Fotoğraf ${i + 1}`}
            className={i === index ? "active" : ""}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
