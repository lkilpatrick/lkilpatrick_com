"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import Image from "next/image";
import { technicalContent, videos } from "../data/portfolio";

// ─── Screenshots map ─────────────────────────────────────────────────────────

const WRITING_SCREENSHOTS: Record<number, string> = {
  1: "/screenshots/boat-daily-check.webp",
  7: "/screenshots/content-mirantis-demand.webp",
  8: "/screenshots/content-mirantis-dedicated.webp",
  6: "/screenshots/content-mirantis-token-factory.jpg",
  2: "/screenshots/content-duplocloud-prompts.webp",
  3: "/screenshots/content-duplocloud-paas.webp",
  4: "/screenshots/content-linearb-hacktoberfest.jpg",
  5: "/screenshots/content-linearb-continuous-merge.jpg",
};

const TAG_STYLES: Record<string, { color: string; bg: string; border: string }> = {
  green: { color: "var(--color-success)",       bg: "rgba(5,150,105,0.08)",  border: "rgba(5,150,105,0.2)" },
  blue:  { color: "var(--color-primary-light)", bg: "rgba(3,105,161,0.07)", border: "rgba(3,105,161,0.2)" },
};

// ─── Writing card ─────────────────────────────────────────────────────────────

function WritingCard({ item, eager }: { item: typeof technicalContent[0]; eager: boolean }) {
  const screenshot = WRITING_SCREENSHOTS[item.id];
  const tc = TAG_STYLES[item.tagColor] ?? TAG_STYLES.blue;

  return (
    <div className="ch-writing-card">
      {screenshot && (
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="ch-writing-img-wrap">
          <Image
            src={screenshot}
            alt={item.title}
            width={1000} height={625}
            loading={eager ? "eager" : "lazy"}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </a>
      )}
      <div className="ch-writing-body">
        <div className="ch-writing-top">
          <span className="ch-tag" style={{ color: tc.color, background: tc.bg, border: `1px solid ${tc.border}` }}>
            {item.tag}
          </span>
          <span className="ch-org">{item.org}</span>
        </div>
        <h3 className="ch-writing-title">
          <a href={item.link} target="_blank" rel="noopener noreferrer">{item.title} ↗</a>
        </h3>
        <p className="ch-writing-desc">{item.description}</p>
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="ch-row-btn">
          Read →
        </a>
      </div>
    </div>
  );
}

// ─── Video card ──────────────────────────────────────────────────────────────

function getEmbedSrc(video: typeof videos[number]) {
  if (video.embedType === "youtube") {
    const start = new URL(video.link).searchParams.get("t");
    return `https://www.youtube-nocookie.com/embed/${video.embedId}?autoplay=1&rel=0${start ? "&start=" + start : ""}`;
  }
  if (video.embedType === "vimeo") {
    return `https://player.vimeo.com/video/${video.embedId}?autoplay=1&title=0&byline=0&portrait=0`;
  }
  return null;
}

