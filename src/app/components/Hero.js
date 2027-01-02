"use client";

import Image from "next/image";
import { site } from "@/app/data";
import CommitHeatmap from "./CommitHeatmap";
import ThemeSwitcher from "./ThemeSwitcher";
import { useLook } from "./ThemeProvider";
import EmailLink from "./EmailLink";
import ShareButton from "./ShareButton";

export default function Hero() {
  const { look } = useLook();

  return (
    <section id="overview" className="hero section" aria-labelledby="hero-name">
      <div className="hero-copy">
        <p className="kicker">
          {look === "cinematic" ? <span className="kicker-dot" aria-hidden="true" /> : null}
          {look === "console" ? "Operator session" : "Platform · data · reliability"}
        </p>
        {look === "cinematic" ? (
          <h1 id="hero-name" className="hero-name hero-name-stack">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden="true" className="hero-name-track">
              {["Seth", "Riley"].map((word, wordIndex) => (
                <span className="hero-name-line" key={word}>
                  {word.split("").map((letter, index) => (
                    <span key={`${word}-${letter}-${index}`} className="hero-letter" style={{ "--i": wordIndex * 5 + index }}>
                      {letter}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h1>
        ) : (
          <h1 id="hero-name" className="hero-name">{site.name}</h1>
        )}
        <p className="hero-title">{site.title}</p>
        <p className="lede">{site.summary}</p>
        <p className="seeking">{site.seeking}</p>
        <div className="actions">
          <a className="btn btn-primary" href={site.resumePath} download={site.resumeDownload}>Download résumé</a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <EmailLink />
          <ShareButton />
        </div>
        <ThemeSwitcher placement="hero" />
        <CommitHeatmap showHeatmap={look === "clean"} />
      </div>

      <figure className={look === "cinematic" ? "portrait portrait-cinematic" : look === "clean" ? "portrait portrait-clean" : "portrait portrait-console"}>
        {look === "cinematic" ? (
          <>
            <span className="portrait-corner tl" aria-hidden="true" />
            <span className="portrait-corner tr" aria-hidden="true" />
            <span className="portrait-corner bl" aria-hidden="true" />
            <span className="portrait-corner br" aria-hidden="true" />
          </>
        ) : null}
        {look === "clean" ? <span className="portrait-wire" aria-hidden="true" /> : null}
        <Image src="/assets/headshot.webp" alt="Seth Riley" width={420} height={420} priority />
        {look === "cinematic" ? (
          <figcaption className="portrait-caption">
            <span>ID · SR-01</span>
            <span>STATUS · OPEN</span>
          </figcaption>
        ) : null}
      </figure>
    </section>
  );
}
