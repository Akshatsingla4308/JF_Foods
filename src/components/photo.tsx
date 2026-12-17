"use client";
import Image from "next/image";
import { useState } from "react";
import { asset } from "@/lib/content";
import localAssets from "@/lib/asset-map.json";
export function Photo({
  src,
  alt,
  fit = "cover",
  priority = false,
}: {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const resolved =
    (localAssets as Record<string, string>)[src] ||
    (src.startsWith("/") ? src : asset(src));
  return (
    <div className={`photo ${fit}`}>
      {failed ? (
        <div className="image-fallback">
          <span>JADLI FOODS</span>
          <small>{alt}</small>
        </div>
      ) : (
        <Image
          src={resolved}
          alt={alt}
          fill
          sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 45vw"
          priority={priority}
          onError={() => setFailed(true)}
          style={{ objectFit: fit }}
        />
      )}
    </div>
  );
}
