"use client";

import { useState } from "react";

export default function PromptBlock({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="prompt-block">
      <pre>{text}</pre>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            /* clipboard unavailable */
          }
        }}
        aria-label="Copy prompt"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
