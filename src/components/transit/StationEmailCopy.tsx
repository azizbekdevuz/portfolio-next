"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type Props = { address: string; copy: string; copied: string; failed: string };

export function StationEmailCopy({ address, copy, copied, failed }: Props) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return (
    <>
      <button type="button" className="exit-copy" onClick={copyAddress}>
        {result === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {result === "copied" ? copied : copy}
      </button>
      <span role="status" className={result === "failed" ? "exit-copy-error" : "station-sr-only"}>
        {result === "copied" ? copied : result === "failed" ? failed : ""}
      </span>
    </>
  );
}
