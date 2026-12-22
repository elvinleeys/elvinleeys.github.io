"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Project, ProjectDetail } from "@/entities/project";
import { DetailSection } from "@/shared/ui/DetailSection";
import { Icon } from "@/shared/ui/Icon";
import { Lightbox } from "./Lightbox";

const shapes = {
  phone: {
    grid: "grid-cols-[repeat(auto-fit,minmax(220px,1fr))] max-md:grid-cols-2 max-md:gap-x-[16px]",
    ratio: "aspect-[9/16]",
    sizes: "(max-width: 767px) 50vw, 260px",
  },
  wide: { grid: "grid-cols-2 max-md:grid-cols-1", ratio: "aspect-video", sizes: "(max-width: 767px) 100vw, 530px" },
};

export function ProjectScreens({
  name,
  video,
  shape,
  screens,
  demoCaption,
}: {
  name: string;
  video: Project["video"];
  shape: ProjectDetail["screenShape"];
  screens: ProjectDetail["screens"];
  demoCaption: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const { grid, ratio, sizes } = shapes[shape];

  return (
    <DetailSection id="screens" eyebrow="Screens" title="주요 화면" note={`핵심 기능 ${screens.length}가지`}>
      <div className={`grid gap-x-[32px] gap-y-[56px] max-md:gap-y-[36px] ${grid}`}>
        {screens.map(({ image, alt, title, desc, zoom }, i) => (
          <figure key={image} data-reveal className="flex flex-col gap-[16px]">
            <button
              type="button"
              aria-label={`${title} 화면 크게 보기`}
              onClick={() => {
                setIndex(i);
                dialogRef.current?.showModal();
              }}
              className="group relative w-full cursor-zoom-in rounded-[8px]"
            >
              <span className={`relative block overflow-hidden rounded-[8px] border border-line bg-toggle ${ratio}`}>
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes={sizes}
                  style={{ "--zoom": zoom?.scale, "--origin": zoom?.origin }}
                  className={`object-cover object-top ${zoom ? "origin-(--origin) scale-(--zoom)" : "transition-transform duration-350 ease-spring group-hover:scale-102"}`}
                />
              </span>
              <span className="absolute right-[10px] bottom-[10px] flex size-[32px] items-center justify-center rounded-full bg-black/72 text-white opacity-90 backdrop-blur-[4px] transition-opacity duration-200 group-hover:opacity-100 max-md:right-[8px] max-md:bottom-[8px] max-md:size-[28px]">
                <Icon name="zoom" size={16} />
              </span>
            </button>
            <figcaption className="flex flex-col gap-[4px]">
              <span className="font-mono text-[12px] text-accent">{`SCREEN ${String(i + 1).padStart(2, "0")}`}</span>
              <span className="text-[17px] font-bold">{title}</span>
              <span className="text-[14px] leading-[1.6] text-sub">{desc}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <figure id="demo" tabIndex={-1} data-reveal className="flex scroll-mt-[122px] flex-col gap-[12px] outline-none">
        <video
          controls
          playsInline
          preload="metadata"
          poster={video.poster}
          aria-label={`${name} 시연 영상`}
          className="block aspect-video w-full rounded-[8px] border border-line bg-black"
        >
          <source src={video.src} type="video/mp4" />
        </video>
        <figcaption className="text-[14px] text-muted">{demoCaption}</figcaption>
      </figure>
      <Lightbox ref={dialogRef} screens={screens} index={index} onIndexChange={setIndex} wide={shape === "wide"} />
    </DetailSection>
  );
}
