"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { cx } from "@/lib/format";

export interface JournalTopicTab {
  label: string;
  slug: string;
  count: number;
}

export interface JournalEntry {
  slug: string;
  /** Topic slug. */
  topic: string;
  /** The story rendered as the lead banner, and as a grid card (both rendered on the server). */
  lead: ReactNode;
  card: ReactNode;
}

/* The chosen topic lives in the URL (`?topic=symbols`), so a filtered view can be linked to.
   It is read in the browser only: the prerendered page (and the first render after hydration)
   always shows every story, then the URL's topic is applied. */
const TOPIC_EVENT = "kailaya:journal-topic";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(TOPIC_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(TOPIC_EVENT, onChange);
  };
}

const topicFromUrl = () => new URLSearchParams(window.location.search).get("topic");
const noTopic = () => null;

// The promo tile fills what is left of the last row (a whole row when the row is full).
const lgSpan = { 1: "lg:col-span-1", 2: "lg:col-span-2", 3: "lg:col-span-3" } as const;
const smSpan = { 1: "sm:col-span-1", 2: "sm:col-span-2" } as const;

const storyCount = (n: number) => `${n} ${n === 1 ? "story" : "stories"}`;

/**
 * The journal listing: topic tabs beside the page heading, the newest story of the
 * chosen topic as a lead banner, the rest as a three-column grid, and a promo tile
 * closing the last row.
 */
export function JournalBrowser({
  heading,
  topics,
  entries,
  promo,
}: {
  heading: ReactNode;
  topics: JournalTopicTab[];
  entries: JournalEntry[];
  promo?: ReactNode;
}) {
  const requested = useSyncExternalStore(subscribe, topicFromUrl, noTopic);
  const active = topics.some((t) => t.slug === requested) ? requested : null;
  const [announcement, setAnnouncement] = useState("");

  function choose(slug: string | null) {
    const params = new URLSearchParams(window.location.search);
    if (slug) params.set("topic", slug);
    else params.delete("topic");
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    window.dispatchEvent(new Event(TOPIC_EVENT));

    const topic = topics.find((t) => t.slug === slug);
    setAnnouncement(topic ? `${storyCount(topic.count)} in ${topic.label}` : `All ${storyCount(entries.length)}`);
  }

  const shown = active ? entries.filter((entry) => entry.topic === active) : entries;
  const [lead, ...rest] = shown;
  const lgRemainder = rest.length % 3;
  const smRemainder = rest.length % 2;
  const promoLg = (lgRemainder === 0 ? 3 : 3 - lgRemainder) as 1 | 2 | 3;
  const promoSm = (smRemainder === 0 ? 2 : 1) as 1 | 2;

  const tabs: Array<{ slug: string | null; label: string; count: number }> = [
    { slug: null, label: "All", count: entries.length },
    ...topics,
  ];

  return (
    <>
      {/* The row's hairline is drawn by ::after so the active tab's underline (inside the
          horizontally scrolling, therefore clipping, tab rail) can sit exactly on it. */}
      <div className="relative flex flex-col gap-y-3 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-line after:content-[''] lg:flex-row lg:items-end lg:justify-between lg:gap-x-10">
        <div className="lg:pb-5">{heading}</div>

        <div
          role="group"
          aria-label="Filter stories by topic"
          className="no-scrollbar -mx-(--shell-pad) flex overflow-x-auto px-(--shell-pad) lg:mx-0 lg:-mr-3 lg:px-0"
        >
          {tabs.map((tab) => {
            const pressed = tab.slug === active;
            return (
              <button
                key={tab.slug ?? "all"}
                type="button"
                aria-pressed={pressed}
                onClick={() => choose(tab.slug)}
                className={cx(
                  "eyebrow relative flex min-h-12 shrink-0 items-center gap-1.5 px-3 transition-colors duration-300 ease-soft first:pl-0 lg:first:pl-3",
                  "after:absolute after:inset-x-3 after:bottom-0 after:z-10 after:h-px after:transition-colors after:duration-300 first:after:left-0 lg:first:after:left-3",
                  pressed ? "text-ink after:bg-ink" : "text-ink-soft after:bg-transparent hover:text-ink",
                  "focus-visible:outline-offset-[-2px]",
                )}
              >
                {tab.label}
                <span className="figures font-normal tracking-normal">{tab.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {lead ? (
        <div key={lead.slug} className="mt-5 lg:mt-6">
          {lead.lead}
        </div>
      ) : null}

      <ul
        role="list"
        className="mt-8 grid gap-y-6 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-10 lg:mt-12 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-12"
      >
        {rest.map((entry) => (
          <li key={entry.slug} className="min-w-0">
            {entry.card}
          </li>
        ))}
        {promo ? <li className={cx("min-w-0", smSpan[promoSm], lgSpan[promoLg])}>{promo}</li> : null}
      </ul>
    </>
  );
}
