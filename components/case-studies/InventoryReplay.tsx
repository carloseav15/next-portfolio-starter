"use client";

import { useState } from "react";
import { Box, ScanLine } from "lucide-react";

// Synthetic CHR-100 read counts from examples/full.csv and examples/search.csv.
const sessions = [
  [4, 3, 7, 2, 5, 1, 2, 3],
  [0, 0, 0, 0, 0, 0, 0, 3, 6],
];
const stages = ["Full count", "Search", "Retry"] as const;
export function InventoryReplay() {
  const [step, select] = useState(0);
  const tags = Array.from({ length: 10 }, (_, i) => (sessions[0][i] ?? 0) + (step ? (sessions[1][i] ?? 0) : 0));
  const found = tags.filter(Boolean).length;
  const reads = tags.reduce((a, b) => a + b, 0);
  return (
    <section aria-label="RFID walkthrough" className="my-6 rounded-2xl bg-[#101e3b] p-4 text-white sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2 font-semibold">
          <ScanLine aria-hidden size={20} /> CHR-100 · Patio chairs
        </span>
        <span className="text-[#bfd4ff]">Store 1 · Jan 19, 2026</span>
      </div>
      <div className="my-6 grid grid-cols-3 gap-1 rounded-xl bg-[#08132a] p-1">
        {stages.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={step === i}
            onClick={() => select(i)}
            className="min-h-11 cursor-pointer rounded-lg text-xs font-semibold text-[#cfddff] hover:bg-[#22385d] aria-pressed:bg-[#3554db] aria-pressed:text-white sm:text-sm"
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-hidden className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {tags.map((count, i) => (
          <div
            key={i}
            className={
              "flex flex-col items-center gap-1 rounded-lg border py-3 font-mono text-xs " +
              (!count
                ? "border-dashed border-[#ffa96c] text-[#ffbf91]"
                : i === 8
                  ? "border-[#64e6c5] bg-[#64e6c5] text-[#102043]"
                  : "border-[#465d89] bg-[#21385e] text-white")
            }
          >
            <Box size={19} />
            {String(i + 1).padStart(2, "0")}
          </div>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl className="my-5 grid grid-cols-3 gap-2 border-b border-[#354769] pb-4">
          {["Reads", "Verified", "Missing"].map((title, i) => (
            <div key={title}>
              <dt className="text-sm text-[#bfd4ff]">{title}</dt>
              <dd className="text-3xl font-semibold tabular-nums">{[reads, found, 10 - found][i]}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-relaxed text-[#e0eaff]">
          {
            [
              "The reader picked up eight tags across 27 reads. Chairs 09 and 10 are still missing. Select Search to check the second scan.",
              "The search picked up tag 08 three more times and tag 09 six times. Only chair 09 is new. Chair 10 stays on the search list.",
              "The same search file arrived again. The import recognized its session ID and skipped it. Two sessions remain on file, with one chair still missing.",
            ][step]
          }
        </p>
      </div>
    </section>
  );
}
