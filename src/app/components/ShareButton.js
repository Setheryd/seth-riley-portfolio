"use client";

import { useState } from "react";
import { lookUrl, shareCopy } from "@/app/lib/share";
import { useLook } from "./ThemeProvider";

export default function ShareButton({ className = "btn" }) {
  const { look } = useLook();
  const [toast, setToast] = useState("");

  async function share() {
    const url = lookUrl(look);
    try {
      if (navigator.share) {
        await navigator.share({ title: shareCopy.title, text: shareCopy.text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setToast("Link copied");
    } catch (error) {
      if (error?.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setToast("Link copied");
      } catch {
        setToast("Copy the address bar to share");
      }
    }
    window.setTimeout(() => setToast(""), 2200);
  }

  return (
    <>
      <button type="button" className={className} onClick={share}>Share</button>
      {toast ? <span className="share-toast" role="status">{toast}</span> : null}
    </>
  );
}
