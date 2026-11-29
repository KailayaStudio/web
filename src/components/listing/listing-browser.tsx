"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { parseListing, serializeListing, type ListingState } from "./listing-logic";
import { ListingView, type ListingViewProps } from "./listing-view";

/**
 * The listing, bound to the address bar. Filters and sort live in the query string
 * (see listing-logic.ts), written with `history.replaceState` — no server trip, no new
 * history entry — which Next feeds back through `useSearchParams()`.
 *
 * The state is kept here too and updated at once, so a checkbox never waits on the router;
 * a change of URL that did not come from this component (a link to `/shop?type=rings`, say)
 * replaces it.
 *
 * `useSearchParams()` must sit under <Suspense>, and whatever is inside that boundary is
 * missing from the static HTML: the route renders <ListingView> with the default state as
 * the fallback, so every product link is in the page.
 */
export function ListingBrowser(props: Omit<ListingViewProps, "state" | "onStateChange">) {
  const { groups } = props;
  const params = useSearchParams();
  const urlState = parseListing(new URLSearchParams(params.toString()), groups);
  const urlKey = serializeListing(urlState, groups);

  const [state, setState] = useState<ListingState>(urlState);
  const [seenKey, setSeenKey] = useState(urlKey);
  if (urlKey !== seenKey) {
    setSeenKey(urlKey);
    setState(urlState);
  }

  const onStateChange = (next: ListingState) => {
    const ours = serializeListing(next, groups);
    setState(next);
    setSeenKey(ours);

    // Keep any parameter that is not ours (a campaign tag, say) where it was.
    const { pathname, search, hash } = window.location;
    const merged = new URLSearchParams(search);
    for (const key of [...groups.map((group) => group.key), "sort"]) merged.delete(key);
    for (const [key, value] of new URLSearchParams(ours)) merged.append(key, value);
    const query = merged.toString();
    window.history.replaceState(null, "", `${pathname}${query ? `?${query}` : ""}${hash}`);
  };

  return <ListingView {...props} state={state} onStateChange={onStateChange} />;
}