function VideoCard({ video, eager, active, onPlay }: {
  video: typeof videos[number];
  eager: boolean;
  active: boolean;
  onPlay: () => void;
}) {
  const src = getEmbedSrc(video);
  return (
    <div className="ch-video-card">
      {src ? (
        <div className="ch-video-embed">
          {active ? (
            <iframe
              ref={frame => { frame?.focus({ preventScroll: true }); }}
              src={src}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" className="ch-video-play" onClick={onPlay} aria-label={`Play ${video.title}`}>
              <Image
                src={`/posters/${video.embedId}.webp`}
                width={640}
                height={360}
                loading={eager ? "eager" : "lazy"}
                alt=""
              />
              <span><Play size={22} fill="currentColor" aria-hidden="true" /></span>
            </button>
          )}
        </div>
      ) : (
        <div className="ch-video-link-placeholder">
          <a href={video.link} target="_blank" rel="noopener noreferrer" className="ch-row-btn">
            ▶ Watch / Listen →
          </a>
        </div>
      )}
      <div className="ch-video-meta">
        <div className="ch-org">{video.org}</div>
        <div className="ch-video-title">
          <a href={video.link} target="_blank" rel="noopener noreferrer">{video.title}</a>
        </div>
        <div className="ch-video-desc">{video.description}</div>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ContentHub() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  return (
    <>
      {/* ── Page header ── */}
      <section className="ch-hero section-body">
        <div className="content-wrap">
          <div className="ch-eyebrow">Content</div>
          <h1 className="ch-title">Writing, talks, and things worth watching.</h1>
        </div>
      </section>

      {/* ── Two-column layout ── */}
      <section className="section-body section-alt">
        <div className="content-wrap--wide">
          <div className="ch-two-col">

            {/* ── Left: Talks & Presentations ── */}
            <div className="ch-col" id="talks">
              <div className="ch-col-header">
                <div className="ch-col-eyebrow">Talks &amp; Presentations</div>
                <h2 className="ch-col-title">On stage and on camera.</h2>
              </div>
              <div className="ch-video-stack">
                {videos.map((video, index) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    eager={index === 0}
                    active={activeVideo === video.id}
                    onPlay={() => setActiveVideo(video.id)}
                  />
                ))}
              </div>
            </div>

            {/* ── Right: Writing ── */}
            <div className="ch-col" id="writing">
              <div className="ch-col-header">
                <div className="ch-col-eyebrow">Writing</div>
                <h2 className="ch-col-title">Articles, tutorials, and guides.</h2>
              </div>
              <div className="ch-writing-stack">
                {technicalContent.map((item, index) => (
                  <WritingCard key={item.id} item={item} eager={index === 0} />
                ))}
              </div>
              <div className="ch-more-links">
                <a href="https://www.mirantis.com/blog/authors/luke-kilpatrick/" target="_blank" rel="noopener noreferrer" className="ch-more-btn">
                  More writing at Mirantis →
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      <style>{`
        /* ── Page header ── */
        .ch-hero { background: var(--color-bg); }
        .ch-eyebrow {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--color-primary);
          margin-bottom: 14px;
        }
        .ch-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(30px, 4vw, 52px);
          font-weight: 400;
          color: var(--heading);
          letter-spacing: -0.5px;
          line-height: 1.12;
        }

        /* ── Two-column layout ── */
        .ch-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: start;
        }
        .ch-col-header {
          margin-bottom: 32px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--color-border);
        }
        .ch-col-eyebrow {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--color-primary);
          margin-bottom: 8px;
        }
        .ch-col-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: clamp(20px, 2vw, 26px);
          font-weight: 400;
          color: var(--heading);
          letter-spacing: -0.3px;
          line-height: 1.2;
        }

        /* ── Video stack ── */
        .ch-video-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .ch-video-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-light);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow-card);
        }
        .ch-video-embed {
          position: relative;
          aspect-ratio: 16 / 9;
          background: var(--color-primary-dark);
        }
        .ch-video-embed iframe, .ch-video-play, .ch-video-play img {
          display: block;
          width: 100%;
          height: 100%;
          border: 0;
        }
        .ch-video-play { cursor: pointer; }
        .ch-video-play:focus-visible {
          outline: 4px solid var(--color-accent);
          outline-offset: -4px;
        }
        .ch-video-play span {
          position: absolute;
          bottom: 16px;
          left: 16px;
          display: grid;
          place-items: center;
          width: 60px;
          height: 44px;
          color: white;
          border-radius: 10px;
          background: var(--color-primary-dark);
          border: 1px solid rgba(255,255,255,0.7);
        }
        .ch-video-play:hover span, .ch-video-play:focus-visible span {
          background: var(--color-accent-hover);
        }
        .ch-video-link-placeholder {
          height: 120px;
          background: var(--color-bg-alt);
          border-bottom: 1px solid var(--color-border-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ch-video-meta {
          padding: 16px 20px;
        }
        .ch-video-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--heading);
          margin: 4px 0;
          line-height: 1.4;
        }
        .ch-video-title a { color: var(--heading); text-decoration: none; }
        .ch-video-title a:hover { color: var(--color-primary); }
        .ch-video-desc {
          font-size: 12.5px;
          color: var(--color-text-secondary);
          line-height: 1.55;
          margin-top: 4px;
        }

        /* ── Writing stack ── */
        .ch-writing-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .ch-writing-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-light);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: var(--shadow-card);
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .ch-writing-card:hover {
          box-shadow: var(--shadow-card-hover);
          transform: translateY(-2px);
        }
        .ch-writing-img-wrap {
          display: block;
          overflow: hidden;
        }
        .ch-writing-img-wrap img {
          transition: transform 0.3s ease;
        }
        .ch-writing-img-wrap:hover img {
          transform: scale(1.02);
        }
        .ch-writing-body {
          padding: 20px 24px;
        }
        .ch-writing-top {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }
        .ch-writing-title {
          font-family: var(--font-serif), Georgia, serif;
          font-size: 17px;
          font-weight: 400;
          color: var(--heading);
          margin-bottom: 10px;
          line-height: 1.35;
        }
        .ch-writing-title a { color: var(--heading); text-decoration: none; }
        .ch-writing-title a:hover { color: var(--color-primary); }
        .ch-writing-desc {
          font-size: 13px;
          color: var(--color-text-secondary);
          line-height: 1.7;
          margin-bottom: 16px;
        }

        /* ── Shared ── */
        .ch-tag {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 99px;
          font-weight: 600;
        }
        .ch-org {
          font-family: var(--font-mono), monospace;
          font-size: 10px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--color-text-muted);
        }
        .ch-row-btn {
          font-family: var(--font-mono), monospace;
          font-size: 11px;
          color: var(--color-primary);
          padding: 7px 14px;
          border: 1.5px solid var(--color-primary);
          border-radius: 6px;
          display: inline-block;
          text-decoration: none;
          transition: all 0.2s;
        }
        .ch-row-btn:hover {
          background: var(--color-primary);
          color: #fff;
        }
        .ch-more-links {
          margin-top: 24px;
        }
        .ch-more-btn {
          font-family: var(--font-mono), monospace;
          font-size: 12px;
          color: var(--color-text-secondary);
          text-decoration: none;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 2px;
          transition: color 0.2s, border-color 0.2s;
        }
        .ch-more-btn:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
        }

        /* ── Responsive ── */
        @media (max-width: 860px) {
          .ch-two-col {
            grid-template-columns: 1fr;
            gap: 56px;
          }
        }
      `}</style>
    </>
  );
}
