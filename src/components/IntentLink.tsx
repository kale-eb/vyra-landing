"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

// A directory can show dozens of destinations at once. Warm the route a reader
// points to or focuses without fetching every card as it scrolls into view.
export default function IntentLink(props: Pick<ComponentProps<typeof Link>, "href" | "children" | "className" | "title">) {
  const [interested, setInterested] = useState(false);
  const prepare = () => setInterested(true);
  return <Link {...props} prefetch={interested ? null : false} onMouseEnter={prepare} onFocus={prepare} />;
}
