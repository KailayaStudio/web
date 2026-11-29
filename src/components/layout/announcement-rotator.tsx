"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/format";

const ROTATE_MS = 6000;

/**
 * Cross-fades between announcement lines.
 *
 * - Every line stays in the DOM (stacked in one grid cell), so the bar keeps the height of
 *   its tallest line and assistive technology can read them all in order.
 * - Rotation pauses while the pointer is over the bar or focus is inside it, and can be
 *   stopped outright with the "Pause" control that appears on keyboard focus.
 * - With reduced motion the timer never starts: only the first line is ever shown.
 */
export function AnnouncementRotator({ messages }: { messages: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const paused = hovered || focused || stopped;

  useEffect(() => {
    if (paused || messages.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % messages.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused, messages.length]);

  return (
    <div
      className="flex w-full items-center justify-center"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div className="grid">
        {messages.map((message, i) => (
          <p
            key={message}
            className={cx(
              "eyebrow-sm col-start-1 row-start-1 self-center text-center text-balance transition-opacity duration-1000 ease-soft",
              i === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {message}
          </p>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setStopped((value) => !value)}
        className="eyebrow-sm absolute top-1/2 right-(--shell-pad) -translate-y-1/2 bg-forest-900 px-3 py-1.5 opacity-0 outline-offset-0 focus-visible:opacity-100 motion-reduce:hidden"
      >
        {stopped ? "Resume" : "Pause"}
        <span className="sr-only"> rotating announcements</span>
      </button>
    </div>
  );
}
