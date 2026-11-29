import { site } from "@/lib/site";
import { AnnouncementRotator } from "./announcement-rotator";

/**
 * The forest-green line above the header. It is part of the page flow — it scrolls away,
 * only the header below it is sticky.
 *
 * Height is `--announce-h`. A line too long for a phone wraps to two balanced lines; the
 * root layout raises `--announce-h` below `sm` to match, so anything that subtracts the bar
 * from the viewport stays exact.
 *
 * One message renders as static text with no JavaScript; two or more cross-fade.
 */
export function AnnouncementBar() {
  const messages = site.announcements.filter((message) => message.trim().length > 0);
  if (messages.length === 0) return null;

  return (
    <aside aria-label="Announcements" className="on-dark bg-forest-900 text-gold-200">
      <div className="shell relative flex min-h-(--announce-h) items-center justify-center py-2">
        {messages.length === 1 ? (
          <p className="eyebrow-sm text-center text-balance">{messages[0]}</p>
        ) : (
          <AnnouncementRotator messages={messages} />
        )}
      </div>
    </aside>
  );
}
