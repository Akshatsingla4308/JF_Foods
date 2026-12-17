"use client";
import { useRef, useState } from "react";
import { X, Maximize2, ArrowLeft, ArrowRight } from "lucide-react";
import { Photo } from "./photo";
import localAssets from "@/lib/asset-map.json";
const defaultImages = Object.keys(localAssets)
  .filter((p) => p.startsWith("gallery/"))
  .map((src, i) => ({
    src,
    alt: `Jadli Foods company gallery — photograph ${i + 1}`,
  }));
export function Gallery({
  items = defaultImages,
}: {
  items?: { src: string; alt: string }[];
}) {
  const images = items;
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (direction: number) =>
    setActive((i) => (i + direction + images.length) % images.length);
  const current = images[active];
  return (
    <>
      <div className="gallery-grid">
        {images.map((im, i) => (
          <button
            className="gallery-item"
            key={im.src}
            onClick={() => {
              setActive(i);
              dialog.current?.showModal();
            }}
            aria-label={`Enlarge ${im.alt}`}
          >
            <Photo src={im.src} alt={im.alt} fit="contain" />
            <span>
              {im.alt}
              <Maximize2 size={17} />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Image viewer"
        className="lightbox"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <button
          type="button"
          className="lightbox-close"
          aria-label="Close image"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {current && (
          <div className="lightbox-inner">
            <Photo
              key={current.src}
              src={current.src}
              alt={current.alt}
              fit="contain"
            />
            <div className="viewer-controls">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => step(-1)}
              >
                <ArrowLeft size={20} />
              </button>
              <p aria-live="polite">
                {current.alt}{" "}
                <small>
                  {active + 1} / {images.length}
                </small>
              </p>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => step(1)}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
